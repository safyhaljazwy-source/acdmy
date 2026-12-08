window.DSA = window.DSA || {};

(function () {
  function renderQuizRunner(container, quizKey) {
    const Store = window.DSA.Store;
    const state = Store.getState();
    const user = Store.getCurrentUser();
    const quiz = state.quizzes[quizKey];
    if (!quiz) {
      container.innerHTML = `<div class="card">الاختبار غير موجود.</div>`;
      return;
    }

    const isPreview = Store.isStudentPreviewMode();
    const isAdmin = user.role === 'admin' || isPreview;
    const isFinal = quizKey === 'final';
    const prog = user.role === 'admin' ? null : Store.ensureStudentProgress(user);

    // Gate check for real students (Admin & Student Preview Mode can access all stations & final exam)
    if (!isAdmin) {
      if (isFinal) {
        const activeStations = Store.getAvailableStations(false);
        const allPassed = activeStations.length > 0 && activeStations.every(st => prog.passedStations.includes(st.id));
        if (!allPassed) {
          container.innerHTML = `
            <div class="card" style="text-align:center;padding:36px;">
              <div style="font-size:3rem;">🔒</div>
              <h2>الاختبار النهائي مقفول حاليًا</h2>
              <p style="color:var(--text-muted);">لفتح الاختبار النهائي الشامل، يجب اجتياز اختبارات المحطات الخمس جميعها أولًا.</p>
              <button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('student-home')">العودة إلى لوحة المحطات</button>
            </div>
          `;
          return;
        }
      } else if (!Store.isStationUnlocked(user, quizKey)) {
        container.innerHTML = `
          <div class="card" style="text-align:center;padding:36px;">
            <div style="font-size:3rem;">🔒</div>
            <h2>هذه المحطة مقفولة حاليًا</h2>
            <p style="color:var(--text-muted);">اجتز اختبار المحطة السابقة أولًا لفتح هذه المحطة واختبارها.</p>
            <button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('student-home')">العودة إلى لوحة المحطات</button>
          </div>
        `;
        return;
      }
    }

    const attemptsList = (user.role === 'admin') ? [] : (isFinal ? (prog.finalExamAttempts || []) : (prog.quizAttempts[quizKey] || []));
    const maxAttempts = Number(quiz.maxAttempts || 5);
    const remainingAttempts = Math.max(0, maxAttempts - attemptsList.length);
    const questions = quiz.questions || [];

    // Answer map: qId -> index (for mcq/tf/practical/visual/tool) OR array of selected strings (for matching)
    const userAnswers = {};

    container.innerHTML = `
      <div class="lesson-header-banner" style="background:linear-gradient(135deg,#0b1530,#6c3ce9);">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
          <div>
            <h1 style="margin:0 0 6px;font-size:1.45rem;">📝 ${window.DSA.UI.escHtml(quiz.title)}</h1>
            <div style="font-size:0.9rem;color:#e2e8f0;">
              عدد الأسئلة: <strong>${questions.length}</strong> • درجة النجاح المطلوبة: <strong>${quiz.passingScore}%</strong> •
              ${isAdmin ? 'وضع معاينة الأدمن (محاولات غير محدودة)' : `المحاولات المتبقية: <strong>${remainingAttempts} / ${maxAttempts}</strong>`}
            </div>
          </div>
          <button type="button" class="btn btn-outline btn-sm" style="background:rgba(255,255,255,0.12);color:#fff;border-color:rgba(255,255,255,0.28);" id="quiz-back-btn">
            ⬅ رجوع
          </button>
        </div>
      </div>

      ${!isAdmin && remainingAttempts === 0 ? `
        <div class="notice notice-danger" style="margin-bottom:18px;">
          <span>⛔</span>
          <div>لقد استنفدت جميع المحاولات المسموح بها لهذا الاختبار (${maxAttempts} محاولات). يمكنك مراجعة دروسك أو التواصل مع الأدمن لزيادة المحاولات.</div>
        </div>
      ` : ''}

      <div id="quiz-questions-list">
        ${questions.map((q, idx) => renderQuestionCard(q, idx)).join('')}
      </div>

      <div class="card" style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;">
        <div style="color:var(--text-secondary);font-size:0.9rem;">راجع جميع إجاباتك قبل التصحيح التلقائي.</div>
        <button type="button" class="btn btn-primary btn-lg" id="submit-quiz-btn" ${!isAdmin && remainingAttempts === 0 ? 'disabled' : ''}>
          ✅ تسليم الاختبار والتصحيح التلقائي
        </button>
      </div>

      <div id="quiz-result-area" style="margin-top:20px;"></div>
    `;

    document.getElementById('quiz-back-btn').onclick = () => {
      if (isFinal) window.DSA.App.navigate('student-home');
      else window.DSA.App.navigate('station', { stationId: quizKey });
    };

    // Bind option clicks
    container.querySelectorAll('[data-q-option]').forEach(el => {
      el.onclick = () => {
        const qId = el.getAttribute('data-qid');
        const optIdx = Number(el.getAttribute('data-q-option'));
        userAnswers[qId] = optIdx;
        container.querySelectorAll(`[data-qid="${qId}"][data-q-option]`).forEach(sibling => {
          sibling.classList.toggle('selected', Number(sibling.getAttribute('data-q-option')) === optIdx);
        });
      };
    });

    // Bind matching selects
    container.querySelectorAll('[data-match-qid]').forEach(sel => {
      sel.onchange = () => {
        const qId = sel.getAttribute('data-match-qid');
        const pIdx = Number(sel.getAttribute('data-pair-idx'));
        userAnswers[qId] = userAnswers[qId] || [];
        userAnswers[qId][pIdx] = sel.value;
      };
    });

    document.getElementById('submit-quiz-btn').onclick = async () => {
      if (!questions.length) return;
      // Verify all answered
      for (const q of questions) {
        if (q.type === 'matching') {
          const arr = userAnswers[q.id] || [];
          if (arr.length < (q.pairs || []).length || arr.some(v => !v)) {
            window.DSA.UI.toast('يرجى إكمال جميع اختيارات التوصيل قبل التسليم.', 'warning');
            return;
          }
        } else if (userAnswers[q.id] === undefined) {
          window.DSA.UI.toast('يرجى الإجابة عن جميع الأسئلة أولًا.', 'warning');
          return;
        }
      }

      const submitBtn = document.getElementById('submit-quiz-btn');
      submitBtn.disabled = true;
      const idleLabel = submitBtn.textContent;
      submitBtn.textContent = '⏳ جاري تصحيح الاختبار...';

      const gradeLocally = () => {
        let correctCount = 0;
        const details = questions.map((q, idx) => {
          let isCorrect = false;
          let studentText = '';
          let correctText = '';

          if (q.type === 'matching') {
            const pickedArr = userAnswers[q.id] || [];
            const pairs = q.pairs || [];
            isCorrect = pairs.every((p, i) => pickedArr[i] === p.correct);
            studentText = pairs.map((p, i) => `${p.left} ⬅ ${pickedArr[i] || '-'}`).join(' | ');
            correctText = pairs.map(p => `${p.left} ⬅ ${p.correct}`).join(' | ');
          } else {
            const picked = userAnswers[q.id];
            isCorrect = picked === Number(q.correct);
            studentText = (q.options || [])[picked] || '';
            correctText = (q.options || [])[Number(q.correct)] || '';
          }
          if (isCorrect) correctCount++;
          return {
            idx: idx + 1,
            qId: q.id,
            prompt: q.prompt,
            isCorrect,
            studentText,
            correctText,
            explanation: q.explanation || ''
          };
        });

        const score = Math.round((correctCount / questions.length) * 100);
        const passed = score >= Number(quiz.passingScore || 70);

        if (user.role === 'student') {
          const attemptRecord = {
            date: new Date().toISOString().slice(0, 16).replace('T', ' '),
            score,
            passed,
            correctCount,
            total: questions.length,
            answers: details.map(d => ({
              prompt: d.prompt,
              studentText: d.studentText,
              correctText: d.correctText,
              isCorrect: d.isCorrect
            }))
          };

          if (isFinal) {
            prog.finalExamAttempts = prog.finalExamAttempts || [];
            prog.finalExamAttempts.push(attemptRecord);
            if (!prog.finalExam || score >= prog.finalExam.score) {
              prog.finalExam = { date: attemptRecord.date, score, passed, answers: attemptRecord.answers };
            }
            if (passed) {
              const activeStations = Store.getAvailableStations(false);
              if (isPreview || activeStations.every(st => prog.passedStations.includes(st.id))) {
                window.DSA.Certificate.generateCertificateRecord(user, score);
              }
              window.DSA.Gamification.awardPointsAndStars(
                user,
                state.settings.pointsPerFinalPass || 250,
                state.settings.starsPerFinalPass || 10,
                'اجتياز الاختبار النهائي الشامل'
              );
            }
          } else {
            prog.quizAttempts[quizKey] = prog.quizAttempts[quizKey] || [];
            prog.quizAttempts[quizKey].push(attemptRecord);
            if (passed && !prog.passedStations.includes(quizKey)) {
              prog.passedStations.push(quizKey);
              window.DSA.Gamification.awardPointsAndStars(
                user,
                state.settings.pointsPerQuizPass || 100,
                state.settings.starsPerQuizPass || 5,
                `اجتياز ${quiz.title}`
              );
            } else if (passed) {
              window.DSA.Gamification.evaluateAllRewards(user, false);
            }
          }
          Store.save();
        }
        return { score, passed, correctCount, total: questions.length, details, newlyUnlocked: [] };
      };

      let outcome;
      try {
        if (user.role === 'admin') {
          outcome = gradeLocally();
        } else {
          outcome = await Store.performStudentAction('submit-quiz', { quizKey, userAnswers }, gradeLocally);
          if (outcome && Array.isArray(outcome.newlyUnlocked) && outcome.newlyUnlocked.length > 0) {
            outcome.newlyUnlocked.forEach(item => {
              if (item.kind === 'badge') {
                window.DSA.UI.toast(`🏅 مبارك! حصلت على شارة "${item.title}" ${item.icon || ''}`, 'reward');
              } else if (item.kind === 'challenge') {
                window.DSA.UI.toast(`🏆 أتممت تحدي "${item.title}"! (+${item.points} نقطة و ${item.stars} نجمة)`, 'reward');
              }
            });
          }
        }
      } catch (err) {
        submitBtn.disabled = false;
        submitBtn.textContent = idleLabel;
        const msg = (err && err.message) ? err.message : 'تعذر تصحيح وحفظ الاختبار على الخادم.';
        window.DSA.UI.toast(msg, 'danger');
        const resArea = document.getElementById('quiz-result-area');
        if (resArea) {
          resArea.innerHTML = `<div class="notice notice-danger"><span>⚠️</span><div>${window.DSA.UI.escHtml(msg)}</div></div>`;
        }
        return;
      }

      const { score, passed, correctCount, details } = outcome;
      if (passed) window.DSA.UI.launchConfetti();
      window.DSA.App.refreshTopbarStats();

      // Display detailed grading report
      const resArea = document.getElementById('quiz-result-area');
      resArea.innerHTML = `
        <div class="card" style="border:2px solid ${passed ? 'var(--success)' : 'var(--danger)'};">
          <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
            <div>
              <h2 style="margin:0 0 4px;color:${passed ? '#047857' : '#b91c1c'};">
                ${passed ? '🎉 مبارك! لقد اجتزت الاختبار بنجاح!' : '😔 لم تصل لدرجة النجاح المطلوبة بعد'}
              </h2>
              <p style="margin:0;color:var(--text-secondary);">
                النتيجة: <strong>${score}%</strong> (${correctCount} من ${questions.length} إجابات صحيحة) • المطلوب للنجاح: ${quiz.passingScore}%
              </p>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${isFinal && passed ? `<button type="button" class="btn btn-primary" onclick="window.DSA.App.navigate('certificate')">🎓 عرض وتحميل الشهادة</button>` : ''}
              ${!isFinal && passed ? `<button type="button" class="btn btn-turquoise" onclick="window.DSA.App.navigate('student-home')">🚀 الانتقال للمحطة التالية</button>` : ''}
              ${!passed ? `<button type="button" class="btn btn-warning" id="retry-quiz-btn">🔄 محاولة جديدة</button>` : ''}
            </div>
          </div>

          <h3 style="margin-bottom:12px;">📋 مراجعة الإجابات وشرح الأخطاء:</h3>
          ${details.map(d => `
            <div style="padding:14px;border-radius:10px;margin-bottom:10px;border:1px solid ${d.isCorrect ? '#a7f3d0' : '#fecaca'};background:${d.isCorrect ? '#ecfdf5' : '#fef2f2'};">
              <div style="font-weight:800;margin-bottom:6px;">
                ${d.isCorrect ? '✅' : '❌'} سؤال ${d.idx}: ${window.DSA.UI.escHtml(d.prompt)}
              </div>
              <div style="font-size:0.88rem;">
                <div><strong>إجابتك:</strong> ${window.DSA.UI.escHtml(d.studentText)}</div>
                ${!d.isCorrect ? `<div style="color:#047857;"><strong>الإجابة الصحيحة:</strong> ${window.DSA.UI.escHtml(d.correctText)}</div>` : ''}
                ${d.explanation ? `<div style="color:#475569;margin-top:4px;">💡 <em>${window.DSA.UI.escHtml(d.explanation)}</em></div>` : ''}
              </div>
            </div>
          `).join('')}
        </div>
      `;

      const retryBtn = document.getElementById('retry-quiz-btn');
      if (retryBtn) retryBtn.onclick = () => renderQuizRunner(container, quizKey);
      submitBtn.textContent = idleLabel;
      submitBtn.disabled = true;
      resArea.scrollIntoView({ behavior: 'smooth' });
    };
  }

  function renderQuestionCard(q, idx) {
    const esc = window.DSA.UI.escHtml;
    const typeBadge = q.typeLabel || q.type;
    let body = '';

    if (q.type === 'matching') {
      body = `
        <div class="matching-grid">
          ${(q.pairs || []).map((p, pIdx) => `
            <div class="matching-row">
              <strong>${esc(p.left)}</strong>
              <span>⬅</span>
              <select class="form-control" data-match-qid="${q.id}" data-pair-idx="${pIdx}">
                <option value="">-- اختر الوظيفة المناسبة --</option>
                ${(p.rightOptions || []).map(opt => `<option value="${esc(opt)}">${esc(opt)}</option>`).join('')}
              </select>
            </div>
          `).join('')}
        </div>
      `;
    } else {
      body = (q.options || []).map((opt, optIdx) => `
        <div class="quiz-option" data-qid="${q.id}" data-q-option="${optIdx}">
          <span class="badge badge-neutral">${optIdx + 1}</span>
          <span>${esc(opt)}</span>
        </div>
      `).join('');
    }

    return `
      <div class="quiz-question-card">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;gap:8px;">
          <span class="badge badge-purple">السؤال ${idx + 1}</span>
          <span class="badge badge-turquoise">${esc(typeBadge)}</span>
        </div>
        ${q.image ? `
          <div class="illustration-frame" style="margin-bottom:14px;">
            <img src="${esc(q.image)}" alt="صورة السؤال" style="max-height:240px;">
          </div>
        ` : ''}
        <h3 style="margin:0 0 14px;font-size:1.03rem;">${esc(q.prompt)}</h3>
        ${body}
      </div>
    `;
  }

  window.DSA.QuizEngine = {
    renderQuizRunner
  };
})();
