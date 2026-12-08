window.DSA = window.DSA || {};

(function () {
  function renderStudentHome(container) {
    const Store = window.DSA.Store;
    const Gam = window.DSA.Gamification;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const prog = Store.ensureStudentProgress(user);
    const overall = Store.getStudentOverallProgress(user);
    const levelInfo = Gam.getLevelInfo(prog.points || 0);
    const isPreview = Store.isStudentPreviewMode();
    const stations = Store.getAvailableStations(isPreview);
    const allStationsPassed = isPreview || (stations.length > 0 && stations.every(st => prog.passedStations.includes(st.id)));
    const leaderboard = Gam.getLeaderboard();

    container.innerHTML = `
      <div class="hero-banner">
        <div>
          <h1>مرحبًا بك يا ${esc(user.name)} 👋</h1>
          <p>مستواك الحالي: <strong>${levelInfo.current.icon} ${levelInfo.current.name}</strong> — ${levelInfo.next ? `متبقي <strong>${levelInfo.next.minPoints - prog.points}</strong> نقطة للوصول لمستوى "${levelInfo.next.name}"` : 'وصلت إلى أعلى مستوى احترافي في الأكاديمية! 👑'}</p>
          <div style="margin-top:12px;max-width:440px;">
            <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:4px;">
              <span>نسبة الإنجاز الكلية</span>
              <strong>${overall.percent}%</strong>
            </div>
            <div class="progress-bar" style="background:rgba(255,255,255,0.2);">
              <div class="progress-fill" style="width:${overall.percent}%;background:linear-gradient(90deg,#22d3ee,#fbbf24);"></div>
            </div>
          </div>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-turquoise" onclick="window.DSA.App.navigate('lab')">🧪 المعمل الرقمي</button>
          <button type="button" class="btn btn-outline" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" onclick="window.DSA.App.navigate('gamification')">🏆 لوحة الشرف والمكافآت</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#e0f9fd;color:#0891b2;">📈</div>
          <div><div class="kpi-val">${overall.percent}%</div><div class="kpi-label">نسبة الإنجاز الكلية</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#d1fae5;color:#047857;">✅</div>
          <div><div class="kpi-val">${overall.completedLessons} / ${overall.totalLessons}</div><div class="kpi-label">الدروس المكتملة (متبقي ${overall.remainingLessons})</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#fef3c7;color:#b45309;">⭐</div>
          <div><div class="kpi-val">${prog.stars}</div><div class="kpi-label">النجوم المكتسبة</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#f1ecfe;color:#6c3ce9;">💎</div>
          <div><div class="kpi-val">${prog.points}</div><div class="kpi-label">إجمالي النقاط</div></div>
        </div>
        <div class="kpi-card">
          <div class="kpi-icon" style="background:#ffe4e6;color:#be123c;">🏅</div>
          <div><div class="kpi-val">${prog.earnedBadges.length} / ${state.badges.length}</div><div class="kpi-label">الشارات المحققة</div></div>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:10px;margin-bottom:14px;">
        <h2 style="margin:0;">🗺️ المحطات التعليمية الخمس</h2>
        <span style="font-size:0.88rem;color:var(--text-muted);">اجتز اختبار كل محطة لفتح المحطة التالية تلقائيًا</span>
      </div>

      <div class="stations-grid">
        ${stations.map(st => {
          const unlocked = Store.isStationUnlocked(user, st.id);
          const lessons = Store.getStationLessons(st.id);
          const doneCount = lessons.filter(l => prog.completedLessons.includes(l.id)).length;
          const pct = lessons.length ? Math.round((doneCount / lessons.length) * 100) : 0;
          const passed = prog.passedStations.includes(st.id);
          const bestScore = Store.getBestStationScore(user, st.id);

          return `
            <div class="station-card ${unlocked ? '' : 'locked'}">
              <div class="station-card-top" style="background:linear-gradient(135deg,${st.color},#0b1530);">
                <div>
                  <div style="font-size:0.78rem;opacity:0.9;">المحطة ${st.order}</div>
                  <h3 style="margin:2px 0 0;font-size:1.08rem;">${esc(st.shortTitle)}</h3>
                </div>
                <img src="${esc(st.icon)}" alt="${esc(st.shortTitle)}">
              </div>
              <div class="station-card-body">
                <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">${esc(st.subtitle)}</p>
                <div>
                  <div style="display:flex;justify-content:space-between;font-size:0.82rem;margin-bottom:5px;">
                    <span>الدروس: ${doneCount} / ${lessons.length}</span>
                    <strong>${pct}%</strong>
                  </div>
                  <div class="progress-bar"><div class="progress-fill" style="width:${pct}%;background:${st.color};"></div></div>
                </div>
                <div style="display:flex;gap:8px;flex-wrap:wrap;">
                  ${passed ? `<span class="badge badge-success">✓ مجتازة (${bestScore}%)</span>` : (bestScore !== null ? `<span class="badge badge-warning">أعلى درجة: ${bestScore}%</span>` : '<span class="badge badge-neutral">الاختبار لم يُجرَ بعد</span>')}
                  ${!unlocked ? '<span class="badge badge-danger">🔒 مقفولة حتى اجتياز السابقة</span>' : ''}
                </div>
              </div>
              <div class="station-card-footer">
                <button type="button" class="btn ${unlocked ? 'btn-primary' : 'btn-outline'} btn-sm" ${unlocked ? '' : 'disabled'} onclick="window.DSA.App.navigate('station',{stationId:'${st.id}'})">
                  ${unlocked ? '📚 فتح المحطة والدروس' : '🔒 مقفولة'}
                </button>
                <button type="button" class="btn btn-outline btn-sm" ${unlocked ? '' : 'disabled'} onclick="window.DSA.App.navigate('quiz',{quizKey:'${st.id}'})">
                  📝 الاختبار
                </button>
              </div>
            </div>
          `;
        }).join('')}

        <!-- Final Exam & Certificate Card -->
        <div class="station-card" style="border:2px solid ${allStationsPassed ? 'var(--brand-purple)' : 'var(--border-color)'};">
          <div class="station-card-top" style="background:linear-gradient(135deg,#6c3ce9,#06b6d4);">
            <div>
              <div style="font-size:0.78rem;opacity:0.9;">التتويج النهائي</div>
              <h3 style="margin:2px 0 0;font-size:1.08rem;">الاختبار النهائي والشهادة</h3>
            </div>
            <div style="font-size:2.2rem;">🎓</div>
          </div>
          <div class="station-card-body">
            <p style="margin:0;font-size:0.88rem;color:var(--text-secondary);">
              ${isPreview
                ? 'وضع التجربة: يمكنك اختبار الاختبار النهائي الشامل ومعاينة الشهادة مباشرة دون الحاجة لاجتياز المحطات مسبقًا.'
                : (allStationsPassed
                  ? 'أحسنت! أتممت المحطات الخمس. يمكنك الآن دخول الاختبار النهائي الشامل واستخراج شهادتك المعتمدة.'
                  : `اجتز المحطات الخمس أولًا (${prog.passedStations.length} / ${stations.length}) لفتح الاختبار النهائي والشهادة.`)}
            </p>
            ${prog.finalExam && prog.finalExam.passed
              ? `<span class="badge badge-success">✓ اجتزت الاختبار النهائي (${prog.finalExam.score}%)</span>`
              : '<span class="badge badge-purple">مطلوب للاعتماد النهائي</span>'}
          </div>
          <div class="station-card-footer">
            <button type="button" class="btn btn-primary btn-sm" ${allStationsPassed ? '' : 'disabled'} onclick="window.DSA.App.navigate('quiz',{quizKey:'final'})">
              📝 الاختبار النهائي
            </button>
            <button type="button" class="btn btn-turquoise btn-sm" ${(prog.certificate || isPreview) ? '' : 'disabled'} onclick="window.DSA.App.navigate('certificate')">
              🎓 الشهادة
            </button>
          </div>
        </div>
      </div>

      <div class="widgets-grid">
        <!-- Active Challenges -->
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">
            <h3 style="margin:0;">⚡ التحديات والمسابقات النشطة</h3>
            <button type="button" class="btn btn-ghost btn-sm" onclick="window.DSA.App.navigate('gamification')">عرض الكل</button>
          </div>
          ${state.challenges.filter(c => c.active).map(ch => {
            const done = prog.completedChallenges.includes(ch.id);
            return `
              <div style="padding:12px;border:1px solid var(--border-color);border-radius:10px;margin-bottom:10px;background:${done ? '#ecfdf5' : '#f8fafc'};">
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                  <strong>${done ? '✅' : '🎯'} ${esc(ch.title)}</strong>
                  <span class="badge ${done ? 'badge-success' : 'badge-purple'}">+${ch.bonusPoints} نقطة • ⭐ +${ch.bonusStars}</span>
                </div>
                <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:4px;">${esc(ch.desc)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Mini Leaderboard & Achievements -->
        <div class="card">
          <h3 style="margin-top:0;">🏆 لوحة شرف الطلاب</h3>
          ${leaderboard.slice(0, 5).map((item, i) => `
            <div class="leader-row ${item.id === user.id ? 'is-me' : ''}">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="badge ${i === 0 ? 'badge-warning' : 'badge-neutral'}">#${i + 1}</span>
                <div>
                  <strong>${esc(item.name)} ${item.id === user.id ? '(أنت)' : ''}</strong>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${item.level.icon} ${item.level.name} • 🏅 ${item.badgesCount} شارات</div>
                </div>
              </div>
              <div style="text-align:left;">
                <strong style="color:var(--brand-purple);">${item.points} نقطة</strong>
                <div style="font-size:0.78rem;color:#b45309;">⭐ ${item.stars}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const exitPreviewBtn = document.getElementById('student-exit-preview-btn');
    if (exitPreviewBtn) {
      exitPreviewBtn.onclick = () => {
        Store.exitStudentPreview();
        window.DSA.App.renderApp();
      };
    }
  }

  function renderStationView(container, stationId) {
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const station = state.stations.find(s => s.id === stationId);
    if (!station) {
      container.innerHTML = `<div class="card">المحطة غير موجودة.</div>`;
      return;
    }

    if (!Store.isStationUnlocked(user, stationId)) {
      container.innerHTML = `
        <div class="card" style="text-align:center;padding:36px;">
          <div style="font-size:3rem;">🔒</div>
          <h2>هذه المحطة مقفولة</h2>
          <p>يرجى اجتياز اختبار المحطة السابقة لفتح محتوى ${esc(station.shortTitle)}.</p>
          <button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('student-home')">العودة للرئيسية</button>
        </div>
      `;
      return;
    }

    const lessons = Store.getStationLessons(stationId);
    const prog = user.role === 'student' ? Store.ensureStudentProgress(user) : { completedLessons: [], passedStations: [] };
    const quiz = state.quizzes[stationId];
    const doneCount = lessons.filter(l => prog.completedLessons.includes(l.id)).length;
    const bestScore = user.role === 'student' ? Store.getBestStationScore(user, stationId) : null;

    container.innerHTML = `
      <div class="lesson-header-banner" style="background:linear-gradient(135deg,${station.color},#0b1530);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
          <div style="display:flex;align-items:center;gap:14px;">
            <img src="${esc(station.icon)}" alt="${esc(station.shortTitle)}" style="width:62px;height:62px;background:rgba(255,255,255,0.16);padding:8px;border-radius:14px;">
            <div>
              <h1 style="margin:0 0 4px;font-size:1.5rem;">${esc(station.title)}</h1>
              <p style="margin:0;color:#e2e8f0;">${esc(station.subtitle)}</p>
            </div>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-turquoise" onclick="window.DSA.App.navigate('lab',{stationId:'${station.id}'})">🧪 تطبيق في المعمل الرقمي</button>
            <button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('quiz',{quizKey:'${station.id}'})">📝 اختبار المحطة (${quiz ? quiz.passingScore + '%' : '70%'})</button>
          </div>
        </div>
      </div>

      <div class="card" style="margin-bottom:20px;border-right:5px solid ${station.color};">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h3 style="margin:0 0 4px;">🎯 ${esc(station.projectTitle)}</h3>
            <p style="margin:0;color:var(--text-secondary);font-size:0.92rem;">${esc(station.projectDesc)}</p>
          </div>
          <div style="text-align:left;">
            <span class="badge badge-purple">الدروس المنجزة: ${doneCount} / ${lessons.length}</span>
            ${bestScore !== null ? `<span class="badge badge-success">أعلى درجة: ${bestScore}%</span>` : ''}
          </div>
        </div>
      </div>

      <h2 style="margin-bottom:14px;">📚 دروس المحطة المتدرجة (${lessons.length} دروس)</h2>
      <div style="display:grid;gap:14px;">
        ${lessons.map((l, idx) => {
          const isDone = prog.completedLessons.includes(l.id);
          return `
            <div class="card card-hover" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:14px;">
              <div style="display:flex;align-items:center;gap:14px;">
                <div style="width:44px;height:44px;border-radius:12px;background:${isDone ? 'var(--success-soft)' : station.softColor};color:${isDone ? '#047857' : station.color};display:flex;align-items:center;justify-content:center;font-weight:900;font-size:1.1rem;">
                  ${isDone ? '✓' : idx + 1}
                </div>
                <div>
                  <h3 style="margin:0 0 4px;font-size:1.05rem;">${esc(l.title)}</h3>
                  <div style="font-size:0.84rem;color:var(--text-muted);">
                    ⏱️ المدة المقدرة: ${esc(l.duration || '20 دقيقة')} • 🎯 ${(l.objectives || []).length} أهداف تعليمية • 🎬 فيديو عربي + تدريبات
                  </div>
                </div>
              </div>
              <button type="button" class="btn ${isDone ? 'btn-outline' : 'btn-primary'}" onclick="window.DSA.App.navigate('lesson',{lessonId:'${l.id}'})">
                ${isDone ? 'مراجعة الدرس 📖' : 'ابدأ الدرس 🚀'}
              </button>
            </div>
          `;
        }).join('')}
      </div>
    `;

    const exitPreviewBtn = document.getElementById('student-exit-preview-btn');
    if (exitPreviewBtn) {
      exitPreviewBtn.onclick = () => {
        Store.exitStudentPreview();
        window.DSA.App.renderApp();
      };
    }
  }

  function renderLessonView(container, lessonId) {
    const Store = window.DSA.Store;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const lesson = state.lessons.find(l => l.id === lessonId);
    if (!lesson) {
      container.innerHTML = `<div class="card">الدرس غير موجود.</div>`;
      return;
    }

    const station = state.stations.find(s => s.id === lesson.stationId);
    const stationLessons = Store.getStationLessons(lesson.stationId);
    const curIndex = stationLessons.findIndex(l => l.id === lessonId);
    const nextLesson = stationLessons[curIndex + 1] || null;
    const prog = user.role === 'student' ? Store.ensureStudentProgress(user) : { completedLessons: [] };
    const isCompleted = prog.completedLessons.includes(lesson.id);

    container.innerHTML = `
      <div class="lesson-header-banner" style="background:linear-gradient(135deg,${station ? station.color : '#0b1530'},#0b1530);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <div style="font-size:0.84rem;opacity:0.9;">${station ? esc(station.title) : ''} • الدرس ${curIndex + 1} من ${stationLessons.length}</div>
            <h1 style="margin:4px 0 0;font-size:1.45rem;">${esc(lesson.title)}</h1>
          </div>
          <div style="display:flex;gap:8px;">
            <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.3);" onclick="window.DSA.App.navigate('station',{stationId:'${lesson.stationId}'})">
              ⬅ قائمة الدروس
            </button>
          </div>
        </div>
      </div>

      <div class="lesson-layout">
        <div>
          <!-- Objectives -->
          <div class="lesson-section-card">
            <h3>🎯 أهداف الدرس</h3>
            <ul style="margin:0;padding-right:20px;">
              ${(lesson.objectives || []).map(o => `<li>${esc(o)}</li>`).join('')}
            </ul>
          </div>

          <!-- Illustration -->
          ${lesson.illustration ? `
            <div class="lesson-section-card">
              <h3>🖼️ رسم توضيحي للواجهة والأدوات</h3>
              <div class="illustration-frame">
                <img src="${esc(lesson.illustration)}" alt="توضيح الدرس">
                ${lesson.illustrationCaption ? `<div class="illustration-caption">${esc(lesson.illustrationCaption)}</div>` : ''}
              </div>
            </div>
          ` : ''}

          <!-- Detailed Sections -->
          ${(lesson.sections || []).map(sec => `
            <div class="lesson-section-card">
              <h3>📖 ${esc(sec.heading)}</h3>
              <div style="white-space:pre-line;line-height:1.85;">${sec.body}</div>
            </div>
          `).join('')}

          <!-- Interactive Ribbon / Icons Explorer -->
          ${(lesson.ribbonTools && lesson.ribbonTools.length) ? `
            <div class="lesson-section-card">
              <h3>🛠️ شرح الأيقونات والقوائم التفاعلية (انقر على أي أداة)</h3>
              <div class="ribbon-icons-grid">
                ${lesson.ribbonTools.map((t, i) => `
                  <div class="ribbon-icon-card ${i === 0 ? 'active' : ''}" data-tool-idx="${i}">
                    <div class="ribbon-icon-head">
                      <div class="ribbon-glyph">${esc(t.glyph)}</div>
                      <div>
                        <strong style="display:block;font-size:0.9rem;">${esc(t.ar)}</strong>
                        <span class="term-en" style="font-size:0.74rem;">${esc(t.en)}</span>
                      </div>
                    </div>
                    <div style="font-size:0.83rem;color:var(--text-secondary);">${esc(t.desc)}</div>
                  </div>
                `).join('')}
              </div>
              <div id="ribbon-tool-how" class="notice notice-info" style="margin-top:12px;">
                <span>💡</span>
                <div><strong>طريقة الاستخدام العملية:</strong> ${esc(lesson.ribbonTools[0].how)}</div>
              </div>
            </div>
          ` : ''}

          <!-- Practical Steps -->
          ${(lesson.practicalSteps && lesson.practicalSteps.length) ? `
            <div class="lesson-section-card">
              <h3>🪜 خطوات التطبيق العملي</h3>
              <ol style="margin:0;padding-right:20px;">
                ${lesson.practicalSteps.map(s => `<li style="margin-bottom:6px;">${esc(s)}</li>`).join('')}
              </ol>
            </div>
          ` : ''}

          <!-- YouTube Video -->
          ${window.DSA.UI.renderYouTubeBlock(lesson.video)}

          <!-- Interactive Practice Drill -->
          ${lesson.practiceDrill ? `
            <div class="lesson-section-card" style="border:1.5px solid var(--brand-turquoise);">
              <h3>🧩 تدريب تفاعلي سريع</h3>
              <p style="font-weight:700;">${esc(lesson.practiceDrill.prompt)}</p>
              <div id="drill-options">
                ${lesson.practiceDrill.options.map((opt, idx) => `
                  <div class="quiz-option" data-drill-opt="${idx}">
                    <span class="badge badge-neutral">${idx + 1}</span>
                    <span>${esc(opt)}</span>
                  </div>
                `).join('')}
              </div>
              <div id="drill-feedback" style="margin-top:10px;"></div>
            </div>
          ` : ''}

          <!-- Mini Quiz -->
          ${(lesson.miniQuiz && lesson.miniQuiz.length) ? `
            <div class="lesson-section-card" style="border:1.5px solid var(--brand-purple);">
              <h3>⚡ اختبار قصير على الدرس</h3>
              ${lesson.miniQuiz.map((mq, qi) => `
                <div style="margin-bottom:14px;padding-bottom:12px;border-bottom:1px solid var(--border-color);">
                  <div style="font-weight:800;margin-bottom:8px;">${qi + 1}. ${esc(mq.q)}</div>
                  ${mq.options.map((opt, oi) => `
                    <label style="display:flex;align-items:center;gap:8px;padding:6px 10px;border-radius:8px;cursor:pointer;">
                      <input type="radio" name="miniq-${qi}" value="${oi}">
                      <span>${esc(opt)}</span>
                    </label>
                  `).join('')}
                </div>
              `).join('')}
              <button type="button" class="btn btn-primary btn-sm" id="check-miniq-btn">تحقق من إجابات الاختبار القصير</button>
              <div id="miniq-result" style="margin-top:10px;"></div>
            </div>
          ` : ''}
        </div>

        <!-- Sidebar Summary & Completion -->
        <div style="position:sticky;top:90px;">
          <div class="card" style="margin-bottom:16px;">
            <h3 style="margin-top:0;">📌 ملخص الدرس</h3>
            <ul style="padding-right:18px;margin:0 0 16px;font-size:0.9rem;color:var(--text-secondary);">
              ${(lesson.summary || []).map(s => `<li style="margin-bottom:6px;">${esc(s)}</li>`).join('')}
            </ul>
            <button type="button" id="complete-lesson-btn" class="btn ${isCompleted ? 'btn-success' : 'btn-turquoise'} btn-lg" style="width:100%;">
              ${isCompleted ? '✓ تم إتمام الدرس بنجاح' : '✅ إتمام الدرس (+نقاط ونجوم)'}
            </button>
            ${nextLesson ? `
              <button type="button" class="btn btn-primary" style="width:100%;margin-top:10px;" onclick="window.DSA.App.navigate('lesson',{lessonId:'${nextLesson.id}'})">
                الدرس التالي: ${esc(nextLesson.title.slice(0, 28))}... ⬅
              </button>
            ` : `
              <button type="button" class="btn btn-primary" style="width:100%;margin-top:10px;" onclick="window.DSA.App.navigate('quiz',{quizKey:'${lesson.stationId}'})">
                📝 خُض اختبار المحطة الآن
              </button>
            `}
            <button type="button" class="btn btn-outline" style="width:100%;margin-top:10px;" onclick="window.DSA.App.navigate('lab',{stationId:'${lesson.stationId}'})">
              🧪 تطبيق في المعمل الرقمي
            </button>
          </div>
        </div>
      </div>
    `;

    // Ribbon tool clicks
    container.querySelectorAll('[data-tool-idx]').forEach(card => {
      card.onclick = () => {
        const idx = Number(card.getAttribute('data-tool-idx'));
        container.querySelectorAll('[data-tool-idx]').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        const tool = lesson.ribbonTools[idx];
        const howEl = document.getElementById('ribbon-tool-how');
        if (howEl && tool) {
          howEl.innerHTML = `<span>💡</span><div><strong>طريقة الاستخدام (${esc(tool.ar)}):</strong> ${esc(tool.how)}</div>`;
        }
      };
    });

    // Drill clicks
    container.querySelectorAll('[data-drill-opt]').forEach(optEl => {
      optEl.onclick = () => {
        const picked = Number(optEl.getAttribute('data-drill-opt'));
        const ok = picked === lesson.practiceDrill.correctIndex;
        container.querySelectorAll('[data-drill-opt]').forEach((el, i) => {
          el.classList.remove('correct', 'wrong', 'selected');
          if (i === lesson.practiceDrill.correctIndex) el.classList.add('correct');
          else if (i === picked && !ok) el.classList.add('wrong');
        });
        document.getElementById('drill-feedback').innerHTML = `
          <div class="notice ${ok ? 'notice-success' : 'notice-warning'}">
            <span>${ok ? '🎉' : '💡'}</span>
            <div>${ok ? esc(lesson.practiceDrill.feedback) : 'ليست هذه الإجابة الصحيحة، لاحظ الإجابة المظللة بالأخضر!'}</div>
          </div>
        `;
      };
    });

    // Mini-quiz check
    const miniBtn = document.getElementById('check-miniq-btn');
    if (miniBtn) {
      miniBtn.onclick = async () => {
        const answers = lesson.miniQuiz.map((mq, qi) => {
          const checked = container.querySelector(`input[name="miniq-${qi}"]:checked`);
          return checked ? Number(checked.value) : -1;
        });

        const gradeLocalMini = () => {
          let correct = 0;
          lesson.miniQuiz.forEach((mq, qi) => {
            if (answers[qi] === mq.answer) correct++;
          });
          const pct = Math.round((correct / lesson.miniQuiz.length) * 100);
          if (user.role === 'student') {
            prog.miniQuizScores[lesson.id] = pct;
            Store.save();
          }
          return { correct, total: lesson.miniQuiz.length, percent: pct };
        };

        try {
          const res = (user.role === 'admin')
            ? gradeLocalMini()
            : await Store.performStudentAction('mini-quiz', { lessonId: lesson.id, answers }, gradeLocalMini);

          document.getElementById('miniq-result').innerHTML = `
            <div class="notice ${res.percent >= 66 ? 'notice-success' : 'notice-warning'}">
              <span>${res.percent >= 66 ? '✅' : 'ℹ️'}</span>
              <div>نتيجتك في الاختبار القصير: <strong>${res.correct} / ${res.total} (${res.percent}%)</strong></div>
            </div>
          `;
        } catch (err) {
          window.DSA.UI.toast((err && err.message) || 'تعذر حفظ نتيجة الاختبار القصير.', 'danger');
        }
      };
    }

    // Complete lesson button
    document.getElementById('complete-lesson-btn').onclick = async () => {
      if (user.role !== 'student') {
        window.DSA.UI.toast('معاينة الأدمن: زر إتمام الدرس يعمل بنجاح!', 'info');
        return;
      }
      if (prog.completedLessons.includes(lesson.id)) {
        window.DSA.UI.toast('هذا الدرس مسجل كمكتمل في حسابك بالفعل!', 'success');
        return;
      }
      const btn = document.getElementById('complete-lesson-btn');
      btn.disabled = true;
      try {
        const res = await Store.performStudentAction('complete-lesson', { lessonId: lesson.id }, () => {
          prog.completedLessons.push(lesson.id);
          Store.save();
          window.DSA.Gamification.awardPointsAndStars(
            user,
            state.settings.pointsPerLesson || 25,
            state.settings.starsPerLesson || 1,
            `إتمام درس "${lesson.title}"`
          );
          return { awarded: true };
        });
        if (res && res.awarded && window.DSA.Firebase && !Store.isStudentPreviewMode()) {
          window.DSA.UI.toast(
            `✨ إتمام درس "${lesson.title}": +${state.settings.pointsPerLesson || 25} نقطة و ⭐ +${state.settings.starsPerLesson || 1} نجوم`,
            'reward'
          );
        }
        window.DSA.App.refreshTopbarStats();
        renderLessonView(container, lessonId);
      } catch (err) {
        btn.disabled = false;
        window.DSA.UI.toast((err && err.message) || 'تعذر حفظ إتمام الدرس.', 'danger');
      }
    };
  }

  function renderGamificationHub(container) {
    const Store = window.DSA.Store;
    const Gam = window.DSA.Gamification;
    const esc = window.DSA.UI.escHtml;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const prog = user.role === 'student' ? Store.ensureStudentProgress(user) : { points: 0, stars: 0, earnedBadges: [], completedChallenges: [] };
    const levelInfo = Gam.getLevelInfo(prog.points || 0);
    const leaderboard = Gam.getLeaderboard();

    container.innerHTML = `
      <div class="hero-banner" style="background:linear-gradient(135deg,#4c1d95,#0b1530);">
        <div>
          <h1>🏆 مركز التحفيز والإنجازات ولوحة الشرف</h1>
          <p>اجمع النجوم والنقاط عبر الدروس والاختبارات والمعمل الرقمي لفتح الشارات والمستويات والمميزات الإضافية!</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <span class="stat-pill stars">⭐ ${prog.stars} نجمة</span>
          <span class="stat-pill points">💎 ${prog.points} نقطة</span>
        </div>
      </div>

      <!-- Levels Roadmap -->
      <div class="card" style="margin-bottom:20px;">
        <h3 style="margin-top:0;">🚀 المستويات والمميزات الإضافية</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;">
          ${levelInfo.allLevels.map(lv => {
            const reached = prog.points >= lv.minPoints;
            return `
              <div style="border:2px solid ${reached ? lv.color : 'var(--border-color)'};border-radius:14px;padding:14px;background:${reached ? '#ffffff' : '#f8fafc'};opacity:${reached ? 1 : 0.72};">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong style="font-size:1.05rem;">${lv.icon} ${lv.name}</strong>
                  <span class="badge ${reached ? 'badge-success' : 'badge-neutral'}">${lv.minPoints}+ نقطة</span>
                </div>
                <p style="font-size:0.84rem;color:var(--text-secondary);margin:8px 0 0;">🎁 الميزة: ${lv.perk}</p>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <!-- Badges / Achievements Chest -->
      <div class="card" style="margin-bottom:20px;">
        <h3 style="margin-top:0;">📦 صندوق الإنجازات والشارات (${prog.earnedBadges.length} / ${state.badges.length})</h3>
        <div class="badge-grid">
          ${state.badges.map(b => {
            const earned = prog.earnedBadges.includes(b.id);
            return `
              <div class="gamify-badge-card ${earned ? 'earned' : 'locked-badge'}">
                <div class="badge-emoji">${b.icon}</div>
                <strong style="display:block;margin-bottom:4px;">${esc(b.title)}</strong>
                <div style="font-size:0.78rem;color:var(--text-secondary);">${esc(b.desc)}</div>
                <div style="margin-top:8px;">
                  <span class="badge ${earned ? 'badge-success' : 'badge-neutral'}">${earned ? '✓ مكتسبة' : '🔒 مقفولة'}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>

      <div class="widgets-grid">
        <div class="card">
          <h3 style="margin-top:0;">🎯 المسابقات والتحديات</h3>
          ${state.challenges.map(ch => {
            const done = prog.completedChallenges.includes(ch.id);
            return `
              <div style="padding:12px;border:1px solid var(--border-color);border-radius:10px;margin-bottom:10px;background:${done ? '#ecfdf5' : '#f8fafc'};">
                <div style="display:flex;justify-content:space-between;align-items:center;">
                  <strong>${done ? '✅' : '🔥'} ${esc(ch.title)}</strong>
                  <span class="badge badge-purple">+${ch.bonusPoints} نقطة • ⭐ +${ch.bonusStars}</span>
                </div>
                <div style="font-size:0.84rem;color:var(--text-secondary);margin-top:4px;">${esc(ch.desc)}</div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="card">
          <h3 style="margin-top:0;">🥇 ترتيب الطلاب (لوحة الشرف الكاملة)</h3>
          ${leaderboard.map((item, i) => `
            <div class="leader-row ${item.id === user.id ? 'is-me' : ''}">
              <div style="display:flex;align-items:center;gap:10px;">
                <span class="badge ${i < 3 ? 'badge-warning' : 'badge-neutral'}">#${i + 1}</span>
                <div>
                  <strong>${esc(item.name)}</strong>
                  <div style="font-size:0.78rem;color:var(--text-muted);">${item.level.icon} ${item.level.name} • 🏅 ${item.badgesCount} شارات</div>
                </div>
              </div>
              <div style="text-align:left;">
                <strong style="color:var(--brand-purple);">${item.points} نقطة</strong>
                <div style="font-size:0.78rem;color:#b45309;">⭐ ${item.stars}</div>
              </div>
            </div>
          `).join('')}
        </div>
      </div>
    `;

    const exitPreviewBtn = document.getElementById('student-exit-preview-btn');
    if (exitPreviewBtn) {
      exitPreviewBtn.onclick = () => {
        Store.exitStudentPreview();
        window.DSA.App.renderApp();
      };
    }
  }

  function renderCertificateView(container) {
    const Store = window.DSA.Store;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const isPreview = Store.isStudentPreviewMode();
    const prog = user.role === 'student' ? Store.ensureStudentProgress(user) : null;

    if (user.role === 'student' && !isPreview && (!Store.isStudentEligibleForCertificate(user) || !prog.certificate)) {
      container.innerHTML = `
        <div class="card" style="text-align:center;padding:40px;">
          <div style="font-size:3.2rem;">🎓</div>
          <h2>الشهادة غير متاحة بعد</h2>
          <p style="color:var(--text-secondary);">للحصول على شهادة التخرج المعتمدة، يجب اجتياز جميع المحطات المتاحة والاختبار النهائي الشامل ومراجعة الإدارة.</p>
          <button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('student-home')">العودة لمتابعة التقدم</button>
        </div>
      `;
      return;
    }

    const cert = (user.role === 'admin' || isPreview)
      ? (prog && prog.certificate ? prog.certificate : { id: 'DSA-2026-PREVIEW', studentName: user.name || 'طالب تجريبي (معاينة الأدمن)', issuedDate: new Date().toISOString().slice(0, 10), finalScore: 95 })
      : prog.certificate;

    container.innerHTML = `
      <div class="card no-print" style="margin-bottom:20px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div>
          <h2 style="margin:0 0 4px;">🎓 شهادتك المعتمدة</h2>
          <p style="margin:0;color:var(--text-muted);font-size:0.88rem;">يمكنك معاينة الشهادة وطباعتها أو حفظها كملف PDF أو تنزيلها كصورة PNG عالية الدقة.</p>
        </div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btn-print-pdf">🖨️ طباعة / تنزيل PDF</button>
          <button type="button" class="btn btn-turquoise" id="btn-dl-png">⬇️ تنزيل صورة الشهادة PNG</button>
        </div>
      </div>
      ${window.DSA.Certificate.renderCertificateMarkup(cert, state.settings)}
    `;

    document.getElementById('btn-print-pdf').onclick = () => window.DSA.Certificate.printCertificateAsPdf();
    document.getElementById('btn-dl-png').onclick = () => window.DSA.Certificate.downloadCertificateAsImage(cert);
  }

  window.DSA.StudentUI = {
    renderStudentHome,
    renderStationView,
    renderLessonView,
    renderGamificationHub,
    renderCertificateView
  };
})();
