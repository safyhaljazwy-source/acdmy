window.DSA = window.DSA || {};

(function () {
  function setSubmitting(btn, loading, idleText, loadingText) {
    if (!btn) return;
    btn.disabled = loading;
    btn.textContent = loading ? loadingText : idleText;
  }

  function renderAuthScreen(activeTab = 'login', initialNotice = '') {
    const root = document.getElementById('app-root');
    if (!root) return;
    const state = window.DSA.Store.getState();
    const esc = window.DSA.UI.escHtml;
    const ownerName = (state.settings && state.settings.ownerName) || 'Safia Aljazwi';
    const ownerMajor = (state.settings && state.settings.ownerMajor) || 'Safia Aljazwi';

    root.innerHTML = `
      <div class="auth-screen">
        <div class="auth-wrapper">
          <div class="auth-hero">
            <div>
              <div class="auth-brand">
                <img src="assets/images/logo.svg" alt="شعار أكاديمية المهارات الرقمية">
                <div>
                  <h1>أكاديمية المهارات الرقمية</h1>
                  <span>Digital Skills Academy</span>
                  <div style="font-size:0.8rem;color:#fde68a;font-weight:700;margin-top:4px;">إعداد وتنفيذ: ${esc(ownerName)}</div>
                </div>
              </div>
              <p class="auth-hero-desc">
                منصة تعليمية عربية تفاعلية لتعلّم برامج <strong>Microsoft Office</strong> ومهارات الحاسوب واختصارات Windows من الصفر وحتى الاحتراف، عبر دروس شاملة، فيديوهات عربية، معمل رقمي تفاعلي، اختبارات ذكية، ونظام تحفيز وشهادة معتمدة.
              </p>

              <div class="auth-tracks-preview">
                <div class="auth-track-chip"><img src="assets/icons/word.svg" alt="Word"><span>1. Microsoft Word</span></div>
                <div class="auth-track-chip"><img src="assets/icons/powerpoint.svg" alt="PowerPoint"><span>2. PowerPoint</span></div>
                <div class="auth-track-chip"><img src="assets/icons/excel.svg" alt="Excel"><span>3. Microsoft Excel</span></div>
                <div class="auth-track-chip"><img src="assets/icons/access.svg" alt="Access"><span>4. Microsoft Access</span></div>
                <div class="auth-track-chip" style="grid-column:span 2;"><img src="assets/icons/windows.svg" alt="Windows"><span>5. مهارات الكمبيوتر واختصارات Windows + المعمل الرقمي</span></div>
              </div>
            </div>

            <div class="demo-accounts-box">
              <h4>🔐 بوابة الدخول الآمنة وبيانات الأكاديمية</h4>
              <div class="demo-cred-grid">
                <div class="demo-cred-card">
                  <strong>👩‍🏫 صاحبة ومُعدّة الأكاديمية</strong>
                  <div style="color:#a5f3fc;font-weight:800;margin-top:4px;">إعداد وتنفيذ: <span dir="ltr">${esc(ownerName)}</span></div>
                  <div style="color:#cbd5e1;font-size:0.78rem;margin-top:4px;">مشروع تعليمي متكامل للمهارات الرقمية</div>
                </div>
                <div class="demo-cred-card">
                  <strong>🛡️ التحقق السحابي الآمن</strong>
                  <div style="color:#cbd5e1;font-size:0.78rem;line-height:1.6;">
                    يتم التحقق من الحسابات والصلاحيات عبر <strong>Firebase Authentication</strong> وحفظ تقدم كل طالب بشكل مستقل.
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="auth-card">
            <div class="auth-tabs">
              <button type="button" class="auth-tab ${activeTab === 'login' ? 'active' : ''}" data-auth-tab="login">تسجيل الدخول</button>
              <button type="button" class="auth-tab ${activeTab === 'register' ? 'active' : ''}" data-auth-tab="register">إنشاء حساب طالب</button>
              <button type="button" class="auth-tab ${activeTab === 'recover' ? 'active' : ''}" data-auth-tab="recover">استعادة كلمة المرور</button>
            </div>

            ${initialNotice ? `<div class="notice notice-danger" style="margin-bottom:14px;"><span>⚠️</span><div>${esc(initialNotice)}</div></div>` : ''}
            <div id="auth-form-area"></div>
            <div style="margin-top:18px;padding-top:12px;border-top:1px solid var(--border-color);text-align:center;font-size:0.82rem;color:var(--text-muted);">
              إعداد وتنفيذ: <strong style="color:var(--brand-purple);" dir="ltr">${esc(ownerName)}</strong>
            </div>
          </div>
        </div>
      </div>
    `;

    root.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.onclick = () => renderAuthForm(btn.getAttribute('data-auth-tab'));
    });

    renderAuthForm(activeTab);
  }

  function renderAuthForm(tab) {
    document.querySelectorAll('[data-auth-tab]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-auth-tab') === tab);
    });

    const area = document.getElementById('auth-form-area');
    if (!area) return;

    if (tab === 'login') {
      area.innerHTML = `
        <h2>مرحبًا بعودتك 👋</h2>
        <p class="auth-subtitle">سجّل دخولك لمتابعة رحلتك في الأكاديمية أو إدارة المحتوى</p>
        <form id="login-form">
          <div class="form-group">
            <label class="form-label" for="login-email">البريد الإلكتروني</label>
            <input type="email" id="login-email" class="form-control" dir="ltr" placeholder="name@example.com" autocomplete="email" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="login-password">كلمة المرور</label>
            <input type="password" id="login-password" class="form-control" dir="ltr" placeholder="••••••••" autocomplete="current-password" required>
          </div>
          <div id="auth-error-msg" class="notice notice-danger hidden" style="margin-bottom:14px;"></div>
          <button type="submit" id="login-submit-btn" class="btn btn-primary btn-lg" style="width:100%;">دخول إلى الأكاديمية 🚀</button>
        </form>
      `;

      document.getElementById('login-form').onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('login-email').value.trim().toLowerCase();
        const pass = document.getElementById('login-password').value;
        const errEl = document.getElementById('auth-error-msg');
        const submitBtn = document.getElementById('login-submit-btn');
        const fb = window.DSA.Firebase;

        errEl.classList.add('hidden');

        if (!fb) {
          errEl.textContent = 'تعذر الاتصال بخدمة Firebase Authentication. يرجى فتح الموقع عبر رابط النشر (HTTP/HTTPS) أو التحقق من الاتصال بالإنترنت.';
          errEl.classList.remove('hidden');
          return;
        }

        if (!email || !pass) {
          errEl.textContent = 'يرجى إدخال البريد الإلكتروني وكلمة المرور.';
          errEl.classList.remove('hidden');
          return;
        }

        setSubmitting(submitBtn, true, 'دخول إلى الأكاديمية 🚀', 'جاري التحقق والدخول...');

        try {
          const res = await fb.signIn(email, pass);
          await window.DSA.Store.syncAuthSession(res.user);
          const user = window.DSA.Store.getActualUser();

          if (!user) {
            await fb.logout().catch(() => {});
            errEl.textContent = 'تعذر تحميل بيانات الحساب من قاعدة البيانات. يرجى المحاولة مجددًا.';
            errEl.classList.remove('hidden');
            setSubmitting(submitBtn, false, 'دخول إلى الأكاديمية 🚀', 'جاري التحقق والدخول...');
            return;
          }

          if (user.status === 'disabled') {
            await fb.logout().catch(() => {});
            window.DSA.Store.getState().sessionUserId = null;
            errEl.textContent = 'تم تعطيل هذا الحساب من قِبل الإدارة. يرجى التواصل مع الأدمن.';
            errEl.classList.remove('hidden');
            setSubmitting(submitBtn, false, 'دخول إلى الأكاديمية 🚀', 'جاري التحقق والدخول...');
            return;
          }

          fb.logAnalyticsEvent('login', { method: 'password', role: user.role });
          window.DSA.UI.toast(`أهلًا بك يا ${user.name}!`, 'success');
          window.DSA.App.renderApp();
        } catch (err) {
          errEl.textContent = fb.getAuthErrorMessage(err);
          errEl.classList.remove('hidden');
          setSubmitting(submitBtn, false, 'دخول إلى الأكاديمية 🚀', 'جاري التحقق والدخول...');
        }
      };
    } else if (tab === 'register') {
      area.innerHTML = `
        <h2>إنشاء حساب طالب جديد 🎓</h2>
        <p class="auth-subtitle">سجّل حسابك المستقل وابدأ رحلة التعلّم وجمع النجوم والشهادات المعتمدة</p>
        <form id="register-form">
          <div class="form-group">
            <label class="form-label" for="reg-name">الاسم الكامل (سيظهر في الشهادة)</label>
            <input type="text" id="reg-name" class="form-control" placeholder="مثال: سلمى محمود علي" autocomplete="name" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-email">البريد الإلكتروني</label>
            <input type="email" id="reg-email" class="form-control" dir="ltr" placeholder="salma@example.com" autocomplete="email" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-password">كلمة المرور (6 أحرف على الأقل)</label>
            <input type="password" id="reg-password" class="form-control" dir="ltr" minlength="6" placeholder="••••••" autocomplete="new-password" required>
          </div>
          <div class="form-group">
            <label class="form-label" for="reg-confirm-password">تأكيد كلمة المرور</label>
            <input type="password" id="reg-confirm-password" class="form-control" dir="ltr" minlength="6" placeholder="••••••" autocomplete="new-password" required>
          </div>
          <div id="reg-error-msg" class="notice notice-danger hidden" style="margin-bottom:14px;"></div>
          <button type="submit" id="reg-submit-btn" class="btn btn-turquoise btn-lg" style="width:100%;">إنشاء الحساب والبدء فورًا ✨</button>
        </form>
      `;

      document.getElementById('register-form').onsubmit = async (e) => {
        e.preventDefault();
        const name = document.getElementById('reg-name').value.trim();
        const email = document.getElementById('reg-email').value.trim().toLowerCase();
        const password = document.getElementById('reg-password').value;
        const confirmPassword = document.getElementById('reg-confirm-password').value;
        const errEl = document.getElementById('reg-error-msg');
        const submitBtn = document.getElementById('reg-submit-btn');
        const fb = window.DSA.Firebase;

        errEl.classList.add('hidden');

        if (!name || name.length < 2) {
          errEl.textContent = 'يرجى كتابة الاسم الكامل بشكل صحيح.';
          errEl.classList.remove('hidden');
          return;
        }

        if (password !== confirmPassword) {
          errEl.textContent = 'كلمتا المرور غير متطابقتين. يرجى التأكد من تطابق كلمة المرور وتأكيدها.';
          errEl.classList.remove('hidden');
          return;
        }

        if (!fb) {
          errEl.textContent = 'تعذر الاتصال بخدمة Firebase Authentication. يرجى فتح الموقع عبر رابط النشر (HTTP/HTTPS).';
          errEl.classList.remove('hidden');
          return;
        }

        setSubmitting(submitBtn, true, 'إنشاء الحساب والبدء فورًا ✨', 'جاري إنشاء الحساب...');

        try {
          const authUser = await fb.registerStudent({ name, email, password });
          await window.DSA.Store.syncAuthSession(authUser, {
            name,
            role: 'student',
            progress: window.DSA.Store.buildEmptyProgress()
          });
          fb.logAnalyticsEvent('sign_up', { method: 'password' });
          window.DSA.UI.toast('تم إنشاء حسابك بنجاح! مرحبًا بك في الأكاديمية.', 'success');
          window.DSA.App.renderApp();
        } catch (err) {
          errEl.textContent = fb.getAuthErrorMessage(err);
          errEl.classList.remove('hidden');
          setSubmitting(submitBtn, false, 'إنشاء الحساب والبدء فورًا ✨', 'جاري إنشاء الحساب...');
        }
      };
    } else if (tab === 'recover') {
      area.innerHTML = `
        <h2>استعادة كلمة المرور 🔐</h2>
        <p class="auth-subtitle">أدخل بريدك الإلكتروني لإرسال رابط إعادة تعيين كلمة المرور عبر Firebase</p>
        <div class="notice notice-info" style="margin-bottom:14px;">
          <span>📩</span>
          <div>سيتم إرسال رابط آمن لإعادة تعيين كلمة المرور إلى بريدك الإلكتروني المسجل (تحقق أيضًا من مجلد الرسائل غير المرغوب فيها Spam).</div>
        </div>
        <form id="recover-step1-form">
          <div class="form-group">
            <label class="form-label" for="rec-email">البريد الإلكتروني المسجل</label>
            <input type="email" id="rec-email" class="form-control" dir="ltr" placeholder="student@example.com" required>
          </div>
          <button type="submit" id="rec-submit-btn" class="btn btn-primary" style="width:100%;">إرسال رابط الاستعادة</button>
        </form>
        <div id="recover-step2-area" style="margin-top:14px;"></div>
      `;

      document.getElementById('recover-step1-form').onsubmit = async (e) => {
        e.preventDefault();
        const email = document.getElementById('rec-email').value.trim().toLowerCase();
        const step2 = document.getElementById('recover-step2-area');
        const submitBtn = document.getElementById('rec-submit-btn');
        const fb = window.DSA.Firebase;

        if (!fb) {
          step2.innerHTML = `<div class="notice notice-danger">تعذر الاتصال بخدمة Firebase Authentication.</div>`;
          return;
        }

        setSubmitting(submitBtn, true, 'إرسال رابط الاستعادة', 'جاري الإرسال...');
        step2.innerHTML = '';

        try {
          await fb.sendPasswordReset(email);
          step2.innerHTML = `
            <div class="notice notice-success">
              <span>✅</span>
              <div>تم إرسال رابط إعادة تعيين كلمة المرور إلى <strong dir="ltr">${window.DSA.UI.escHtml(email)}</strong>. افتح الرسالة لتعيين كلمة مرور جديدة ثم عُد لتسجيل الدخول.</div>
            </div>
          `;
        } catch (err) {
          step2.innerHTML = `<div class="notice notice-danger">${window.DSA.UI.escHtml(fb.getAuthErrorMessage(err))}</div>`;
        } finally {
          setSubmitting(submitBtn, false, 'إرسال رابط الاستعادة', 'جاري الإرسال...');
        }
      };
    }
  }

  async function logout() {
    const fb = window.DSA.Firebase;
    window.DSA.Store.exitStudentPreview();
    try {
      await window.DSA.Store.save();
      if (fb) {
        await fb.logout();
      }
    } catch (e) {
      console.error('Logout error:', e);
    }
    const state = window.DSA.Store.getState();
    state.sessionUserId = null;
    const assistantRoot = document.getElementById('assistant-root');
    if (assistantRoot) assistantRoot.innerHTML = '';
    renderAuthScreen('login');
  }

  window.DSA.Auth = {
    renderAuthScreen,
    logout
  };
})();
