window.DSA = window.DSA || {};

(function () {
  let currentAdminTab = 'overview';
  let studentSearchQuery = '';
  let studentStatusFilter = 'all';
  let studentSortBy = 'newest';
  let selectedPerfStudentId = '';

  function ensureAdminAccess() {
    const actualUser = window.DSA.Store.getActualUser();
    if (!actualUser || actualUser.role !== 'admin' || window.DSA.Store.isStudentPreviewMode()) {
      window.DSA.UI.toast('غير مصرح لك بالوصول إلى لوحة تحكم الأدمن.', 'danger');
      window.DSA.App.navigate('student-home');
      return false;
    }
    return true;
  }

  function confirmActionModal({ title, message, confirmLabel = 'تأكيد', confirmClass = 'btn-danger', onConfirm }) {
    const esc = window.DSA.UI.escHtml;
    const modal = window.DSA.UI.showModal({
      title: esc(title),
      size: 'modal-sm',
      bodyHtml: `
        <p style="margin:0;line-height:1.8;color:var(--text-main);">${message}</p>
      `,
      footerHtml: `
        <button type="button" class="btn btn-outline" id="confirm-modal-cancel">إلغاء</button>
        <button type="button" class="btn ${confirmClass}" id="confirm-modal-ok">${esc(confirmLabel)}</button>
      `
    });
    document.getElementById('confirm-modal-cancel').onclick = () => modal.close();
    document.getElementById('confirm-modal-ok').onclick = async () => {
      const okBtn = document.getElementById('confirm-modal-ok');
      okBtn.disabled = true;
      try {
        await onConfirm(modal);
      } finally {
        if (document.getElementById('confirm-modal-ok')) {
          okBtn.disabled = false;
        }
      }
    };
  }

  function computeStudentAnalytics(stu) {
    const Store = window.DSA.Store;
    const state = Store.getState();
    const prog = Store.ensureStudentProgress(stu);
    const activeStations = Store.getAvailableStations(false);

    const stationBreakdown = activeStations.map(st => {
      const lessons = Store.getStationLessons(st.id);
      const doneLessons = lessons.filter(l => prog.completedLessons.includes(l.id)).length;
      const attempts = (prog.quizAttempts && prog.quizAttempts[st.id]) || [];
      const bestScore = attempts.length ? Math.max(...attempts.map(a => Number(a.score || 0))) : null;
      const passed = prog.passedStations.includes(st.id);
      return {
        station: st,
        doneLessons,
        totalLessons: lessons.length,
        attempts,
        bestScore,
        passed
      };
    });

    const strengths = [];
    const improvements = [];

    stationBreakdown.forEach(item => {
      if (item.passed && item.bestScore !== null && item.bestScore >= 85) {
        strengths.push(`تفوق واضح في محطة ${item.station.shortTitle} بأعلى درجة ${item.bestScore}%`);
      } else if (item.passed) {
        strengths.push(`اجتياز محطة ${item.station.shortTitle} بنجاح (${item.bestScore !== null ? item.bestScore + '%' : 'مجتازة'})`);
      } else if (item.bestScore !== null && item.bestScore < 70) {
        improvements.push(`محطة ${item.station.shortTitle}: يحتاج إلى مراجعة قبل إعادة الاختبار (أعلى درجة ${item.bestScore}%)`);
      } else if (item.doneLessons > 0 && !item.passed) {
        improvements.push(`محطة ${item.station.shortTitle}: أكمل ${item.doneLessons}/${item.totalLessons} دروس ولم يجتز الاختبار بعد`);
      } else if (item.doneLessons === 0) {
        improvements.push(`محطة ${item.station.shortTitle}: لم يبدأ الطالب دروس هذه المحطة بعد`);
      }
    });

    const wrongPrompts = [];
    Object.entries(prog.quizAttempts || {}).forEach(([stId, list]) => {
      const st = state.stations.find(s => s.id === stId);
      const stName = st ? st.shortTitle : stId;
      (list || []).forEach(att => {
        if (Array.isArray(att.answers)) {
          att.answers.forEach(a => {
            if (!a.isCorrect && a.prompt) {
              wrongPrompts.push({ station: stName, prompt: a.prompt, studentText: a.studentText, correctText: a.correctText });
            }
          });
        }
      });
    });

    if (prog.finalExam && Array.isArray(prog.finalExam.answers)) {
      prog.finalExam.answers.forEach(a => {
        if (!a.isCorrect && a.prompt) {
          wrongPrompts.push({ station: 'الاختبار النهائي', prompt: a.prompt, studentText: a.studentText, correctText: a.correctText });
        }
      });
    }

    if ((prog.completedLabs || []).length >= 3) {
      strengths.push(`إتقان التطبيق العملي بإنجاز ${prog.completedLabs.length} مهام في المعمل الرقمي`);
    } else if ((prog.completedLabs || []).length === 0) {
      improvements.push('المعمل الرقمي: لم يطبّق الطالب أي مهمة عملية تفاعلية بعد');
    }

    const allAttemptScores = [
      ...Object.values(prog.quizAttempts || {}).flat().map(a => Number(a.score || 0)),
      ...((prog.finalExamAttempts || []).map(a => Number(a.score || 0)))
    ];
    if (!prog.finalExamAttempts?.length && prog.finalExam) {
      allAttemptScores.push(Number(prog.finalExam.score || 0));
    }
    const avgScore = allAttemptScores.length
      ? Math.round(allAttemptScores.reduce((s, x) => s + x, 0) / allAttemptScores.length)
      : null;

    return {
      stationBreakdown,
      strengths,
      improvements,
      wrongPrompts,
      avgScore,
      totalAttempts: allAttemptScores.length
    };
  }

  function renderAdminDashboard(container, initialTab) {
    if (!ensureAdminAccess()) return;

    if (initialTab) currentAdminTab = initialTab;
    const state = window.DSA.Store.getState();
    const students = state.users.filter(u => u.role === 'student');
    const activeCount = students.filter(s => s.status !== 'disabled').length;
    const certCount = students.filter(s => s.progress && s.progress.certificate).length;

    container.innerHTML = `
      <div class="hero-banner" style="background:linear-gradient(135deg,#0b1530,#1e293b,#6c3ce9);">
        <div>
          <h1>🛡️ لوحة تحكم الأدمن الشاملة</h1>
          <p>إدارة كاملة للطلاب، تقارير الأداء والإجابات، المحطات والدروس، الاختبارات، الشهادات، وإحصائيات الأكاديمية.</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">
          <button type="button" class="btn btn-turquoise" id="enter-student-preview-btn">🎓 معاينة واجهة الطالب التجريبي</button>
          <span class="badge badge-turquoise">الطلاب: ${students.length} (نشط: ${activeCount})</span>
          <span class="badge badge-warning">الشهادات الصادرة: ${certCount}</span>
        </div>
      </div>

      <div class="admin-tabs">
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'overview' ? 'active' : ''}" data-admin-tab="overview">📊 إحصائيات الأكاديمية</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'students' ? 'active' : ''}" data-admin-tab="students">👥 إدارة الطلاب</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'performance' ? 'active' : ''}" data-admin-tab="performance">📈 متابعة أداء الطلاب</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'curriculum' ? 'active' : ''}" data-admin-tab="curriculum">🗺️ المحطات والدروس</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'quizzes' ? 'active' : ''}" data-admin-tab="quizzes">📝 الاختبارات</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'gamification' ? 'active' : ''}" data-admin-tab="gamification">🏆 التحفيز والمسابقات</button>
        <button type="button" class="admin-tab-btn ${currentAdminTab === 'certificates' ? 'active' : ''}" data-admin-tab="certificates">🎓 إدارة الشهادات</button>
      </div>

      <div id="admin-tab-content"></div>
    `;

    const previewBtn = document.getElementById('enter-student-preview-btn');
    if (previewBtn) {
      previewBtn.onclick = () => {
        if (window.DSA.Store.enterStudentPreview()) {
          window.DSA.UI.toast('تم الدخول إلى وضع معاينة واجهة الطالب التجريبي (لن تتأثر بيانات الطلاب الحقيقيين).', 'info');
          window.DSA.App.renderApp();
        }
      };
    }

    container.querySelectorAll('[data-admin-tab]').forEach(btn => {
      btn.onclick = () => {
        currentAdminTab = btn.getAttribute('data-admin-tab');
        renderAdminDashboard(container, currentAdminTab);
      };
    });

    const mount = document.getElementById('admin-tab-content');
    if (currentAdminTab === 'overview') renderOverviewTab(mount);
    else if (currentAdminTab === 'students') renderStudentsTab(mount);
    else if (currentAdminTab === 'performance') renderPerformanceTab(mount);
    else if (currentAdminTab === 'curriculum') renderCurriculumTab(mount);
    else if (currentAdminTab === 'quizzes') renderQuizzesTab(mount);
    else if (currentAdminTab === 'gamification') renderGamificationTab(mount);
    else if (currentAdminTab === 'certificates') renderCertificatesTab(mount);
  }

  /* ========================================================================
     1. Academy Statistics & Overview Tab
     ======================================================================== */
  function renderOverviewTab(mount) {
    if (!ensureAdminAccess()) return;
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const students = state.users.filter(u => u.role === 'student');
    const activeStudents = students.filter(s => s.status !== 'disabled');
    const disabledCount = students.length - activeStudents.length;

    const totalPassedStations = students.reduce((sum, s) => {
      const p = Store.ensureStudentProgress(s);
      return sum + (p.passedStations ? p.passedStations.length : 0);
    }, 0);

    const allQuizScores = [];
    let totalPoints = 0;
    let totalStars = 0;
    students.forEach(s => {
      const p = Store.ensureStudentProgress(s);
      totalPoints += Number(p.points || 0);
      totalStars += Number(p.stars || 0);
      Object.values(p.quizAttempts || {}).flat().forEach(att => {
        allQuizScores.push(Number(att.score || 0));
      });
      if (Array.isArray(p.finalExamAttempts) && p.finalExamAttempts.length) {
        p.finalExamAttempts.forEach(att => allQuizScores.push(Number(att.score || 0)));
      } else if (p.finalExam) {
        allAttemptAdd(allQuizScores, p.finalExam);
      }
    });

    function allAttemptAdd(arr, exam) {
      if (exam && exam.score !== undefined) arr.push(Number(exam.score || 0));
    }

    const avgQuizScore = allQuizScores.length
      ? Math.round(allQuizScores.reduce((a, b) => a + b, 0) / allQuizScores.length)
      : 0;

    const avgProgress = students.length
      ? Math.round(students.reduce((sum, s) => sum + Store.getStudentOverallProgress(s).percent, 0) / students.length)
      : 0;
    const certs = students.filter(s => s.progress && s.progress.certificate).length;

    const sortedStations = [...state.stations].sort((a, b) => (a.order || 0) - (b.order || 0));
    const stationStats = sortedStations.map(st => {
      const stLessons = Store.getStationLessons(st.id);
      const lessonIds = new Set(stLessons.map(l => l.id));
      let lessonCompletions = 0;
      let activeLearners = 0;
      let passedCount = 0;
      let attemptsCount = 0;
      const scores = [];

      students.forEach(stu => {
        const p = Store.ensureStudentProgress(stu);
        const doneHere = (p.completedLessons || []).filter(id => lessonIds.has(id)).length;
        lessonCompletions += doneHere;
        if (doneHere > 0) activeLearners++;
        if ((p.passedStations || []).includes(st.id)) passedCount++;
        const stAttempts = (p.quizAttempts && p.quizAttempts[st.id]) || [];
        attemptsCount += stAttempts.length;
        stAttempts.forEach(a => scores.push(Number(a.score || 0)));
      });

      const avgStScore = scores.length ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length) : 0;
      const completionRate = students.length ? Math.round((passedCount / students.length) * 100) : 0;
      return {
        st,
        lessonsCount: stLessons.length,
        activeLearners,
        lessonCompletions,
        passedCount,
        attemptsCount,
        avgStScore,
        completionRate
      };
    });

    const tiers = {
      graduated: students.filter(s => s.progress && s.progress.certificate).length,
      advanced: students.filter(s => !(s.progress && s.progress.certificate) && Store.getStudentOverallProgress(s).percent >= 60).length,
      inProgress: students.filter(s => {
        const pct = Store.getStudentOverallProgress(s).percent;
        return pct > 0 && pct < 60;
      }).length,
      notStarted: students.filter(s => Store.getStudentOverallProgress(s).percent === 0).length
    };

    mount.innerHTML = `
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-icon" style="background:#e0f2fe;color:#0284c7;">👥</div><div><div class="kpi-val">${students.length}</div><div class="kpi-label">إجمالي عدد الطلاب</div></div></div>
        <div class="kpi-card"><div class="kpi-icon" style="background:#d1fae5;color:#047857;">✅</div><div><div class="kpi-val">${activeStudents.length}</div><div class="kpi-label">الطلاب النشطون (معطل: ${disabledCount})</div></div></div>
        <div class="kpi-card"><div class="kpi-icon" style="background:#f1ecfe;color:#6c3ce9;">🗺️</div><div><div class="kpi-val">${totalPassedStations}</div><div class="kpi-label">المحطات المكتملة (إجمالي الإنجاز)</div></div></div>
        <div class="kpi-card"><div class="kpi-icon" style="background:#e0f9fd;color:#0891b2;">📝</div><div><div class="kpi-val">${avgQuizScore}%</div><div class="kpi-label">متوسط درجات الاختبارات (${allQuizScores.length} محاولة)</div></div></div>
        <div class="kpi-card"><div class="kpi-icon" style="background:#fef3c7;color:#b45309;">💎</div><div><div class="kpi-val">${totalPoints}</div><div class="kpi-label">إجمالي النقاط (⭐ ${totalStars} نجمة)</div></div></div>
        <div class="kpi-card"><div class="kpi-icon" style="background:#ffe4e6;color:#be123c;">🎓</div><div><div class="kpi-val">${certs}</div><div class="kpi-label">الشهادات الصادرة (تقدم عام ${avgProgress}%)</div></div></div>
      </div>

      <div class="widgets-grid" style="margin-bottom:20px;">
        <div class="card">
          <h3 style="margin-top:0;">📊 إحصائيات استخدام المحطات التعليمية</h3>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>المحطة</th>
                  <th>الدروس</th>
                  <th>متفاعلون</th>
                  <th>محاولات الاختبار</th>
                  <th>متوسط الدرجة</th>
                  <th>نسبة الإكمال</th>
                </tr>
              </thead>
              <tbody>
                ${stationStats.map(item => `
                  <tr>
                    <td>
                      <div style="display:flex;align-items:center;gap:8px;">
                        <img src="${esc(item.st.icon)}" alt="" style="width:22px;height:22px;">
                        <strong>${esc(item.st.shortTitle)}</strong>
                      </div>
                    </td>
                    <td>${item.lessonsCount}</td>
                    <td>${item.activeLearners} طالب (${item.lessonCompletions} درس)</td>
                    <td>${item.attemptsCount}</td>
                    <td><strong>${item.attemptsCount ? item.avgStScore + '%' : '—'}</strong></td>
                    <td style="min-width:130px;">
                      <div style="display:flex;justify-content:space-between;font-size:0.78rem;margin-bottom:3px;">
                        <span>${item.passedCount}/${students.length}</span>
                        <strong>${item.completionRate}%</strong>
                      </div>
                      <div class="stat-bar-track">
                        <div class="stat-bar-fill" style="width:${item.completionRate}%;background:${esc(item.st.color)};"></div>
                      </div>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card">
          <h3 style="margin-top:0;">📈 تقارير تقدم الطلاب</h3>
          <div style="display:grid;gap:12px;">
            ${[
              { label: 'خريجون حاصلون على الشهادة', val: tiers.graduated, color: '#10b981' },
              { label: 'مستوى متقدم (60% فأكثر)', val: tiers.advanced, color: '#6c3ce9' },
              { label: 'قيد التعلّم (1% - 59%)', val: tiers.inProgress, color: '#06b6d4' },
              { label: 'لم يبدؤوا بعد (0%)', val: tiers.notStarted, color: '#94a3b8' }
            ].map(row => {
              const pct = students.length ? Math.round((row.val / students.length) * 100) : 0;
              return `
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:4px;">
                    <span>${row.label}</span>
                    <strong>${row.val} طالب (${pct}%)</strong>
                  </div>
                  <div class="stat-bar-track">
                    <div class="stat-bar-fill" style="width:${pct}%;background:${row.color};"></div>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <hr style="border:none;border-top:1px solid var(--border-color);margin:16px 0;">
          <h4 style="margin:0 0 10px;">🏅 أعلى الطلاب إنجازًا</h4>
          ${[...students]
            .sort((a, b) => (Store.ensureStudentProgress(b).points || 0) - (Store.ensureStudentProgress(a).points || 0))
            .slice(0, 4)
            .map((s, idx) => {
              const p = Store.ensureStudentProgress(s);
              const ov = Store.getStudentOverallProgress(s);
              return `
                <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border-color);border-radius:8px;margin-bottom:6px;">
                  <span><strong>#${idx + 1} ${esc(s.name)}</strong> <span style="font-size:0.78rem;color:var(--text-muted);">(${ov.percent}%)</span></span>
                  <span style="font-size:0.84rem;font-weight:700;color:var(--brand-purple);">💎 ${p.points} • ⭐ ${p.stars}</span>
                </div>
              `;
            }).join('') || '<p style="color:var(--text-muted);font-size:0.86rem;">لا يوجد طلاب مسجلون بعد.</p>'}
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">⚙️ إعدادات عامة للأكاديمية والنسخ الاحتياطي</h3>
        <div class="form-row">
          <div class="form-group">
            <label class="form-label">اسم الأكاديمية بالعربية</label>
            <input type="text" id="set-name-ar" class="form-control" value="${esc(state.settings.academyNameAr)}">
          </div>
          <div class="form-group">
            <label class="form-label">اسم الأكاديمية بالإنجليزية</label>
            <input type="text" id="set-name-en" class="form-control" dir="ltr" value="${esc(state.settings.academyNameEn)}">
          </div>
          <div class="form-group">
            <label class="form-label">اسم صاحبة الأكاديمية (إعداد وتنفيذ)</label>
            <input type="text" id="set-owner-name" class="form-control" dir="ltr" value="${esc(state.settings.ownerName || 'Safia Aljazwi')}">
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="save-general-settings">💾 حفظ الإعدادات</button>
          <button type="button" class="btn btn-outline" id="export-backup-btn">⬇️ تصدير نسخة احتياطية JSON</button>
          <button type="button" class="btn btn-danger" id="reset-demo-btn">🔄 استعادة البيانات الافتراضية</button>
        </div>
      </div>
    `;

    document.getElementById('save-general-settings').onclick = () => {
      state.settings.academyNameAr = document.getElementById('set-name-ar').value.trim() || 'أكاديمية المهارات الرقمية';
      state.settings.academyNameEn = document.getElementById('set-name-en').value.trim() || 'Digital Skills Academy';
      state.settings.ownerName = document.getElementById('set-owner-name').value.trim() || 'Safia Aljazwi';
      Store.save();
      window.DSA.UI.toast('تم حفظ إعدادات الأكاديمية!', 'success');
      window.DSA.App.renderApp();
    };

    document.getElementById('export-backup-btn').onclick = () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'dsa-academy-backup.json';
      a.click();
      URL.revokeObjectURL(url);
      window.DSA.UI.toast('تم تصدير النسخة الاحتياطية!', 'success');
    };

    document.getElementById('reset-demo-btn').onclick = () => {
      confirmActionModal({
        title: 'استعادة البيانات الافتراضية',
        message: 'هل أنت متأكد من إعادة ضبط المناهج والإعدادات إلى الوضع الافتراضي؟',
        confirmLabel: 'نعم، استعادة البيانات',
        onConfirm: async (modal) => {
          await Store.resetAll();
          modal.close();
          window.DSA.UI.toast('تمت استعادة البيانات الافتراضية ومزامنتها.', 'info');
          renderOverviewTab(mount);
        }
      });
    };
  }

  /* ========================================================================
     2. Students Management Tab (Search, Filter, Profile, Auth Delete, Disable)
     ======================================================================== */
  function renderStudentsTab(mount) {
    if (!ensureAdminAccess()) return;
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const allStudents = state.users.filter(u => u.role === 'student');

    const getFilteredStudents = () => {
      const q = studentSearchQuery.trim().toLowerCase();
      return allStudents
        .filter(stu => {
          const matchesQuery = !q ||
            (stu.name || '').toLowerCase().includes(q) ||
            (stu.email || '').toLowerCase().includes(q);
          const matchesStatus = studentStatusFilter === 'all' ||
            (studentStatusFilter === 'active' && stu.status !== 'disabled') ||
            (studentStatusFilter === 'disabled' && stu.status === 'disabled');
          return matchesQuery && matchesStatus;
        })
        .sort((a, b) => {
          if (studentSortBy === 'name') return (a.name || '').localeCompare(b.name || '', 'ar');
          if (studentSortBy === 'progress') return Store.getStudentOverallProgress(b).percent - Store.getStudentOverallProgress(a).percent;
          if (studentSortBy === 'points') return (Store.ensureStudentProgress(b).points || 0) - (Store.ensureStudentProgress(a).points || 0);
          return String(b.createdAt || '').localeCompare(String(a.createdAt || ''));
        });
    };

    mount.innerHTML = `
      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
          <div>
            <h3 style="margin:0;">👥 إدارة الطلاب المسجلين (${allStudents.length})</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted);">ابحث عن الطلاب، افتح الملف المستقل لكل طالب، أضف طالبًا جديدًا، أو عطّل/فعّل/احذف حسابًا بأمان.</p>
          </div>
          <button type="button" class="btn btn-primary" id="admin-add-student-btn">➕ إضافة طالب جديد</button>
        </div>

        <div class="form-row" style="margin-bottom:16px;align-items:end;">
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label">🔍 البحث عن طالب (بالاسم أو البريد)</label>
            <input type="text" id="stu-search-input" class="form-control" placeholder="اكتب اسم الطالب أو بريده الإلكتروني..." value="${esc(studentSearchQuery)}">
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label">الحالة</label>
            <select id="stu-status-filter" class="form-control">
              <option value="all" ${studentStatusFilter === 'all' ? 'selected' : ''}>جميع الطلاب</option>
              <option value="active" ${studentStatusFilter === 'active' ? 'selected' : ''}>النشطون فقط</option>
              <option value="disabled" ${studentStatusFilter === 'disabled' ? 'selected' : ''}>المعطلون فقط</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label">ترتيب حسب</label>
            <select id="stu-sort-select" class="form-control">
              <option value="newest" ${studentSortBy === 'newest' ? 'selected' : ''}>تاريخ التسجيل (الأحدث)</option>
              <option value="progress" ${studentSortBy === 'progress' ? 'selected' : ''}>نسبة التقدم</option>
              <option value="points" ${studentSortBy === 'points' ? 'selected' : ''}>النقاط</option>
              <option value="name" ${studentSortBy === 'name' ? 'selected' : ''}>الاسم أبجديًا</option>
            </select>
          </div>
        </div>

        <div id="admin-students-table-area"></div>
      </div>
    `;

    const drawTable = () => {
      const list = getFilteredStudents();
      const area = document.getElementById('admin-students-table-area');
      if (!area) return;

      if (!list.length) {
        area.innerHTML = `<div class="notice notice-info"><span>ℹ️</span><div>لا يوجد طلاب مطابقون لمعايير البحث الحالية.</div></div>`;
        return;
      }

      area.innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>البريد الإلكتروني</th>
                <th>تاريخ التسجيل</th>
                <th>الحالة</th>
                <th>مستوى التقدم</th>
                <th>النقاط / النجوم</th>
                <th>المحطات</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              ${list.map(stu => {
                const prog = Store.ensureStudentProgress(stu);
                const ov = Store.getStudentOverallProgress(stu);
                const lv = window.DSA.Gamification.getLevelInfo(prog.points || 0).current;
                const disabled = stu.status === 'disabled';
                return `
                  <tr>
                    <td>
                      <strong>${esc(stu.name)}</strong>
                      <div style="font-size:0.76rem;color:var(--text-muted);">${lv.icon} ${lv.name}</div>
                    </td>
                    <td dir="ltr">${esc(stu.email)}</td>
                    <td dir="ltr">${esc(stu.createdAt || '—')}</td>
                    <td><span class="badge ${disabled ? 'badge-danger' : 'badge-success'}">${disabled ? 'معطل' : 'نشط'}</span></td>
                    <td style="min-width:130px;">
                      <div style="display:flex;justify-content:space-between;font-size:0.8rem;">
                        <strong>${ov.percent}%</strong>
                        <span>${ov.completedLessons}/${ov.totalLessons}</span>
                      </div>
                      <div class="stat-bar-track" style="margin-top:4px;">
                        <div class="stat-bar-fill" style="width:${ov.percent}%;background:var(--brand-purple);"></div>
                      </div>
                    </td>
                    <td>💎 ${prog.points} | ⭐ ${prog.stars}</td>
                    <td>${ov.passedStations} / ${ov.totalStations}</td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-turquoise btn-sm" data-profile-stu="${stu.id}">👤 ملف الطالب</button>
                        <button type="button" class="btn btn-outline btn-sm" data-edit-stu="${stu.id}">✏️ تعديل</button>
                        <button type="button" class="btn ${disabled ? 'btn-success' : 'btn-warning'} btn-sm" data-toggle-stu="${stu.id}">${disabled ? 'تفعيل' : 'تعطيل'}</button>
                        <button type="button" class="btn btn-danger btn-sm" data-del-stu="${stu.id}">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      area.querySelectorAll('[data-profile-stu]').forEach(btn => {
        btn.onclick = () => {
          const stu = state.users.find(u => u.id === btn.getAttribute('data-profile-stu'));
          if (stu) openStudentProfileModal(stu, () => renderStudentsTab(mount));
        };
      });

      area.querySelectorAll('[data-edit-stu]').forEach(btn => {
        btn.onclick = () => {
          const stu = state.users.find(u => u.id === btn.getAttribute('data-edit-stu'));
          if (stu) openStudentFormModal(stu, () => renderStudentsTab(mount));
        };
      });

      area.querySelectorAll('[data-toggle-stu]').forEach(btn => {
        btn.onclick = async () => {
          const stu = state.users.find(u => u.id === btn.getAttribute('data-toggle-stu'));
          if (!stu) return;
          const nextStatus = stu.status === 'disabled' ? 'active' : 'disabled';
          const fb = window.DSA.Firebase;
          btn.disabled = true;

          try {
            if (fb) {
              try {
                await fb.callApi('/api/admin', { action: 'toggle-status', uid: stu.id, status: nextStatus });
              } catch (apiErr) {
                if (apiErr.code !== 'API_NOT_FOUND' && apiErr.code !== 'SERVER_NOT_CONFIGURED') {
                  throw apiErr;
                }
              }
            }
            stu.status = nextStatus;
            await Store.save();
            window.DSA.UI.toast(`تم ${nextStatus === 'disabled' ? 'تعطيل' : 'تفعيل'} حساب ${stu.name} مع الحفاظ على كافة بياناته.`, 'info');
            drawTable();
          } catch (err) {
            btn.disabled = false;
            window.DSA.UI.toast((err && err.message) || 'تعذر تغيير حالة الطالب.', 'danger');
          }
        };
      });

      area.querySelectorAll('[data-del-stu]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-del-stu');
          const stu = state.users.find(u => u.id === id);
          if (!stu || stu.role !== 'student') return;

          confirmActionModal({
            title: 'تأكيد حذف حساب الطالب',
            message: `هل أنت متأكد من حذف حساب الطالب <strong>${esc(stu.name)}</strong> (<span dir="ltr">${esc(stu.email)}</span>)؟<br><br>سيتم حذف حسابه ونتائجه نهائيًا دون التأثير على محتوى الأكاديمية أو بيانات الطلاب الآخرين.`,
            confirmLabel: '🗑️ نعم، حذف الطالب نهائيًا',
            onConfirm: async (modal) => {
              const fb = window.DSA.Firebase;
              try {
                if (fb) {
                  await fb.callApi('/api/admin', { action: 'delete-student', uid: stu.id });
                }
                state.users = state.users.filter(u => u.id !== id);
                await Store.save();
                modal.close();
                window.DSA.UI.toast(`تم حذف الطالب ${stu.name} نهائيًا.`, 'success');
                renderStudentsTab(mount);
              } catch (err) {
                window.DSA.UI.toast(
                  (err && (err.code === 'SERVER_NOT_CONFIGURED' || err.code === 'API_NOT_FOUND'))
                    ? 'حذف حساب Firebase Authentication يتطلب ضبط متغير FIREBASE_SERVICE_ACCOUNT_JSON على خادم Vercel (/api/admin).'
                    : ((err && err.message) || 'تعذر حذف الطالب.'),
                  'danger'
                );
              }
            }
          });
        };
      });
    };

    document.getElementById('admin-add-student-btn').onclick = () => openStudentFormModal(null, () => renderStudentsTab(mount));
    document.getElementById('stu-search-input').oninput = (e) => { studentSearchQuery = e.target.value; drawTable(); };
    document.getElementById('stu-status-filter').onchange = (e) => { studentStatusFilter = e.target.value; drawTable(); };
    document.getElementById('stu-sort-select').onchange = (e) => { studentSortBy = e.target.value; drawTable(); };

    drawTable();
  }

  function openStudentFormModal(student, onDone) {
    const isEdit = Boolean(student);
    const esc = window.DSA.UI.escHtml;
    const modal = window.DSA.UI.showModal({
      title: isEdit ? `✏️ تعديل بيانات الطالب: ${esc(student.name)}` : '➕ إضافة طالب جديد',
      bodyHtml: `
        <form id="admin-stu-form">
          <div class="form-group">
            <label class="form-label">الاسم الكامل</label>
            <input type="text" id="stu-f-name" class="form-control" value="${isEdit ? esc(student.name) : ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">البريد الإلكتروني</label>
            <input type="email" id="stu-f-email" class="form-control" dir="ltr" value="${isEdit ? esc(student.email) : ''}" ${isEdit ? 'readonly style="background:#f1f5f9;"' : ''} required>
          </div>
          <div class="form-row">
            ${!isEdit ? `
              <div class="form-group">
                <label class="form-label">كلمة المرور (6 أحرف على الأقل)</label>
                <input type="text" id="stu-f-pass" class="form-control" dir="ltr" minlength="6" value="Student@123" required>
              </div>
            ` : (window.DSA.Firebase ? `
              <div class="form-group">
                <label class="form-label">كلمة المرور (Firebase Auth)</label>
                <button type="button" class="btn btn-outline btn-sm" id="stu-reset-pass-btn" style="width:100%;">📩 إرسال رابط تغيير كلمة المرور</button>
              </div>
            ` : `
              <div class="form-group">
                <label class="form-label">كلمة المرور (الوضع المحلي)</label>
                <input type="text" id="stu-f-pass-edit" class="form-control" dir="ltr" minlength="6" value="${esc(student.password || 'Student@123')}" required>
              </div>
            `)}
            <div class="form-group">
              <label class="form-label">حالة الحساب</label>
              <select id="stu-f-status" class="form-control">
                <option value="active" ${!isEdit || student.status !== 'disabled' ? 'selected' : ''}>نشط (Active)</option>
                <option value="disabled" ${isEdit && student.status === 'disabled' ? 'selected' : ''}>معطل (Disabled)</option>
              </select>
            </div>
          </div>
          <button type="submit" id="admin-stu-submit-btn" class="btn btn-primary" style="width:100%;">💾 حفظ بيانات الطالب</button>
        </form>
      `
    });

    if (isEdit) {
      const resetBtn = document.getElementById('stu-reset-pass-btn');
      if (resetBtn) {
        resetBtn.onclick = async () => {
          const fb = window.DSA.Firebase;
          resetBtn.disabled = true;
          try {
            await fb.sendPasswordReset(student.email);
            window.DSA.UI.toast(`تم إرسال رابط إعادة تعيين كلمة المرور إلى ${student.email}`, 'success');
          } catch (err) {
            window.DSA.UI.toast(fb.getAuthErrorMessage(err), 'danger');
          } finally {
            resetBtn.disabled = false;
          }
        };
      }
    }

    document.getElementById('admin-stu-form').onsubmit = async (e) => {
      e.preventDefault();
      const state = window.DSA.Store.getState();
      const fb = window.DSA.Firebase;
      const submitBtn = document.getElementById('admin-stu-submit-btn');
      const name = document.getElementById('stu-f-name').value.trim();
      const email = document.getElementById('stu-f-email').value.trim().toLowerCase();
      const status = document.getElementById('stu-f-status').value;

      if (state.users.some(u => u.email.toLowerCase() === email && (!isEdit || u.id !== student.id))) {
        window.DSA.UI.toast('هذا البريد الإلكتروني مستخدم لحساب آخر!', 'danger');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = '⏳ جاري الحفظ...';

      try {
        if (isEdit) {
          student.name = name;
          student.status = status;
          if (!fb) {
            const editPassEl = document.getElementById('stu-f-pass-edit');
            if (editPassEl && editPassEl.value) student.password = editPassEl.value;
          }
          await window.DSA.Store.save();
        } else {
          const password = document.getElementById('stu-f-pass').value;
          let createdStudent = null;
          if (fb) {
            try {
              const apiRes = await fb.callApi('/api/admin', {
                action: 'create-student',
                name,
                email,
                password,
                status
              });
              if (apiRes && apiRes.student) createdStudent = apiRes.student;
            } catch (apiErr) {
              if (apiErr.code !== 'API_NOT_FOUND' && apiErr.code !== 'SERVER_NOT_CONFIGURED') {
                throw apiErr;
              }
            }
          }

          if (createdStudent) {
            state.users.push(createdStudent);
            await window.DSA.Store.save();
          } else {
            const uid = fb
              ? await fb.createStudentAsAdmin({ name, email, password })
              : ('stu-' + Date.now());
            const newStu = {
              id: uid,
              name,
              email,
              role: 'student',
              status,
              createdAt: new Date().toISOString().slice(0, 10),
              progress: window.DSA.Store.buildEmptyProgress()
            };
            if (!fb) newStu.password = password;
            state.users.push(newStu);
            await window.DSA.Store.save();
          }
        }
        modal.close();
        window.DSA.UI.toast('تم حفظ بيانات الطالب بنجاح!', 'success');
        onDone();
      } catch (err) {
        window.DSA.UI.toast(fb && err && err.code && err.code.startsWith('auth/') ? fb.getAuthErrorMessage(err) : ((err && err.message) || 'تعذر حفظ بيانات الطالب.'), 'danger');
        submitBtn.disabled = false;
        submitBtn.textContent = '💾 حفظ بيانات الطالب';
      }
    };
  }

  function renderStudentPerformanceDetailsHtml(stu) {
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const prog = Store.ensureStudentProgress(stu);
    const ov = Store.getStudentOverallProgress(stu);
    const lv = window.DSA.Gamification.getLevelInfo(prog.points || 0).current;
    const analytics = computeStudentAnalytics(stu);

    const attemptsHtml = Object.entries(prog.quizAttempts || {}).map(([stId, list]) => {
      const st = state.stations.find(s => s.id === stId);
      return `
        <div style="margin-bottom:14px;border:1px solid var(--border-color);border-radius:10px;padding:12px;">
          <h4 style="margin:0 0 8px;">${st ? esc(st.shortTitle) : esc(stId)} (${list.length} محاولة)</h4>
          ${list.map((att, idx) => `
            <div style="background:#f8fafc;padding:10px;border-radius:8px;margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:6px;font-size:0.86rem;margin-bottom:6px;">
                <strong>محاولة #${idx + 1} — التاريخ: <span dir="ltr">${esc(att.date || '—')}</span></strong>
                <span class="badge ${att.passed ? 'badge-success' : 'badge-danger'}">${att.score}% (${att.passed ? 'ناجح' : 'لم يجتز'})</span>
              </div>
              ${Array.isArray(att.answers) && att.answers.length ? att.answers.map((a, qi) => `
                <div style="font-size:0.82rem;padding:5px 0;border-top:1px dashed #e2e8f0;">
                  ${a.isCorrect ? '✅' : '❌'} <strong>س${qi + 1}:</strong> ${esc(a.prompt)}<br>
                  <span style="color:#475569;">إجابة الطالب: <strong>${esc(a.studentText)}</strong></span>
                  ${!a.isCorrect ? `<span style="color:#047857;"> | الإجابة الصحيحة: <strong>${esc(a.correctText)}</strong></span>` : ''}
                </div>
              `).join('') : '<div style="font-size:0.8rem;color:var(--text-muted);">محاولة مسجلة بدون تفصيل أسئلة.</div>'}
            </div>
          `).join('')}
        </div>
      `;
    }).join('');

    const finalAttempts = (Array.isArray(prog.finalExamAttempts) && prog.finalExamAttempts.length)
      ? prog.finalExamAttempts
      : (prog.finalExam ? [prog.finalExam] : []);

    return `
      <div class="kpi-grid" style="margin-bottom:16px;">
        <div class="kpi-card"><div><div class="kpi-val">${ov.percent}%</div><div class="kpi-label">التقدم الكلي (${ov.completedLessons}/${ov.totalLessons} درس)</div></div></div>
        <div class="kpi-card"><div><div class="kpi-val">💎 ${prog.points}</div><div class="kpi-label">النقاط (⭐ ${prog.stars} نجمة)</div></div></div>
        <div class="kpi-card"><div><div class="kpi-val">${analytics.avgScore !== null ? analytics.avgScore + '%' : '—'}</div><div class="kpi-label">متوسط الاختبارات (${analytics.totalAttempts} محاولة)</div></div></div>
        <div class="kpi-card"><div><div class="kpi-val">${lv.icon} ${lv.name}</div><div class="kpi-label">المستوى (${(prog.completedLabs || []).length} مهام معمل)</div></div></div>
      </div>

      <div class="widgets-grid" style="margin-bottom:16px;">
        <div class="card" style="padding:14px;">
          <h4 style="margin:0 0 10px;">🗺️ المحطات المكتملة وغير المكتملة</h4>
          ${analytics.stationBreakdown.map(item => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border-color);border-radius:8px;margin-bottom:6px;background:${item.passed ? '#ecfdf5' : '#f8fafc'};">
              <div>
                <strong>${item.passed ? '✅' : '⏳'} ${esc(item.station.shortTitle)}</strong>
                <div style="font-size:0.78rem;color:var(--text-muted);">الدروس: ${item.doneLessons}/${item.totalLessons} • المحاولات: ${item.attempts.length}</div>
              </div>
              <span class="badge ${item.passed ? 'badge-success' : (item.bestScore !== null ? 'badge-warning' : 'badge-neutral')}">
                ${item.passed ? `مكتملة (${item.bestScore !== null ? item.bestScore + '%' : 'مجتازة'})` : (item.bestScore !== null ? `أعلى درجة ${item.bestScore}%` : 'غير مكتملة')}
              </span>
            </div>
          `).join('')}
        </div>

        <div class="card" style="padding:14px;">
          <h4 style="margin:0 0 10px;">🎯 تقرير نقاط القوة والتحسين</h4>
          <div style="margin-bottom:10px;">
            <strong style="color:#047857;font-size:0.86rem;">💪 نقاط القوة:</strong>
            ${analytics.strengths.length
              ? `<ul style="margin:4px 0 0;padding-right:18px;font-size:0.83rem;">${analytics.strengths.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`
              : '<div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">لم تتشكل نقاط قوة مسجلة بعد.</div>'}
          </div>
          <div>
            <strong style="color:#b45309;font-size:0.86rem;">📌 موضوعات تحتاج إلى تحسين:</strong>
            ${analytics.improvements.length
              ? `<ul style="margin:4px 0 0;padding-right:18px;font-size:0.83rem;">${analytics.improvements.map(s => `<li>${esc(s)}</li>`).join('')}</ul>`
              : '<div style="font-size:0.82rem;color:#047857;margin-top:4px;">أداء ممتاز! لا توجد نقاط ضعف حالية.</div>'}
          </div>
        </div>
      </div>

      <h4 style="margin:0 0 10px;">📝 جميع محاولات الاختبارات وإجابات الطالب (الصحيحة والخاطئة):</h4>
      ${attemptsHtml || '<div class="notice notice-info" style="margin-bottom:12px;">لم يُجرِ الطالب أي اختبار محطة بعد.</div>'}

      ${finalAttempts.length ? `
        <div style="border:2px solid var(--brand-purple);border-radius:10px;padding:12px;margin-top:12px;">
          <h4 style="margin:0 0 8px;">🎓 محاولات الاختبار النهائي الشامل (${finalAttempts.length})</h4>
          ${finalAttempts.map((att, idx) => `
            <div style="background:#f8fafc;padding:10px;border-radius:8px;margin-bottom:8px;">
              <div style="display:flex;justify-content:space-between;font-size:0.86rem;margin-bottom:6px;">
                <strong>محاولة نهائية #${idx + 1} (${esc(att.date || '—')})</strong>
                <span class="badge ${att.passed ? 'badge-success' : 'badge-danger'}">${att.score}% (${att.passed ? 'ناجح' : 'لم يجتز'})</span>
              </div>
              ${Array.isArray(att.answers) && att.answers.length ? att.answers.map((a, i) => `
                <div style="font-size:0.82rem;padding:4px 0;border-top:1px dashed #e2e8f0;">
                  ${a.isCorrect ? '✅' : '❌'} <strong>س${i + 1}:</strong> ${esc(a.prompt || '')}<br>
                  <span style="color:#475569;">إجابة الطالب: ${esc(a.studentText)}</span>
                  ${!a.isCorrect && a.correctText ? `<span style="color:#047857;"> | الصحيح: ${esc(a.correctText)}</span>` : ''}
                </div>
              `).join('') : ''}
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  }

  function openStudentProfileModal(stu, onRefresh) {
    const esc = window.DSA.UI.escHtml;
    const prog = window.DSA.Store.ensureStudentProgress(stu);
    const disabled = stu.status === 'disabled';

    const modal = window.DSA.UI.showModal({
      title: `👤 ملف الطالب المستقل: ${esc(stu.name)}`,
      size: 'modal-lg',
      bodyHtml: `
        <div class="card" style="background:#f8fafc;margin-bottom:16px;padding:14px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <div style="font-size:1.1rem;font-weight:800;">${esc(stu.name)}</div>
              <div style="font-size:0.86rem;color:var(--text-secondary);">
                البريد: <span dir="ltr">${esc(stu.email)}</span> • تاريخ التسجيل: <span dir="ltr">${esc(stu.createdAt || '—')}</span>
              </div>
              <div style="font-size:0.82rem;color:var(--text-muted);margin-top:4px;">
                الشارات: ${(prog.earnedBadges || []).length} • التحديات المنجزة: ${(prog.completedChallenges || []).length} • الشهادة: ${prog.certificate ? prog.certificate.id : 'غير صادرة'}
              </div>
            </div>
            <div style="display:flex;gap:8px;align-items:center;">
              <span class="badge ${disabled ? 'badge-danger' : 'badge-success'}">${disabled ? 'حساب معطل' : 'حساب نشط'}</span>
              <button type="button" class="btn btn-outline btn-sm" id="profile-open-perf-btn">📈 فتح في قسم الأداء</button>
            </div>
          </div>
        </div>
        ${renderStudentPerformanceDetailsHtml(stu)}
      `
    });

    document.getElementById('profile-open-perf-btn').onclick = () => {
      selectedPerfStudentId = stu.id;
      modal.close();
      currentAdminTab = 'performance';
      const mount = document.getElementById('page-content');
      if (mount) renderAdminDashboard(mount, 'performance');
      if (onRefresh) onRefresh();
    };
  }

  /* ========================================================================
     3. Student Performance & Analytics Tab
     ======================================================================== */
  function renderPerformanceTab(mount) {
    if (!ensureAdminAccess()) return;
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const students = state.users.filter(u => u.role === 'student');

    if (!students.length) {
      mount.innerHTML = `<div class="card">لا يوجد طلاب مسجلون لعرض تقارير الأداء بعد.</div>`;
      return;
    }

    if (!selectedPerfStudentId || !students.some(s => s.id === selectedPerfStudentId)) {
      selectedPerfStudentId = students[0].id;
    }

    const selectedStu = students.find(s => s.id === selectedPerfStudentId) || students[0];

    mount.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">📈 متابعة أداء الطلاب وتقارير القوة والتحسين</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted);">اختر طالبًا لمراجعة درجات الاختبارات، الإجابات الصحيحة والخاطئة، كل المحاولات، المحطات المكتملة، ونقاط القوة والتحسين.</p>
          </div>
          <select id="perf-student-select" class="form-control" style="max-width:340px;">
            ${students.map(s => `<option value="${s.id}" ${s.id === selectedStu.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.email)})</option>`).join('')}
          </select>
        </div>

        <div class="table-wrap" style="margin-bottom:16px;">
          <table class="data-table">
            <thead>
              <tr>
                <th>الطالب</th>
                <th>المحطات المكتملة</th>
                <th>عدد المحاولات</th>
                <th>متوسط الدرجات</th>
                <th>النقاط / النجوم</th>
                <th>عرض التقرير</th>
              </tr>
            </thead>
            <tbody>
              ${students.map(stu => {
                const p = Store.ensureStudentProgress(stu);
                const ov = Store.getStudentOverallProgress(stu);
                const an = computeStudentAnalytics(stu);
                return `
                  <tr style="${stu.id === selectedStu.id ? 'background:#f1ecfe;' : ''}">
                    <td><strong>${esc(stu.name)}</strong></td>
                    <td>${ov.passedStations} / ${ov.totalStations}</td>
                    <td>${an.totalAttempts}</td>
                    <td><strong>${an.avgScore !== null ? an.avgScore + '%' : '—'}</strong></td>
                    <td>💎 ${p.points} | ⭐ ${p.stars}</td>
                    <td>
                      <button type="button" class="btn btn-sm ${stu.id === selectedStu.id ? 'btn-primary' : 'btn-outline'}" data-select-perf="${stu.id}">
                        ${stu.id === selectedStu.id ? '✓ معروض الآن' : 'عرض التفاصيل'}
                      </button>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3 style="margin-top:0;">📊 التقرير التفصيلي للطالب: ${esc(selectedStu.name)}</h3>
        ${renderStudentPerformanceDetailsHtml(selectedStu)}
      </div>
    `;

    document.getElementById('perf-student-select').onchange = (e) => {
      selectedPerfStudentId = e.target.value;
      renderPerformanceTab(mount);
    };
    mount.querySelectorAll('[data-select-perf]').forEach(btn => {
      btn.onclick = () => {
        selectedPerfStudentId = btn.getAttribute('data-select-perf');
        renderPerformanceTab(mount);
      };
    });
  }

  /* ========================================================================
     4. Stations, Lessons, Images & Videos Management Tab
     ======================================================================== */
  function renderCurriculumTab(mount) {
    if (!ensureAdminAccess()) return;
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const stations = [...state.stations].sort((a, b) => (a.order || 0) - (b.order || 0));

    mount.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">🗺️ إدارة المحطات التعليمية (${stations.length})</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted);">تحكم في ترتيب المحطات، إتاحتها للطلاب، إضافتها وتعديلها، ومعاينة محتواها قبل النشر.</p>
          </div>
          <button type="button" class="btn btn-primary" id="admin-add-station-btn">➕ إضافة محطة جديدة</button>
        </div>
        <div class="table-wrap">
          <table class="data-table">
            <thead>
              <tr>
                <th>الترتيب</th>
                <th>المحطة</th>
                <th>الدروس</th>
                <th>الإتاحة للطلاب</th>
                <th>الفتح التلقائي</th>
                <th>إجراءات</th>
              </tr>
            </thead>
            <tbody>
              ${stations.map((st, idx) => `
                <tr>
                  <td>
                    <div style="display:flex;align-items:center;gap:4px;">
                      <strong>#${st.order}</strong>
                      <button type="button" class="btn btn-ghost btn-sm" data-move-st="${st.id}" data-dir="-1" ${idx === 0 ? 'disabled' : ''} title="تقديم">⬆️</button>
                      <button type="button" class="btn btn-ghost btn-sm" data-move-st="${st.id}" data-dir="1" ${idx === stations.length - 1 ? 'disabled' : ''} title="تأخير">⬇️</button>
                    </div>
                  </td>
                  <td>
                    <div style="display:flex;align-items:center;gap:8px;">
                      <img src="${esc(st.icon)}" alt="" style="width:24px;height:24px;">
                      <div>
                        <strong>${esc(st.title)}</strong>
                        <div style="font-size:0.78rem;color:var(--text-muted);">${esc(st.subtitle)}</div>
                      </div>
                    </div>
                  </td>
                  <td>${Store.getStationLessons(st.id).length}</td>
                  <td>
                    <button type="button" class="btn btn-sm ${st.availableForStudents !== false ? 'btn-success' : 'btn-outline'}" data-toggle-avail="${st.id}">
                      ${st.availableForStudents !== false ? '✓ متاحة للطلاب' : '👁️‍🗨️ مخفية (مسودة)'}
                    </button>
                  </td>
                  <td><span class="badge ${st.unlockedByDefault ? 'badge-success' : 'badge-neutral'}">${st.unlockedByDefault ? 'مفتوحة دائمًا' : 'متدرجة بالاجتياز'}</span></td>
                  <td>
                    <div style="display:flex;gap:6px;flex-wrap:wrap;">
                      <button type="button" class="btn btn-turquoise btn-sm" data-preview-station="${st.id}">👁️ معاينة</button>
                      <button type="button" class="btn btn-outline btn-sm" data-edit-station="${st.id}">✏️ تعديل</button>
                      <button type="button" class="btn btn-danger btn-sm" data-del-station="${st.id}">🗑️</button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
          <div>
            <h3 style="margin:0;">📚 إدارة الدروس والصور والفيديوهات (${state.lessons.length})</h3>
            <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted);">أضف دروسًا جديدة أو عدّل أي درس مع الحفاظ على كافة المحتويات والوسائط.</p>
          </div>
          <button type="button" class="btn btn-primary" id="admin-add-lesson-btn">➕ إضافة درس جديد</button>
        </div>

        <div class="form-row" style="margin-bottom:14px;">
          <div class="form-group" style="margin-bottom:0;">
            <select id="admin-lesson-filter" class="form-control">
              <option value="all">جميع المحطات (${state.lessons.length} درسًا)</option>
              ${stations.map(st => `<option value="${st.id}">${esc(st.shortTitle)}</option>`).join('')}
            </select>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <input type="text" id="admin-lesson-search" class="form-control" placeholder="🔍 ابحث في عناوين الدروس...">
          </div>
        </div>

        <div id="admin-lessons-table-wrap"></div>
      </div>
    `;

    document.getElementById('admin-add-station-btn').onclick = () => openStationFormModal(null, () => renderCurriculumTab(mount));

    mount.querySelectorAll('[data-move-st]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.getAttribute('data-move-st');
        const dir = Number(btn.getAttribute('data-dir'));
        const idx = stations.findIndex(s => s.id === id);
        const swapIdx = idx + dir;
        if (idx < 0 || swapIdx < 0 || swapIdx >= stations.length) return;
        const a = stations[idx];
        const b = stations[swapIdx];
        const tmp = a.order;
        a.order = b.order;
        b.order = tmp;
        Store.save();
        renderCurriculumTab(mount);
      };
    });

    mount.querySelectorAll('[data-toggle-avail]').forEach(btn => {
      btn.onclick = () => {
        const st = state.stations.find(s => s.id === btn.getAttribute('data-toggle-avail'));
        if (!st) return;
        st.availableForStudents = st.availableForStudents === false;
        Store.save();
        window.DSA.UI.toast(
          st.availableForStudents ? `تمت إتاحة محطة "${st.shortTitle}" للطلاب.` : `تم تحويل محطة "${st.shortTitle}" إلى مسودة للمعاينة فقط.`,
          'info'
        );
        renderCurriculumTab(mount);
      };
    });

    mount.querySelectorAll('[data-preview-station]').forEach(btn => {
      btn.onclick = () => openStationPreviewModal(btn.getAttribute('data-preview-station'));
    });

    mount.querySelectorAll('[data-edit-station]').forEach(btn => {
      btn.onclick = () => {
        const st = state.stations.find(s => s.id === btn.getAttribute('data-edit-station'));
        if (st) openStationFormModal(st, () => renderCurriculumTab(mount));
      };
    });

    mount.querySelectorAll('[data-del-station]').forEach(btn => {
      btn.onclick = () => {
        const stId = btn.getAttribute('data-del-station');
        const st = state.stations.find(s => s.id === stId);
        if (!st) return;
        const lessonsCount = Store.getStationLessons(stId).length;
        confirmActionModal({
          title: 'تأكيد حذف المحطة التعليمية',
          message: `هل تريد حذف محطة <strong>${esc(st.shortTitle)}</strong>؟<br>${lessonsCount ? `تنبيه: تحتوي هذه المحطة على ${lessonsCount} دروس مرتبطة بها.` : 'لا تحتوي المحطة على دروس.'}`,
          confirmLabel: '🗑️ نعم، حذف المحطة',
          onConfirm: (modal) => {
            state.stations = state.stations.filter(s => s.id !== stId);
            state.lessons = state.lessons.filter(l => l.stationId !== stId);
            if (state.quizzes && state.quizzes[stId]) {
              delete state.quizzes[stId];
            }
            Store.save();
            modal.close();
            window.DSA.UI.toast('تم حذف المحطة بنجاح.', 'success');
            renderCurriculumTab(mount);
          }
        });
      };
    });

    const drawLessonsTable = () => {
      const filter = document.getElementById('admin-lesson-filter').value;
      const q = (document.getElementById('admin-lesson-search').value || '').trim().toLowerCase();
      const baseList = filter === 'all' ? state.lessons : Store.getStationLessons(filter);
      const list = baseList.filter(l => !q || (l.title || '').toLowerCase().includes(q));

      document.getElementById('admin-lessons-table-wrap').innerHTML = `
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>المحطة</th><th>عنوان الدرس</th><th>الوسائط</th><th>إجراءات</th></tr></thead>
            <tbody>
              ${list.map(l => {
                const st = state.stations.find(s => s.id === l.stationId);
                return `
                  <tr>
                    <td><span class="badge badge-neutral">${st ? esc(st.shortTitle) : esc(l.stationId)}</span></td>
                    <td><strong>${esc(l.title)}</strong><div style="font-size:0.78rem;color:var(--text-muted);">⏱️ ${esc(l.duration || '')} • ${(l.ribbonTools || []).length} أدوات • ${(l.sections || []).length} أقسام</div></td>
                    <td>
                      ${l.video && l.video.watchUrl ? `<a href="${esc(l.video.watchUrl)}" target="_blank">🎬 فيديو</a>` : '—'}
                      ${l.illustration ? ' • 🖼️ صورة' : ''}
                    </td>
                    <td>
                      <div style="display:flex;gap:6px;flex-wrap:wrap;">
                        <button type="button" class="btn btn-turquoise btn-sm" data-preview-lesson="${l.id}">👁️ معاينة</button>
                        <button type="button" class="btn btn-outline btn-sm" data-edit-lesson="${l.id}">✏️ تعديل</button>
                        <button type="button" class="btn btn-danger btn-sm" data-del-lesson="${l.id}">🗑️</button>
                      </div>
                    </td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        </div>
      `;

      mount.querySelectorAll('[data-preview-lesson]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-preview-lesson');
          window.DSA.App.navigate('lesson', { lessonId: id });
        };
      });

      mount.querySelectorAll('[data-edit-lesson]').forEach(btn => {
        btn.onclick = () => {
          const lesson = state.lessons.find(l => l.id === btn.getAttribute('data-edit-lesson'));
          if (lesson) openLessonFormModal(lesson, () => renderCurriculumTab(mount));
        };
      });

      mount.querySelectorAll('[data-del-lesson]').forEach(btn => {
        btn.onclick = () => {
          const id = btn.getAttribute('data-del-lesson');
          const lesson = state.lessons.find(l => l.id === id);
          confirmActionModal({
            title: 'تأكيد حذف الدرس',
            message: `هل تريد حذف الدرس <strong>${esc(lesson ? lesson.title : '')}</strong> نهائيًا؟`,
            confirmLabel: '🗑️ حذف الدرس',
            onConfirm: (modal) => {
              state.lessons = state.lessons.filter(l => l.id !== id);
              Store.save();
              modal.close();
              window.DSA.UI.toast('تم حذف الدرس.', 'success');
              drawLessonsTable();
            }
          });
        };
      });
    };

    document.getElementById('admin-lesson-filter').onchange = drawLessonsTable;
    document.getElementById('admin-lesson-search').oninput = drawLessonsTable;
    document.getElementById('admin-add-lesson-btn').onclick = () => openLessonFormModal(null, () => renderCurriculumTab(mount));
    drawLessonsTable();
  }

  function openStationPreviewModal(stationId) {
    const Store = window.DSA.Store;
    const state = Store.getState();
    const esc = window.DSA.UI.escHtml;
    const st = state.stations.find(s => s.id === stationId);
    if (!st) return;
    const lessons = Store.getStationLessons(stationId);
    const quiz = state.quizzes[stationId];

    const modal = window.DSA.UI.showModal({
      title: `👁️ معاينة المحطة قبل الإتاحة: ${esc(st.shortTitle)}`,
      size: 'modal-lg',
      bodyHtml: `
        <div class="lesson-header-banner" style="background:linear-gradient(135deg,${esc(st.color)},#0b1530);margin-bottom:16px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div style="display:flex;align-items:center;gap:12px;">
              <img src="${esc(st.icon)}" alt="" style="width:52px;height:52px;background:rgba(255,255,255,0.16);padding:6px;border-radius:12px;">
              <div>
                <h2 style="margin:0 0 4px;">${esc(st.title)}</h2>
                <p style="margin:0;color:#e2e8f0;font-size:0.9rem;">${esc(st.subtitle)}</p>
              </div>
            </div>
            <span class="badge ${st.availableForStudents !== false ? 'badge-success' : 'badge-warning'}">
              ${st.availableForStudents !== false ? 'متاحة للطلاب' : 'مسودة (غير ظاهرة للطلاب)'}
            </span>
          </div>
        </div>
        <div class="card" style="margin-bottom:14px;background:#f8fafc;">
          <strong>🎯 المشروع العملي:</strong> ${esc(st.projectTitle)}<br>
          <span style="font-size:0.86rem;color:var(--text-secondary);">${esc(st.projectDesc || '')}</span>
        </div>
        <h4>📚 الدروس المضمنة (${lessons.length}):</h4>
        ${lessons.length ? lessons.map((l, idx) => `
          <div style="display:flex;justify-content:space-between;align-items:center;padding:10px 12px;border:1px solid var(--border-color);border-radius:10px;margin-bottom:8px;">
            <div>
              <strong>${idx + 1}. ${esc(l.title)}</strong>
              <div style="font-size:0.8rem;color:var(--text-muted);">⏱️ ${esc(l.duration || '')} • ${l.video ? '🎬 يحتوي فيديو' : 'بدون فيديو'} • ${l.illustration ? '🖼️ صورة توضيحية' : ''}</div>
            </div>
            <button type="button" class="btn btn-outline btn-sm" data-modal-open-lesson="${l.id}">عرض الدرس</button>
          </div>
        `).join('') : '<div class="notice notice-info">لا توجد دروس في هذه المحطة بعد.</div>'}
        <div style="margin-top:12px;font-size:0.88rem;color:var(--text-secondary);">
          📝 اختبار المحطة: <strong>${quiz ? `${quiz.questions.length} سؤال (النجاح من ${quiz.passingScore}%)` : 'غير مُعد بعد'}</strong>
        </div>
      `,
      footerHtml: `
        <button type="button" class="btn btn-turquoise" id="preview-st-full-btn">🎓 معاينة في واجهة المحطة الكاملة</button>
      `
    });

    modal && document.querySelectorAll('[data-modal-open-lesson]').forEach(b => {
      b.onclick = () => {
        const lid = b.getAttribute('data-modal-open-lesson');
        modal.close();
        window.DSA.App.navigate('lesson', { lessonId: lid });
      };
    });
    const fullBtn = document.getElementById('preview-st-full-btn');
    if (fullBtn) {
      fullBtn.onclick = () => {
        modal.close();
        window.DSA.App.navigate('station', { stationId });
      };
    }
  }

  function openStationFormModal(station, onDone) {
    const isEdit = Boolean(station);
    const state = window.DSA.Store.getState();
    const esc = window.DSA.UI.escHtml;
    const nextOrder = state.stations.length + 1;

    const modal = window.DSA.UI.showModal({
      title: isEdit ? `✏️ تعديل المحطة: ${esc(station.shortTitle)}` : '➕ إضافة محطة تعليمية جديدة',
      bodyHtml: `
        <form id="edit-st-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">الاسم المختصر (مثال: Google Docs)</label>
              <input type="text" id="st-f-short" class="form-control" value="${isEdit ? esc(station.shortTitle) : ''}" required>
            </div>
            <div class="form-group">
              <label class="form-label">الترتيب</label>
              <input type="number" id="st-f-order" class="form-control" min="1" value="${isEdit ? Number(station.order || 1) : nextOrder}" required>
            </div>
          </div>
          <div class="form-group"><label class="form-label">عنوان المحطة الكامل</label><input type="text" id="st-f-title" class="form-control" value="${isEdit ? esc(station.title) : ''}" required></div>
          <div class="form-group"><label class="form-label">الوصف</label><textarea id="st-f-sub" class="form-control">${isEdit ? esc(station.subtitle) : ''}</textarea></div>
          <div class="form-row">
            <div class="form-group"><label class="form-label">اللون</label><input type="color" id="st-f-color" class="form-control" value="${isEdit ? esc(station.color) : '#6c3ce9'}"></div>
            <div class="form-group"><label class="form-label">أيقونة المحطة (مسار أو رابط)</label><input type="text" id="st-f-icon" class="form-control" dir="ltr" value="${isEdit ? esc(station.icon) : 'assets/images/logo.svg'}"></div>
          </div>
          <div class="form-group"><label class="form-label">اسم المشروع العملي</label><input type="text" id="st-f-proj" class="form-control" value="${isEdit ? esc(station.projectTitle) : 'مشروع تطبيقي عملي'}"></div>
          <div class="form-group"><label class="form-label">وصف المشروع العملي</label><input type="text" id="st-f-proj-desc" class="form-control" value="${isEdit ? esc(station.projectDesc || '') : ''}"></div>
          <div class="form-group">
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;margin-bottom:6px;">
              <input type="checkbox" id="st-f-avail" ${!isEdit || station.availableForStudents !== false ? 'checked' : ''}>
              <span>إتاحة المحطة للطلاب (أزل التحديد لجعلها مسودة للمعاينة فقط)</span>
            </label>
            <label style="display:flex;align-items:center;gap:8px;cursor:pointer;">
              <input type="checkbox" id="st-f-open" ${isEdit && station.unlockedByDefault ? 'checked' : ''}>
              <span>فتح المحطة للجميع افتراضيًا بدون انتظار اجتياز السابقة</span>
            </label>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">💾 حفظ بيانات المحطة</button>
        </form>
      `
    });

    document.getElementById('edit-st-form').onsubmit = (e) => {
      e.preventDefault();
      const shortTitle = document.getElementById('st-f-short').value.trim();
      const title = document.getElementById('st-f-title').value.trim();
      const subtitle = document.getElementById('st-f-sub').value.trim();
      const order = Math.max(1, Number(document.getElementById('st-f-order').value) || 1);
      const color = document.getElementById('st-f-color').value;
      const icon = document.getElementById('st-f-icon').value.trim() || 'assets/images/logo.svg';
      const projectTitle = document.getElementById('st-f-proj').value.trim();
      const projectDesc = document.getElementById('st-f-proj-desc').value.trim();
      const availableForStudents = document.getElementById('st-f-avail').checked;
      const unlockedByDefault = document.getElementById('st-f-open').checked;

      if (isEdit) {
        station.shortTitle = shortTitle;
        station.title = title;
        station.subtitle = subtitle;
        station.order = order;
        station.color = color;
        station.icon = icon;
        station.projectTitle = projectTitle;
        station.projectDesc = projectDesc;
        station.availableForStudents = availableForStudents;
        station.unlockedByDefault = unlockedByDefault;
      } else {
        const newId = 'st-' + Date.now();
        state.stations.push({
          id: newId,
          order,
          title,
          shortTitle,
          subtitle,
          color,
          softColor: '#f1ecfe',
          icon,
          projectTitle,
          projectDesc,
          unlockedByDefault,
          availableForStudents
        });
        state.quizzes = state.quizzes || {};
        state.quizzes[newId] = {
          id: 'quiz-' + newId,
          stationId: newId,
          title: `اختبار ${shortTitle}`,
          passingScore: 70,
          maxAttempts: 5,
          questions: [
            {
              id: 'q-' + Date.now(),
              type: 'tf',
              typeLabel: 'صح وخطأ',
              prompt: `سؤال تجريبي لمحطة ${shortTitle} — يمكنك تعديله من تبويب الاختبارات.`,
              options: ['صح', 'خطأ'],
              correct: 0,
              explanation: 'يمكنك تعديل هذا السؤال أو إضافة أسئلة جديدة من إدارة الاختبارات.'
            }
          ]
        };
      }

      window.DSA.Store.save();
      modal.close();
      window.DSA.UI.toast(isEdit ? 'تم تحديث المحطة بنجاح!' : 'تمت إضافة المحطة الجديدة مع اختبارها الافتراضي!', 'success');
      onDone();
    };
  }

  function openLessonFormModal(lesson, onDone) {
    const isEdit = Boolean(lesson);
    const state = window.DSA.Store.getState();
    const esc = window.DSA.UI.escHtml;
    const defaultImg = isEdit ? (lesson.illustration || 'assets/images/word-ribbon.svg') : 'assets/images/word-ribbon.svg';

    const existingBody = isEdit && Array.isArray(lesson.sections) && lesson.sections.length
      ? lesson.sections.map(s => `${s.heading}::\n${s.body}`).join('\n\n---\n\n')
      : '';

    const modal = window.DSA.UI.showModal({
      title: isEdit ? `✏️ تعديل الدرس: ${esc(lesson.title)}` : '➕ إضافة درس جديد',
      size: 'modal-lg',
      bodyHtml: `
        <form id="admin-lesson-form">
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">المحطة التعليمية</label>
              <select id="lf-station" class="form-control">
                ${state.stations.map(st => `<option value="${st.id}" ${isEdit && lesson.stationId === st.id ? 'selected' : ''}>${esc(st.shortTitle)}</option>`).join('')}
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">المدة التقديرية</label>
              <input type="text" id="lf-duration" class="form-control" value="${isEdit ? esc(lesson.duration || '20 دقيقة') : '20 دقيقة'}">
            </div>
          </div>
          <div class="form-group">
            <label class="form-label">عنوان الدرس</label>
            <input type="text" id="lf-title" class="form-control" value="${isEdit ? esc(lesson.title) : ''}" required>
          </div>
          <div class="form-group">
            <label class="form-label">أهداف الدرس (كل هدف في سطر)</label>
            <textarea id="lf-objectives" class="form-control">${isEdit ? esc((lesson.objectives || []).join('\n')) : ''}</textarea>
          </div>
          <div class="form-group">
            <label class="form-label">الشرح التفصيلي للدرس (يمكن فصل الأقسام بـ --- واستخدام عنوان:: للمقطع)</label>
            <textarea id="lf-body" class="form-control" style="min-height:140px;" required>${esc(existingBody)}</textarea>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">اختيار سريع لصورة توضيحية</label>
              <select id="lf-img-preset" class="form-control">
                <option value="">-- اختر من رسومات الأكاديمية أو اكتب مسارًا --</option>
                <option value="assets/images/word-ribbon.svg">واجهة Word</option>
                <option value="assets/images/ppt-slide.svg">واجهة PowerPoint</option>
                <option value="assets/images/excel-grid.svg">واجهة Excel</option>
                <option value="assets/images/access-db.svg">واجهة Access</option>
                <option value="assets/images/windows-desktop.svg">واجهة Windows</option>
              </select>
            </div>
            <div class="form-group">
              <label class="form-label">مسار أو رابط الصورة التوضيحية</label>
              <input type="text" id="lf-img" class="form-control" dir="ltr" value="${esc(defaultImg)}">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">رابط الفيديو على YouTube (watch?v=...)</label>
              <input type="url" id="lf-video-url" class="form-control" dir="ltr" value="${isEdit && lesson.video ? esc(lesson.video.watchUrl || '') : ''}" placeholder="https://www.youtube.com/watch?v=...">
            </div>
            <div class="form-group">
              <label class="form-label">عنوان الفيديو</label>
              <input type="text" id="lf-video-title" class="form-control" value="${isEdit && lesson.video ? esc(lesson.video.title || '') : 'فيديو شرح تطبيقي'}">
            </div>
          </div>
          <div class="form-row">
            <div class="form-group">
              <label class="form-label">خطوات التطبيق العملي (كل خطوة في سطر)</label>
              <textarea id="lf-steps" class="form-control">${isEdit ? esc((lesson.practicalSteps || []).join('\n')) : ''}</textarea>
            </div>
            <div class="form-group">
              <label class="form-label">ملخص الدرس (كل نقطة في سطر)</label>
              <textarea id="lf-summary" class="form-control">${isEdit ? esc((lesson.summary || []).join('\n')) : ''}</textarea>
            </div>
          </div>
          <button type="submit" class="btn btn-primary" style="width:100%;">💾 حفظ الدرس في الأكاديمية</button>
        </form>
      `
    });

    document.getElementById('lf-img-preset').onchange = (e) => {
      if (e.target.value) document.getElementById('lf-img').value = e.target.value;
    };

    document.getElementById('admin-lesson-form').onsubmit = (e) => {
      e.preventDefault();
      const stationId = document.getElementById('lf-station').value;
      const duration = document.getElementById('lf-duration').value.trim();
      const title = document.getElementById('lf-title').value.trim();
      const objectives = document.getElementById('lf-objectives').value.split('\n').map(x => x.trim()).filter(Boolean);
      const bodyRaw = document.getElementById('lf-body').value.trim();
      const illustration = document.getElementById('lf-img').value.trim();
      const watchUrl = document.getElementById('lf-video-url').value.trim();
      const videoTitle = document.getElementById('lf-video-title').value.trim();
      const practicalSteps = document.getElementById('lf-steps').value.split('\n').map(x => x.trim()).filter(Boolean);
      const summary = document.getElementById('lf-summary').value.split('\n').map(x => x.trim()).filter(Boolean);

      let embedUrl = '';
      const ytMatch = watchUrl.match(/(?:v=|youtu\.be\/)([A-Za-z0-9_-]{6,})/);
      if (ytMatch) embedUrl = `https://www.youtube.com/embed/${ytMatch[1]}`;

      const rawChunks = bodyRaw.split(/\n\s*---\s*\n/).map(c => c.trim()).filter(Boolean);
      const sections = rawChunks.map(chunk => {
        const sepIdx = chunk.indexOf('::\n');
        if (sepIdx > 0) {
          return { heading: chunk.slice(0, sepIdx).trim(), body: chunk.slice(sepIdx + 3).trim() };
        }
        return { heading: 'الشرح التفصيلي والمفاهيم الأساسية', body: chunk };
      });

      if (isEdit) {
        lesson.stationId = stationId;
        lesson.duration = duration;
        lesson.title = title;
        lesson.objectives = objectives.length ? objectives : lesson.objectives;
        lesson.illustration = illustration;
        lesson.sections = sections.length ? sections : lesson.sections;
        lesson.practicalSteps = practicalSteps.length ? practicalSteps : lesson.practicalSteps;
        lesson.summary = summary.length ? summary : lesson.summary;
        lesson.video = watchUrl ? { title: videoTitle, watchUrl, embedUrl, channel: (lesson.video && lesson.video.channel) || 'YouTube' } : null;
      } else {
        const order = window.DSA.Store.getStationLessons(stationId).length + 1;
        state.lessons.push({
          id: `${stationId}-custom-${Date.now()}`,
          stationId,
          order,
          title,
          duration,
          objectives: objectives.length ? objectives : ['فهم المفاهيم العملية للدرس'],
          illustration,
          illustrationCaption: title,
          sections: sections.length ? sections : [{ heading: 'الشرح التفصيلي والمفاهيم الأساسية', body: bodyRaw }],
          ribbonTools: [{ glyph: '🛠️', en: 'Key Tool', ar: 'الأداة الأساسية', desc: 'أداة تطبيقية مضافة من لوحة الأدمن.', how: 'اتبع خطوات الشرح الموضحة أعلاه.' }],
          practicalSteps: practicalSteps.length ? practicalSteps : ['راجع الشرح وشاهد الفيديو ثم طبّق في المعمل الرقمي.'],
          video: watchUrl ? { title: videoTitle, watchUrl, embedUrl, channel: 'YouTube' } : null,
          summary: summary.length ? summary : ['ملخص الدرس المحدث.'],
          miniQuiz: []
        });
      }

      window.DSA.Store.save();
      modal.close();
      window.DSA.UI.toast('تم حفظ الدرس بنجاح!', 'success');
      onDone();
    };
  }

  /* ========================================================================
     5. Quizzes, Passing Scores, Max Attempts & Question Builder
     ======================================================================== */
  function renderQuizzesTab(mount) {
    if (!ensureAdminAccess()) return;
    const state = window.DSA.Store.getState();
    const esc = window.DSA.UI.escHtml;
    const quizKeys = Object.keys(state.quizzes);
    let selectedKey = quizKeys[0];

    function draw() {
      const quiz = state.quizzes[selectedKey];
      if (!quiz) {
        mount.innerHTML = `<div class="card">لا توجد اختبارات مضافة بعد.</div>`;
        return;
      }
      mount.innerHTML = `
        <div class="card" style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:14px;">
            <h3 style="margin:0;">📝 إدارة الاختبارات ودرجات النجاح والمحاولات</h3>
            <select id="admin-quiz-select" class="form-control" style="max-width:340px;">
              ${quizKeys.map(k => `<option value="${k}" ${k === selectedKey ? 'selected' : ''}>${esc(state.quizzes[k].title)}</option>`).join('')}
            </select>
          </div>

          <div class="form-row" style="align-items:end;margin-bottom:16px;">
            <div class="form-group">
              <label class="form-label">درجة النجاح المطلوبة (%)</label>
              <input type="number" id="qz-pass-score" class="form-control" min="30" max="100" value="${quiz.passingScore}">
            </div>
            <div class="form-group">
              <label class="form-label">الحد الأقصى للمحاولات</label>
              <input type="number" id="qz-max-att" class="form-control" min="1" max="50" value="${quiz.maxAttempts}">
            </div>
            <div class="form-group">
              <button type="button" class="btn btn-primary" id="save-qz-settings">💾 حفظ إعدادات الاختبار</button>
            </div>
          </div>

          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h4 style="margin:0;">الأسئلة الحالية (${quiz.questions.length} سؤال)</h4>
            <button type="button" class="btn btn-turquoise btn-sm" id="add-question-btn">➕ إضافة سؤال جديد</button>
          </div>

          <div style="display:grid;gap:10px;">
            ${quiz.questions.map((q, idx) => `
              <div style="border:1px solid var(--border-color);border-radius:10px;padding:12px;display:flex;justify-content:space-between;align-items:center;gap:10px;">
                <div>
                  <span class="badge badge-purple">س${idx + 1} • ${esc(q.typeLabel || q.type)}</span>
                  <div style="font-weight:700;margin-top:4px;">${esc(q.prompt)}</div>
                </div>
                <div style="display:flex;gap:6px;flex-shrink:0;">
                  <button type="button" class="btn btn-outline btn-sm" data-edit-q="${q.id}">✏️</button>
                  <button type="button" class="btn btn-danger btn-sm" data-del-q="${q.id}">🗑️</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      document.getElementById('admin-quiz-select').onchange = e => { selectedKey = e.target.value; draw(); };
      document.getElementById('save-qz-settings').onclick = () => {
        quiz.passingScore = Math.min(100, Math.max(10, Number(document.getElementById('qz-pass-score').value) || 70));
        quiz.maxAttempts = Math.max(1, Number(document.getElementById('qz-max-att').value) || 5);
        window.DSA.Store.save();
        window.DSA.UI.toast('تم تحديث درجة النجاح وعدد المحاولات!', 'success');
      };

      document.getElementById('add-question-btn').onclick = () => openQuestionModal(quiz, null, draw);
      mount.querySelectorAll('[data-edit-q]').forEach(btn => {
        btn.onclick = () => {
          const q = quiz.questions.find(item => item.id === btn.getAttribute('data-edit-q'));
          openQuestionModal(quiz, q, draw);
        };
      });
      mount.querySelectorAll('[data-del-q]').forEach(btn => {
        btn.onclick = () => {
          const qId = btn.getAttribute('data-del-q');
          confirmActionModal({
            title: 'حذف السؤال',
            message: 'هل تريد حذف هذا السؤال من الاختبار نهائيًا؟',
            confirmLabel: '🗑️ حذف السؤال',
            onConfirm: (modal) => {
              quiz.questions = quiz.questions.filter(item => item.id !== qId);
              window.DSA.Store.save();
              modal.close();
              draw();
            }
          });
        };
      });
    }
    draw();
  }

  function openQuestionModal(quiz, question, onDone) {
    const isEdit = Boolean(question);
    const esc = window.DSA.UI.escHtml;
    const isMatching = isEdit && question.type === 'matching';
    const modal = window.DSA.UI.showModal({
      title: isEdit ? '✏️ تعديل السؤال' : '➕ إضافة سؤال جديد للاختبار',
      bodyHtml: isMatching ? `
        <form id="q-form">
          <div class="form-group"><label class="form-label">نص السؤال</label><input type="text" id="qf-prompt" class="form-control" value="${esc(question.prompt)}" required></div>
          <div class="form-group"><label class="form-label">شرح الإجابة الصحيحة</label><input type="text" id="qf-exp" class="form-control" value="${esc(question.explanation || '')}"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">💾 حفظ</button>
        </form>
      ` : `
        <form id="q-form">
          <div class="form-group">
            <label class="form-label">نوع السؤال</label>
            <select id="qf-type" class="form-control">
              <option value="mcq" ${!isEdit || question.type === 'mcq' ? 'selected' : ''}>اختيار من متعدد</option>
              <option value="tf" ${isEdit && question.type === 'tf' ? 'selected' : ''}>صح وخطأ</option>
              <option value="practical" ${isEdit && question.type === 'practical' ? 'selected' : ''}>سؤال تطبيقي</option>
              <option value="tool" ${isEdit && question.type === 'tool' ? 'selected' : ''}>اختيار الأداة المناسبة</option>
              <option value="visual" ${isEdit && question.type === 'visual' ? 'selected' : ''}>سؤال مصور</option>
            </select>
          </div>
          <div class="form-group"><label class="form-label">نص السؤال</label><textarea id="qf-prompt" class="form-control" required>${isEdit ? esc(question.prompt) : ''}</textarea></div>
          <div class="form-group"><label class="form-label">رابط/مسار صورة للسؤال (اختياري)</label><input type="text" id="qf-img" class="form-control" dir="ltr" value="${isEdit ? esc(question.image || '') : ''}"></div>
          <div class="form-group"><label class="form-label">الخيارات (كل خيار في سطر)</label><textarea id="qf-opts" class="form-control" required>${isEdit ? esc((question.options || []).join('\n')) : 'الخيار الأول\nالخيار الثاني\nالخيار الثالث\nالخيار الرابع'}</textarea></div>
          <div class="form-group"><label class="form-label">رقم الخيار الصحيح (يبدأ من 1)</label><input type="number" id="qf-correct" class="form-control" min="1" max="6" value="${isEdit ? Number(question.correct) + 1 : 1}" required></div>
          <div class="form-group"><label class="form-label">شرح الإجابة عند المراجعة</label><input type="text" id="qf-exp" class="form-control" value="${isEdit ? esc(question.explanation || '') : ''}"></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">💾 حفظ السؤال</button>
        </form>
      `
    });

    document.getElementById('q-form').onsubmit = (e) => {
      e.preventDefault();
      if (isMatching) {
        question.prompt = document.getElementById('qf-prompt').value.trim();
        question.explanation = document.getElementById('qf-exp').value.trim();
      } else {
        const typeMap = { mcq: 'اختيار من متعدد', tf: 'صح وخطأ', practical: 'سؤال تطبيقي', tool: 'اختيار الأداة المناسبة', visual: 'سؤال مصور' };
        const type = document.getElementById('qf-type').value;
        const opts = document.getElementById('qf-opts').value.split('\n').map(x => x.trim()).filter(Boolean);
        const correct = Math.max(0, Math.min(opts.length - 1, (Number(document.getElementById('qf-correct').value) || 1) - 1));
        const obj = {
          id: isEdit ? question.id : 'cq-' + Date.now(),
          type,
          typeLabel: typeMap[type],
          prompt: document.getElementById('qf-prompt').value.trim(),
          image: document.getElementById('qf-img').value.trim() || undefined,
          options: opts,
          correct,
          explanation: document.getElementById('qf-exp').value.trim()
        };
        if (isEdit) Object.assign(question, obj);
        else quiz.questions.push(obj);
      }
      window.DSA.Store.save();
      modal.close();
      window.DSA.UI.toast('تم حفظ السؤال بنجاح!', 'success');
      onDone();
    };
  }

  /* ========================================================================
     6. Gamification, Points, Stars, Badges & Challenges Management
     ======================================================================== */
  function renderGamificationTab(mount) {
    if (!ensureAdminAccess()) return;
    const state = window.DSA.Store.getState();
    const esc = window.DSA.UI.escHtml;
    const students = state.users.filter(u => u.role === 'student');

    mount.innerHTML = `
      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin-top:0;">⭐ التحكم في قيم النقاط والنجوم التلقائية</h3>
        <div class="form-row">
          <div class="form-group"><label class="form-label">نقاط كل درس مكتمل</label><input type="number" id="gm-pts-lesson" class="form-control" value="${state.settings.pointsPerLesson}"></div>
          <div class="form-group"><label class="form-label">نجوم كل درس مكتمل</label><input type="number" id="gm-str-lesson" class="form-control" value="${state.settings.starsPerLesson}"></div>
          <div class="form-group"><label class="form-label">نقاط اجتياز اختبار محطة</label><input type="number" id="gm-pts-quiz" class="form-control" value="${state.settings.pointsPerQuizPass}"></div>
          <div class="form-group"><label class="form-label">نجوم اجتياز اختبار محطة</label><input type="number" id="gm-str-quiz" class="form-control" value="${state.settings.starsPerQuizPass}"></div>
        </div>
        <button type="button" class="btn btn-primary" id="save-gm-rates">💾 حفظ قواعد النقاط والنجوم</button>
      </div>

      <div class="card" style="margin-bottom:18px;">
        <h3 style="margin-top:0;">🎁 منح أو تعديل نقاط ونجوم طالب يدويًا</h3>
        <div class="form-row" style="align-items:end;">
          <div class="form-group">
            <label class="form-label">اختر الطالب</label>
            <select id="gm-stu-select" class="form-control">
              ${students.map(s => `<option value="${s.id}">${esc(s.name)} (💎 ${s.progress?.points || 0} | ⭐ ${s.progress?.stars || 0})</option>`).join('')}
            </select>
          </div>
          <div class="form-group"><label class="form-label">تعديل النقاط (+/-)</label><input type="number" id="gm-delta-pts" class="form-control" value="50"></div>
          <div class="form-group"><label class="form-label">تعديل النجوم (+/-)</label><input type="number" id="gm-delta-str" class="form-control" value="2"></div>
          <div class="form-group"><button type="button" class="btn btn-turquoise" id="gm-apply-delta">✨ تطبيق التعديل</button></div>
        </div>
      </div>

      <div class="widgets-grid">
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;">🏅 إدارة الشارات (${state.badges.length})</h3>
            <button type="button" class="btn btn-primary btn-sm" id="add-badge-btn">➕ شارة جديدة</button>
          </div>
          ${state.badges.map(b => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border-color);border-radius:8px;margin-bottom:8px;">
              <div><strong>${b.icon} ${esc(b.title)}</strong><div style="font-size:0.78rem;color:var(--text-muted);">${esc(b.desc)}</div></div>
              <button type="button" class="btn btn-danger btn-sm" data-del-badge="${b.id}">🗑️</button>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3 style="margin:0;">⚡ إدارة المسابقات والتحديات (${state.challenges.length})</h3>
            <button type="button" class="btn btn-primary btn-sm" id="add-challenge-btn">➕ تحدٍ جديد</button>
          </div>
          ${state.challenges.map(ch => `
            <div style="display:flex;justify-content:space-between;align-items:center;padding:8px 10px;border:1px solid var(--border-color);border-radius:8px;margin-bottom:8px;">
              <div>
                <strong>${esc(ch.title)}</strong>
                <div style="font-size:0.78rem;color:var(--text-muted);">${esc(ch.desc)} (+${ch.bonusPoints} نقطة / ⭐ ${ch.bonusStars})</div>
              </div>
              <div style="display:flex;gap:6px;">
                <button type="button" class="btn btn-outline btn-sm" data-toggle-ch="${ch.id}">${ch.active ? 'إيقاف' : 'تفعيل'}</button>
                <button type="button" class="btn btn-danger btn-sm" data-del-ch="${ch.id}">🗑️</button>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    document.getElementById('save-gm-rates').onclick = () => {
      state.settings.pointsPerLesson = Number(document.getElementById('gm-pts-lesson').value) || 25;
      state.settings.starsPerLesson = Number(document.getElementById('gm-str-lesson').value) || 1;
      state.settings.pointsPerQuizPass = Number(document.getElementById('gm-pts-quiz').value) || 100;
      state.settings.starsPerQuizPass = Number(document.getElementById('gm-str-quiz').value) || 5;
      window.DSA.Store.save();
      window.DSA.UI.toast('تم حفظ قيم النقاط والنجوم!', 'success');
    };

    document.getElementById('gm-apply-delta').onclick = () => {
      const stuId = document.getElementById('gm-stu-select').value;
      const stu = state.users.find(u => u.id === stuId);
      if (!stu) return;
      const prog = window.DSA.Store.ensureStudentProgress(stu);
      prog.points = Math.max(0, prog.points + Number(document.getElementById('gm-delta-pts').value || 0));
      prog.stars = Math.max(0, prog.stars + Number(document.getElementById('gm-delta-str').value || 0));
      window.DSA.Gamification.evaluateAllRewards(stu, true);
      window.DSA.Store.save();
      window.DSA.UI.toast(`تم تحديث رصيد ${stu.name}!`, 'success');
      renderGamificationTab(mount);
    };

    document.getElementById('add-badge-btn').onclick = () => {
      const modal = window.DSA.UI.showModal({
        title: '➕ إضافة شارة جديدة',
        size: 'modal-sm',
        bodyHtml: `
          <form id="new-badge-form">
            <div class="form-group"><label class="form-label">اسم الشارة</label><input type="text" id="nb-title" class="form-control" required></div>
            <div class="form-group"><label class="form-label">الأيقونة (إيموجي)</label><input type="text" id="nb-icon" class="form-control" value="🌟" required></div>
            <div class="form-group"><label class="form-label">الوصف</label><input type="text" id="nb-desc" class="form-control" required></div>
            <div class="form-group">
              <label class="form-label">شرط الاستحقاق</label>
              <select id="nb-rule" class="form-control">
                <option value="points_500">الوصول إلى 500 نقطة فأكثر</option>
                <option value="labs_3">إتمام 3 مهام معمل رقمي</option>
                <option value="pass_word">اجتياز Word</option>
                <option value="pass_excel">اجتياز Excel</option>
              </select>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">إضافة الشارة</button>
          </form>
        `
      });
      document.getElementById('new-badge-form').onsubmit = e => {
        e.preventDefault();
        state.badges.push({
          id: 'badge-' + Date.now(),
          title: document.getElementById('nb-title').value.trim(),
          icon: document.getElementById('nb-icon').value.trim(),
          desc: document.getElementById('nb-desc').value.trim(),
          rule: document.getElementById('nb-rule').value,
          color: '#6c3ce9'
        });
        window.DSA.Store.save();
        modal.close();
        renderGamificationTab(mount);
      };
    };

    document.getElementById('add-challenge-btn').onclick = () => {
      const modal = window.DSA.UI.showModal({
        title: '➕ إنشاء مسابقة / تحدٍ جديد',
        size: 'modal-sm',
        bodyHtml: `
          <form id="new-ch-form">
            <div class="form-group"><label class="form-label">عنوان التحدي</label><input type="text" id="nc-title" class="form-control" required></div>
            <div class="form-group"><label class="form-label">الوصف</label><input type="text" id="nc-desc" class="form-control" required></div>
            <div class="form-row">
              <div class="form-group">
                <label class="form-label">نوع الشرط</label>
                <select id="nc-type" class="form-control">
                  <option value="lessons_count">عدد دروس مكتملة</option>
                  <option value="stations_passed">عدد محطات مجتازة</option>
                  <option value="high_score">درجة اختبار %</option>
                </select>
              </div>
              <div class="form-group"><label class="form-label">الهدف الرقمي</label><input type="number" id="nc-target" class="form-control" value="5" required></div>
            </div>
            <div class="form-row">
              <div class="form-group"><label class="form-label">مكافأة النقاط</label><input type="number" id="nc-pts" class="form-control" value="100" required></div>
              <div class="form-group"><label class="form-label">مكافأة النجوم</label><input type="number" id="nc-str" class="form-control" value="4" required></div>
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;">حفظ التحدي</button>
          </form>
        `
      });
      document.getElementById('new-ch-form').onsubmit = e => {
        e.preventDefault();
        state.challenges.push({
          id: 'ch-' + Date.now(),
          title: document.getElementById('nc-title').value.trim(),
          desc: document.getElementById('nc-desc').value.trim(),
          type: document.getElementById('nc-type').value,
          target: Number(document.getElementById('nc-target').value) || 5,
          bonusPoints: Number(document.getElementById('nc-pts').value) || 100,
          bonusStars: Number(document.getElementById('nc-str').value) || 4,
          active: true
        });
        window.DSA.Store.save();
        modal.close();
        renderGamificationTab(mount);
      };
    };

    mount.querySelectorAll('[data-del-badge]').forEach(b => {
      b.onclick = () => { state.badges = state.badges.filter(x => x.id !== b.getAttribute('data-del-badge')); window.DSA.Store.save(); renderGamificationTab(mount); };
    });
    mount.querySelectorAll('[data-toggle-ch]').forEach(b => {
      b.onclick = () => {
        const ch = state.challenges.find(x => x.id === b.getAttribute('data-toggle-ch'));
        if (ch) { ch.active = !ch.active; window.DSA.Store.save(); renderGamificationTab(mount); }
      };
    });
    mount.querySelectorAll('[data-del-ch]').forEach(b => {
      b.onclick = () => { state.challenges = state.challenges.filter(x => x.id !== b.getAttribute('data-del-ch')); window.DSA.Store.save(); renderGamificationTab(mount); };
    });
  }

  /* ========================================================================
     7. Certificates Management, Eligibility Verification & Preview Tab
     ======================================================================== */
  function renderCertificatesTab(mount) {
    if (!ensureAdminAccess()) return;
    const Store = window.DSA.Store;
    const state = Store.getState();
    const esc = window.DSA.UI.escHtml;
    const students = state.users.filter(u => u.role === 'student');
    const activeStations = Store.getAvailableStations(false);
    const certifiedStudents = students.filter(u => u.progress && u.progress.certificate);
    const completedStationsStudents = students.filter(u => {
      const p = Store.ensureStudentProgress(u);
      return activeStations.length > 0 && activeStations.every(st => p.passedStations.includes(st.id));
    });

    let previewCert = certifiedStudents[0]
      ? certifiedStudents[0].progress.certificate
      : { id: 'DSA-2026-SAMPLE', studentName: 'اسم الطالب للمعاينة', issuedDate: new Date().toISOString().slice(0, 10), finalScore: 95 };

    function openReviewCertModal(stu) {
      const prog = Store.ensureStudentProgress(stu);
      const eligible = Store.isStudentEligibleForCertificate(stu);
      const existing = prog.certificate;
      const modal = window.DSA.UI.showModal({
        title: `🎓 مراجعة بيانات الشهادة: ${esc(stu.name)}`,
        size: 'modal-sm',
        bodyHtml: `
          <div class="notice ${eligible ? 'notice-success' : 'notice-danger'}" style="margin-bottom:14px;">
            <span>${eligible ? '✅' : '⛔'}</span>
            <div>
              ${eligible
                ? 'استوفى الطالب جميع شروط الأكاديمية (اجتياز كافة المحطات المتاحة + اجتياز الاختبار النهائي).'
                : 'لم يستوفِ الطالب شروط الشهادة بعد! لا يمكن إصدار الشهادة قبل إكمال جميع المحطات واجتياز الاختبار النهائي.'}
            </div>
          </div>
          <form id="cert-review-form">
            <div class="form-group">
              <label class="form-label">الاسم المعتمد على الشهادة</label>
              <input type="text" id="cr-name" class="form-control" value="${esc(existing ? existing.studentName : stu.name)}" required>
            </div>
            <div class="form-group">
              <label class="form-label">الدرجة النهائية</label>
              <input type="text" class="form-control" value="${prog.finalExam ? prog.finalExam.score + '%' : 'لم يجتز الاختبار النهائي بعد'}" readonly style="background:#f1f5f9;">
            </div>
            <button type="submit" class="btn btn-primary" style="width:100%;" ${eligible ? '' : 'disabled'}>
              ${existing ? '💾 حفظ وتحديث بيانات الشهادة' : '✅ اعتماد وإصدار الشهادة'}
            </button>
          </form>
        `
      });

      document.getElementById('cert-review-form').onsubmit = async (e) => {
        e.preventDefault();
        if (!eligible) return;
        const verifiedName = document.getElementById('cr-name').value.trim() || stu.name;
        const fb = window.DSA.Firebase;
        try {
          if (fb) {
            try {
              const res = await fb.callApi('/api/admin', {
                action: 'issue-certificate',
                uid: stu.id,
                studentName: verifiedName
              });
              if (res && res.certificate) {
                stu.name = verifiedName;
                prog.certificate = res.certificate;
              }
            } catch (apiErr) {
              if (apiErr.code !== 'API_NOT_FOUND' && apiErr.code !== 'SERVER_NOT_CONFIGURED') {
                throw apiErr;
              }
              stu.name = verifiedName;
              const cert = window.DSA.Certificate.generateCertificateRecord(stu, Number(prog.finalExam.score || 0));
              if (cert) cert.studentName = verifiedName;
            }
          } else {
            stu.name = verifiedName;
            const cert = window.DSA.Certificate.generateCertificateRecord(stu, Number(prog.finalExam.score || 0));
            if (cert) cert.studentName = verifiedName;
          }
          await Store.save();
          if (prog.certificate) previewCert = prog.certificate;
          modal.close();
          window.DSA.UI.toast('تم اعتماد بيانات الشهادة وحفظها بنجاح!', 'success');
          draw();
        } catch (err) {
          window.DSA.UI.toast((err && err.message) || 'تعذر حفظ بيانات الشهادة.', 'danger');
        }
      };
    }

    function draw() {
      mount.innerHTML = `
        <div class="kpi-grid no-print" style="margin-bottom:18px;">
          <div class="kpi-card"><div class="kpi-icon" style="background:#d1fae5;color:#047857;">🎓</div><div><div class="kpi-val">${certifiedStudents.length}</div><div class="kpi-label">شهادات صادرة ومعتمدة</div></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:#e0f2fe;color:#0284c7;">🗺️</div><div><div class="kpi-val">${completedStationsStudents.length}</div><div class="kpi-label">أكملوا جميع المحطات (${activeStations.length})</div></div></div>
          <div class="kpi-card"><div class="kpi-icon" style="background:#fef3c7;color:#b45309;">⏳</div><div><div class="kpi-val">${students.length - completedStationsStudents.length}</div><div class="kpi-label">طلاب قيد استكمال المحطات</div></div></div>
        </div>

        <div class="card no-print" style="margin-bottom:18px;">
          <h3 style="margin-top:0;">📋 متابعة استحقاق الشهادات والطلاب الذين أكملوا المحطات</h3>
          <p style="margin:0 0 12px;font-size:0.86rem;color:var(--text-muted);">لا تصدر الشهادة إلا بعد اجتياز جميع المحطات المتاحة والاختبار النهائي الشامل. يمكنك مراجعة اسم الطالب وبياناته ومعاينة الشهادة.</p>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>الطالب</th>
                  <th>المحطات المجتازة</th>
                  <th>الاختبار النهائي</th>
                  <th>حالة الشهادة</th>
                  <th>إجراءات</th>
                </tr>
              </thead>
              <tbody>
                ${students.map(stu => {
                  const p = Store.ensureStudentProgress(stu);
                  const passedCount = activeStations.filter(st => p.passedStations.includes(st.id)).length;
                  const eligible = Store.isStudentEligibleForCertificate(stu);
                  const cert = p.certificate;
                  return `
                    <tr>
                      <td><strong>${esc(stu.name)}</strong><div style="font-size:0.78rem;color:var(--text-muted);" dir="ltr">${esc(stu.email)}</div></td>
                      <td><strong>${passedCount} / ${activeStations.length}</strong> ${passedCount === activeStations.length ? '<span class="badge badge-success">مكتمل</span>' : ''}</td>
                      <td>${p.finalExam ? `<span class="badge ${p.finalExam.passed ? 'badge-success' : 'badge-danger'}">${p.finalExam.score}% (${p.finalExam.passed ? 'ناجح' : 'راسب'})</span>` : '<span class="badge badge-neutral">لم يُجرَ</span>'}</td>
                      <td>${cert ? `<span class="badge badge-purple">صادرة (${esc(cert.id)})</span>` : (eligible ? '<span class="badge badge-warning">مستحق للإصدار</span>' : '<span class="badge badge-neutral">غير مؤهل بعد</span>')}</td>
                      <td>
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                          <button type="button" class="btn btn-outline btn-sm" data-review-cert="${stu.id}">📋 مراجعة البيانات</button>
                          ${cert ? `<button type="button" class="btn btn-turquoise btn-sm" data-preview-cert="${stu.id}">👁️ معاينة الشهادة</button>` : ''}
                        </div>
                      </td>
                    </tr>
                  `;
                }).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <div class="card no-print" style="margin-bottom:18px;">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
            <div>
              <h3 style="margin:0;">🖼️ معاينة شكل الشهادة المعتمدة</h3>
              <p style="margin:4px 0 0;font-size:0.86rem;color:var(--text-muted);">اختر شهادة طالب صادر له اعتماد أو عاين النموذج الرسمي للأكاديمية.</p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <select id="admin-cert-select" class="form-control" style="width:auto;">
                <option value="sample">نموذج معاينة افتراضي</option>
                ${certifiedStudents.map(s => `<option value="${s.id}" ${previewCert.id === s.progress.certificate.id ? 'selected' : ''}>${esc(s.name)} (${esc(s.progress.certificate.id)})</option>`).join('')}
              </select>
              <button type="button" class="btn btn-primary btn-sm" id="adm-print-cert">🖨️ طباعة / PDF</button>
              <button type="button" class="btn btn-turquoise btn-sm" id="adm-png-cert">⬇️ تنزيل PNG</button>
            </div>
          </div>
        </div>
        ${window.DSA.Certificate.renderCertificateMarkup(previewCert, state.settings)}
      `;

      mount.querySelectorAll('[data-review-cert]').forEach(btn => {
        btn.onclick = () => {
          const stu = students.find(s => s.id === btn.getAttribute('data-review-cert'));
          if (stu) openReviewCertModal(stu);
        };
      });
      mount.querySelectorAll('[data-preview-cert]').forEach(btn => {
        btn.onclick = () => {
          const stu = students.find(s => s.id === btn.getAttribute('data-preview-cert'));
          if (stu && stu.progress && stu.progress.certificate) {
            previewCert = stu.progress.certificate;
            draw();
          }
        };
      });

      document.getElementById('admin-cert-select').onchange = e => {
        const v = e.target.value;
        if (v === 'sample') {
          previewCert = { id: 'DSA-2026-SAMPLE', studentName: 'اسم الطالب للمعاينة', issuedDate: new Date().toISOString().slice(0, 10), finalScore: 95 };
        } else {
          const st = certifiedStudents.find(s => s.id === v);
          if (st) previewCert = st.progress.certificate;
        }
        draw();
      };
      document.getElementById('adm-print-cert').onclick = () => window.DSA.Certificate.printCertificateAsPdf();
      document.getElementById('adm-png-cert').onclick = () => window.DSA.Certificate.downloadCertificateAsImage(previewCert);
    }
    draw();
  }

  window.DSA.AdminUI = {
    renderAdminDashboard
  };
})();
