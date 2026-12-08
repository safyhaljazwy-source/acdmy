window.DSA = window.DSA || {};

(function () {
  let currentRoute = { view: 'home', params: {} };

  async function init() {
    const root = document.getElementById('app-root');
    if (window.location.protocol === 'file:' && !window.DSA.Firebase) {
      try {
        await window.DSA.Store.load();
      } catch (e) {
        console.error('Local initialization failed:', e);
      }
      renderApp();
      return;
    }

    if (root) {
      root.innerHTML = `
        <div class="auth-screen">
          <div class="auth-card" style="max-width:440px;margin:auto;text-align:center;padding:36px;">
            <img src="assets/images/logo.svg" alt="الشعار" style="width:64px;height:64px;margin:0 auto 14px;">
            <h3 style="margin:0 0 8px;">أكاديمية المهارات الرقمية</h3>
            <p style="margin:0 0 8px;color:var(--text-muted);">جاري الاتصال بـ Firebase وتحميل البيانات...</p>
            <div style="font-size:0.8rem;color:var(--brand-purple);font-weight:700;">إعداد وتنفيذ: Safia Aljazwi</div>
          </div>
        </div>
      `;
    }

    if (window.location.protocol !== 'file:' && !window.DSA.Firebase) {
      if (root) {
        root.innerHTML = `
          <div class="auth-screen">
            <div class="auth-card" style="max-width:480px;margin:auto;text-align:center;padding:34px;">
              <img src="assets/images/logo.svg" alt="الشعار" style="width:60px;height:60px;margin:0 auto 12px;">
              <h3 style="margin:0 0 10px;color:var(--danger);">تعذر تحميل مكتبات Firebase</h3>
              <p style="margin:0 0 16px;color:var(--text-secondary);font-size:0.92rem;">
                تأكد من توفر اتصال بالإنترنت وأن المتصفح أو مانع الإعلانات لا يحجب نطاق <code>gstatic.com</code> أو خدمات Firebase.
              </p>
              <button type="button" class="btn btn-primary" onclick="window.location.reload()">إعادة المحاولة 🔄</button>
            </div>
          </div>
        `;
      }
      return;
    }

    let startupNotice = '';
    try {
      await Promise.race([
        window.DSA.Store.load(),
        new Promise((_, reject) =>
          setTimeout(() => reject(new Error('استغرق الاتصال بخدمة Firebase وقتًا أطول من المعتاد.')), 15000)
        )
      ]);
    } catch (e) {
      console.error('Initialization load failed:', e);
      const detail = (e && e.message) ? ` (${e.message})` : '';
      startupNotice = `تعذر إكمال الاتصال بـ Firebase وقراءة البيانات${detail}. تأكد من تفعيل Firestore Database ونشر القواعد، وتوفر اتصال بالإنترنت.`;
    }

    const actualUser = window.DSA.Store.getActualUser();
    if (actualUser && actualUser.status === 'disabled') {
      if (window.DSA.Firebase) {
        await window.DSA.Firebase.logout().catch(() => {});
      }
      window.DSA.Store.getState().sessionUserId = null;
      window.DSA.Auth.renderAuthScreen('login', 'تم تعطيل هذا الحساب من قِبل الإدارة. يرجى التواصل مع الأدمن.');
      return;
    }

    try {
      renderApp(startupNotice);
    } catch (renderErr) {
      console.error('Render app failed:', renderErr);
      if (root) {
        const esc = window.DSA.UI ? window.DSA.UI.escHtml : (s => String(s || ''));
        root.innerHTML = `
          <div class="auth-screen">
            <div class="auth-card" style="max-width:460px;margin:auto;text-align:center;padding:32px;">
              <h3 style="margin:0 0 10px;">تعذر تشغيل واجهة الأكاديمية</h3>
              <p style="margin:0 0 16px;color:var(--text-muted);">${esc(renderErr && renderErr.message ? renderErr.message : 'حدث خطأ غير متوقع أثناء التشغيل.')}</p>
              <button type="button" class="btn btn-primary" onclick="window.location.reload()">إعادة المحاولة 🔄</button>
            </div>
          </div>
        `;
      }
    }
  }

  function renderApp(initialNotice = '') {
    const actualUser = window.DSA.Store.getActualUser();
    const user = window.DSA.Store.getCurrentUser();
    if (!actualUser || !user || actualUser.status === 'disabled') {
      window.DSA.Store.exitStudentPreview();
      const assistantRoot = document.getElementById('assistant-root');
      if (assistantRoot) assistantRoot.innerHTML = '';
      window.DSA.Auth.renderAuthScreen('login', initialNotice);
      return;
    }

    const isPreview = window.DSA.Store.isStudentPreviewMode();
    currentRoute = (user.role === 'admin' && !isPreview)
      ? { view: 'admin-dashboard', params: { tab: 'overview' } }
      : { view: 'student-home', params: {} };

    buildAppShell(user);
    navigate(currentRoute.view, currentRoute.params);
    window.DSA.AssistantUI.mountAssistant();
  }

  function buildAppShell(user) {
    const root = document.getElementById('app-root');
    const Store = window.DSA.Store;
    const state = Store.getState();
    const esc = window.DSA.UI.escHtml;
    const isPreview = Store.isStudentPreviewMode();
    const isAdmin = user.role === 'admin' && !isPreview;
    const stations = Store.getAvailableStations(isAdmin || isPreview);
    const ownerName = (state.settings && state.settings.ownerName) || 'Safia Aljazwi';

    root.innerHTML = `
      <div class="app-shell">
        <aside class="sidebar no-print" id="app-sidebar">
          <div class="sidebar-header">
            <img src="assets/images/logo.svg" alt="الشعار">
            <div>
              <div class="sidebar-title">${esc(state.settings.academyNameAr)}</div>
              <div class="sidebar-sub">${esc(state.settings.academyNameEn)}</div>
              <div style="font-size:0.71rem;color:#fde68a;font-weight:700;margin-top:2px;">إعداد وتنفيذ: ${esc(ownerName)}</div>
            </div>
          </div>

          <nav class="sidebar-nav">
            ${isAdmin ? `
              <div class="nav-section-label">إدارة الأكاديمية</div>
              <button type="button" class="nav-item active" data-nav="admin-dashboard" data-tab="overview">
                <span class="nav-item-left">📊 إحصائيات الأكاديمية</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="students">
                <span class="nav-item-left">👥 إدارة الطلاب</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="performance">
                <span class="nav-item-left">📈 متابعة أداء الطلاب</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="curriculum">
                <span class="nav-item-left">🗺️ المحطات والدروس والوسائط</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="quizzes">
                <span class="nav-item-left">📝 الاختبارات والمحاولات</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="gamification">
                <span class="nav-item-left">🏆 التحفيز والمسابقات</span>
              </button>
              <button type="button" class="nav-item" data-nav="admin-dashboard" data-tab="certificates">
                <span class="nav-item-left">🎓 إدارة الشهادات</span>
              </button>
              <div class="nav-section-label">معاينة محتوى الطالب</div>
              ${stations.map(st => `
                <button type="button" class="nav-item" data-nav="station" data-station-id="${st.id}">
                  <span class="nav-item-left"><img src="${esc(st.icon)}" alt=""><span>${esc(st.shortTitle)}</span></span>
                </button>
              `).join('')}
              <button type="button" class="nav-item" data-nav="lab">
                <span class="nav-item-left">🧪 المعمل الرقمي</span>
              </button>
              <button type="button" class="nav-item" data-nav="quiz" data-quiz-key="final">
                <span class="nav-item-left">🎯 الاختبار النهائي</span>
              </button>
            ` : `
              <div class="nav-section-label">القائمة الرئيسية</div>
              <button type="button" class="nav-item active" data-nav="student-home">
                <span class="nav-item-left">🏠 لوحة الطالب</span>
              </button>
              <button type="button" class="nav-item" data-nav="lab">
                <span class="nav-item-left">🧪 المعمل الرقمي</span>
              </button>
              <button type="button" class="nav-item" data-nav="gamification">
                <span class="nav-item-left">🏆 الإنجازات ولوحة الشرف</span>
              </button>
              <button type="button" class="nav-item" data-nav="certificate">
                <span class="nav-item-left">🎓 الشهادة المعتمدة</span>
              </button>

              <div class="nav-section-label">المحطات التعليمية</div>
              ${stations.map(st => `
                <button type="button" class="nav-item" data-nav="station" data-station-id="${st.id}">
                  <span class="nav-item-left"><img src="${esc(st.icon)}" alt=""><span>${esc(st.shortTitle)}</span></span>
                  <span class="nav-badge" id="sb-lock-${st.id}"></span>
                </button>
              `).join('')}
              <button type="button" class="nav-item" data-nav="quiz" data-quiz-key="final">
                <span class="nav-item-left">🎯 الاختبار النهائي</span>
              </button>
            `}
          </nav>

          <div class="sidebar-footer">
            <div class="user-mini-card">
              <div class="user-avatar">${esc((user.name || user.email || 'U').slice(0, 1))}</div>
              <div style="min-width:0;">
                <div style="font-weight:800;font-size:0.86rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${esc(user.name || user.email || 'مستخدم')}</div>
                <div style="font-size:0.74rem;color:#67e8f9;">${isAdmin ? 'مدير الأكاديمية (Admin)' : (isPreview ? 'وضع معاينة الطالب التجريبي' : 'حساب طالب')}</div>
              </div>
            </div>
            <div style="font-size:0.75rem;color:#cbd5e1;margin-bottom:8px;padding:6px 8px;background:rgba(255,255,255,0.06);border-radius:8px;text-align:center;">
              إعداد وتنفيذ: <strong style="color:#fde68a;" dir="ltr">${esc(ownerName)}</strong>
            </div>
            ${isPreview ? `
              <button type="button" class="btn btn-warning btn-sm" style="width:100%;margin-bottom:8px;" id="sidebar-exit-preview-btn">🔙 العودة إلى لوحة الأدمن</button>
            ` : ''}
            <button type="button" class="btn btn-danger btn-sm" style="width:100%;" id="logout-btn">🚪 تسجيل الخروج</button>
          </div>
        </aside>

        <div class="main-area">
          <header class="topbar no-print">
            <div class="topbar-left">
              <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle">☰</button>
              <strong id="topbar-page-title">${esc(state.settings.academyNameAr)}</strong>
            </div>
            <div class="topbar-right" id="topbar-stats"></div>
          </header>
          ${isPreview ? `
            <div class="preview-mode-banner no-print" id="preview-mode-banner">
              <div>
                <strong>🧪 وضع معاينة واجهة الطالب التجريبي:</strong>
                <span>جميع المحطات والدروس والاختبارات والألعاب مفتوحة للتجربة دون التأثير على بيانات أو درجات الطلاب الحقيقيين.</span>
              </div>
              <button type="button" class="btn btn-warning btn-sm" id="banner-exit-preview-btn">🔙 العودة إلى لوحة الأدمن</button>
            </div>
          ` : ''}
          <main class="page-content" id="page-content"></main>
          <footer class="academy-footer no-print">
            <span>© ${new Date().getFullYear()} ${esc(state.settings.academyNameAr)} – ${esc(state.settings.academyNameEn)}</span>
            <span class="footer-sep">•</span>
            <span>إعداد وتنفيذ: <strong dir="ltr">${esc(ownerName)}</strong></span>
          </footer>
        </div>
      </div>
    `;

    document.getElementById('logout-btn').onclick = () => window.DSA.Auth.logout();
    const bindExitPreview = (el) => {
      if (!el) return;
      el.onclick = () => {
        window.DSA.Store.exitStudentPreview();
        renderApp();
      };
    };
    bindExitPreview(document.getElementById('sidebar-exit-preview-btn'));
    bindExitPreview(document.getElementById('banner-exit-preview-btn'));
    document.getElementById('mobile-menu-toggle').onclick = () => {
      document.getElementById('app-sidebar').classList.toggle('open');
    };

    root.querySelectorAll('[data-nav]').forEach(btn => {
      btn.onclick = () => {
        document.getElementById('app-sidebar').classList.remove('open');
        const view = btn.getAttribute('data-nav');
        const params = {};
        if (btn.getAttribute('data-tab')) params.tab = btn.getAttribute('data-tab');
        if (btn.getAttribute('data-station-id')) params.stationId = btn.getAttribute('data-station-id');
        if (btn.getAttribute('data-quiz-key')) params.quizKey = btn.getAttribute('data-quiz-key');
        navigate(view, params);
      };
    });

    refreshTopbarStats();
  }

  function refreshTopbarStats() {
    const user = window.DSA.Store.getCurrentUser();
    const el = document.getElementById('topbar-stats');
    if (!user || !el) return;

    const isPreview = window.DSA.Store.isStudentPreviewMode();

    if (user.role === 'admin' && !isPreview) {
      el.innerHTML = `
        <span class="stat-pill level">🛡️ صلاحيات الأدمن الكاملة</span>
        <button type="button" class="btn btn-turquoise btn-sm" id="topbar-enter-preview-btn">🎓 معاينة واجهة الطالب التجريبي</button>
      `;
      const enterPreviewBtn = document.getElementById('topbar-enter-preview-btn');
      if (enterPreviewBtn) {
        enterPreviewBtn.onclick = () => {
          if (window.DSA.Store.enterStudentPreview()) {
            window.DSA.UI.toast('تم الدخول إلى وضع معاينة واجهة الطالب التجريبي (لن تتأثر بيانات الطلاب الحقيقيين).', 'info');
            renderApp();
          }
        };
      }
      return;
    }

    const prog = window.DSA.Store.ensureStudentProgress(user);
    const lv = window.DSA.Gamification.getLevelInfo(prog.points || 0).current;
    const ov = window.DSA.Store.getStudentOverallProgress(user);
    el.innerHTML = `
      ${isPreview ? `<button type="button" class="btn btn-warning btn-sm" id="topbar-exit-preview-btn">🔙 العودة إلى لوحة الأدمن</button>` : ''}
      <span class="stat-pill level">${lv.icon} ${lv.name}</span>
      <span class="stat-pill stars">⭐ ${prog.stars}</span>
      <span class="stat-pill points">💎 ${prog.points} نقطة</span>
      <span class="stat-pill">📈 ${ov.percent}%</span>
    `;

    const exitBtn = document.getElementById('topbar-exit-preview-btn');
    if (exitBtn) {
      exitBtn.onclick = () => {
        window.DSA.Store.exitStudentPreview();
        renderApp();
      };
    }

    // Refresh sidebar station lock indicators
    const visibleStations = window.DSA.Store.getAvailableStations(isPreview || user.role === 'admin');
    visibleStations.forEach(st => {
      const badge = document.getElementById('sb-lock-' + st.id);
      if (!badge) return;
      if (prog.passedStations.includes(st.id)) badge.textContent = '✓';
      else if (window.DSA.Store.isStationUnlocked(user, st.id)) badge.textContent = 'مفتوح';
      else badge.textContent = '🔒';
    });
  }

  function navigate(view, params = {}) {
    if (view === 'admin-dashboard') {
      const actualUser = window.DSA.Store.getActualUser();
      if (!actualUser || actualUser.role !== 'admin' || window.DSA.Store.isStudentPreviewMode()) {
        window.DSA.UI.toast('غير مصرح لك بالوصول إلى لوحة تحكم الأدمن.', 'danger');
        view = 'student-home';
        params = {};
      }
    }

    currentRoute = { view, params };
    const mount = document.getElementById('page-content');
    const titleEl = document.getElementById('topbar-page-title');
    if (!mount) return;

    // Highlight sidebar active button
    document.querySelectorAll('.sidebar-nav .nav-item').forEach(btn => {
      const nav = btn.getAttribute('data-nav');
      const tab = btn.getAttribute('data-tab');
      const stId = btn.getAttribute('data-station-id');
      const qKey = btn.getAttribute('data-quiz-key');
      const match = nav === view &&
        (!tab || tab === params.tab) &&
        (!stId || stId === params.stationId) &&
        (!qKey || qKey === params.quizKey);
      btn.classList.toggle('active', match);
    });

    if (view === 'student-home') {
      if (titleEl) titleEl.textContent = 'لوحة الطالب الرئيسية';
      window.DSA.StudentUI.renderStudentHome(mount);
    } else if (view === 'station') {
      if (titleEl) titleEl.textContent = 'تفاصيل المحطة التعليمية';
      window.DSA.StudentUI.renderStationView(mount, params.stationId);
    } else if (view === 'lesson') {
      if (titleEl) titleEl.textContent = 'عرض الدرس التفاعلي';
      window.DSA.StudentUI.renderLessonView(mount, params.lessonId);
    } else if (view === 'quiz') {
      if (titleEl) titleEl.textContent = 'الاختبار التفاعلي';
      window.DSA.QuizEngine.renderQuizRunner(mount, params.quizKey);
    } else if (view === 'lab') {
      if (titleEl) titleEl.textContent = 'المعمل الرقمي (Digital Lab)';
      window.DSA.Lab.renderDigitalLab(mount, params.stationId || 'all');
    } else if (view === 'gamification') {
      if (titleEl) titleEl.textContent = 'الإنجازات ولوحة الشرف';
      window.DSA.StudentUI.renderGamificationHub(mount);
    } else if (view === 'certificate') {
      if (titleEl) titleEl.textContent = 'الشهادة المعتمدة';
      window.DSA.StudentUI.renderCertificateView(mount);
    } else if (view === 'admin-dashboard') {
      if (titleEl) titleEl.textContent = 'لوحة تحكم الأدمن';
      window.DSA.AdminUI.renderAdminDashboard(mount, params.tab || 'overview');
    }

    refreshTopbarStats();
    if (window.DSA.Firebase) {
      window.DSA.Firebase.logAnalyticsEvent('screen_view', { screen_name: view });
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  window.DSA.App = {
    init,
    renderApp,
    navigate,
    refreshTopbarStats
  };

  document.addEventListener('DOMContentLoaded', init);
})();
