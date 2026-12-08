const { verifyCaller, sendJson, readJsonBody } = require('./_firebase-admin');

function buildEmptyProgress() {
  return {
    completedLessons: [],
    miniQuizScores: {},
    completedLabs: [],
    quizAttempts: {},
    passedStations: [],
    points: 0,
    stars: 0,
    earnedBadges: [],
    completedChallenges: [],
    finalExam: null,
    finalExamAttempts: [],
    certificate: null
  };
}

function normalizeProgress(p) {
  const base = buildEmptyProgress();
  const src = p || {};
  return {
    completedLessons: Array.isArray(src.completedLessons) ? [...src.completedLessons] : [],
    miniQuizScores: src.miniQuizScores && typeof src.miniQuizScores === 'object' ? { ...src.miniQuizScores } : {},
    completedLabs: Array.isArray(src.completedLabs) ? [...src.completedLabs] : [],
    quizAttempts: src.quizAttempts && typeof src.quizAttempts === 'object' ? { ...src.quizAttempts } : {},
    passedStations: Array.isArray(src.passedStations) ? [...src.passedStations] : [],
    points: Number(src.points || 0),
    stars: Number(src.stars || 0),
    earnedBadges: Array.isArray(src.earnedBadges) ? [...src.earnedBadges] : [],
    completedChallenges: Array.isArray(src.completedChallenges) ? [...src.completedChallenges] : [],
    finalExam: src.finalExam || null,
    finalExamAttempts: Array.isArray(src.finalExamAttempts) ? [...src.finalExamAttempts] : [],
    certificate: src.certificate || null
  };
}

function isStationUnlockedForStudent(stations, prog, stationId) {
  const activeStations = [...stations]
    .filter((st) => st.availableForStudents !== false)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
  const idx = activeStations.findIndex((st) => st.id === stationId);
  if (idx < 0) return false;
  if (idx === 0 || activeStations[idx].unlockedByDefault) return true;
  const prev = activeStations[idx - 1];
  return prog.passedStations.includes(prev.id);
}

function evaluateRewardsServer(prog, gamification) {
  const newlyUnlocked = [];
  const challenges = (gamification && Array.isArray(gamification.challenges)) ? gamification.challenges : [];
  const badges = (gamification && Array.isArray(gamification.badges)) ? gamification.badges : [];

  challenges.forEach((ch) => {
    if (!ch.active || prog.completedChallenges.includes(ch.id)) return;
    let achieved = false;
    if (ch.type === 'lessons_count') {
      achieved = prog.completedLessons.length >= Number(ch.target);
    } else if (ch.type === 'lab_id') {
      achieved = prog.completedLabs.includes(ch.target);
    } else if (ch.type === 'high_score') {
      const allScores = Object.values(prog.quizAttempts || {}).flat().map((a) => Number(a.score || 0));
      if (prog.finalExam) allScores.push(Number(prog.finalExam.score || 0));
      achieved = allScores.some((sc) => sc >= Number(ch.target));
    } else if (ch.type === 'stations_passed') {
      achieved = prog.passedStations.length >= Number(ch.target);
    }
    if (achieved) {
      prog.completedChallenges.push(ch.id);
      prog.points += Number(ch.bonusPoints || 0);
      prog.stars += Number(ch.bonusStars || 0);
      newlyUnlocked.push({ kind: 'challenge', title: ch.title, points: ch.bonusPoints, stars: ch.bonusStars });
    }
  });

  badges.forEach((b) => {
    if (prog.earnedBadges.includes(b.id)) return;
    let earned = false;
    if (b.rule && b.rule.startsWith('pass_')) {
      const target = b.rule.replace('pass_', '');
      if (target === 'final') {
        earned = Boolean(prog.finalExam && prog.finalExam.passed);
      } else {
        earned = prog.passedStations.includes(target);
      }
    } else if (b.rule === 'labs_3') {
      earned = prog.completedLabs.length >= 3;
    } else if (b.rule === 'challenges_2') {
      earned = prog.completedChallenges.length >= 2;
    } else if (b.rule === 'points_500') {
      earned = prog.points >= 500;
    }
    if (earned) {
      prog.earnedBadges.push(b.id);
      newlyUnlocked.push({ kind: 'badge', title: b.title, icon: b.icon });
    }
  });

  return newlyUnlocked;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, message: 'Method not allowed' });
  }

  const ctx = await verifyCaller(req);
  if (!ctx.ok) {
    return sendJson(res, ctx.status, { ok: false, code: ctx.code, message: ctx.message });
  }

  try {
    const body = await readJsonBody(req);
    const { action } = body;
    const { decoded, db } = ctx;
    const uid = decoded.uid;

    const userRef = db.collection('users').doc(uid);
    const userSnap = await userRef.get();
    if (!userSnap.exists) {
      return sendJson(res, 404, { ok: false, message: 'حساب الطالب غير موجود في قاعدة البيانات.' });
    }

    const userDoc = userSnap.data();
    if (userDoc.status === 'disabled') {
      return sendJson(res, 403, { ok: false, message: 'تم تعطيل هذا الحساب من قِبل الإدارة.' });
    }
    if (userDoc.role !== 'student') {
      return sendJson(res, 403, { ok: false, message: 'هذه العملية مخصصة لحسابات الطلاب فقط.' });
    }

    const [settingsSnap, stationsSnap, lessonsSnap, quizzesSnap, labsSnap, gamSnap] = await Promise.all([
      db.collection('academy').doc('settings').get(),
      db.collection('academy').doc('stations').get(),
      db.collection('academy').doc('lessons').get(),
      db.collection('academy').doc('quizzes').get(),
      db.collection('academy').doc('labTasks').get(),
      db.collection('academy').doc('gamification').get()
    ]);

    if (!settingsSnap.exists || !stationsSnap.exists || !lessonsSnap.exists || !quizzesSnap.exists) {
      return sendJson(res, 409, {
        ok: false,
        code: 'ACADEMY_NOT_SEEDED',
        message: 'لم تتم تهيئة بيانات المناهج على Firestore بعد. يجب دخول الأدمن أولًا لمزامنة المناهج.'
      });
    }

    const settings = (settingsSnap.data().settings) || {};
    const stations = (stationsSnap.data().items) || [];
    const lessons = (lessonsSnap.data().items) || [];
    const quizzes = (quizzesSnap.data().data) || {};
    const labTasks = (labsSnap.exists && labsSnap.data().items) ? labsSnap.data().items : [];
    const gamification = gamSnap.exists ? gamSnap.data() : { badges: [], challenges: [] };

    const prog = normalizeProgress(userDoc.progress);
    let resultPayload = {};

    if (action === 'complete-lesson') {
      const lessonId = String(body.lessonId || '');
      const lesson = lessons.find((l) => l.id === lessonId);
      if (!lesson) {
        return sendJson(res, 404, { ok: false, message: 'الدرس غير موجود.' });
      }
      if (!isStationUnlockedForStudent(stations, prog, lesson.stationId)) {
        return sendJson(res, 403, { ok: false, message: 'هذه المحطة مقفولة حاليًا.' });
      }
      let awarded = false;
      let newlyUnlocked = [];
      if (!prog.completedLessons.includes(lessonId)) {
        prog.completedLessons.push(lessonId);
        const pts = Number(settings.pointsPerLesson || 25);
        const strs = Number(settings.starsPerLesson || 1);
        prog.points += pts;
        prog.stars += strs;
        newlyUnlocked = evaluateRewardsServer(prog, gamification);
        awarded = true;
      }
      resultPayload = { awarded, newlyUnlocked };
    } else if (action === 'mini-quiz') {
      const lessonId = String(body.lessonId || '');
      const answers = Array.isArray(body.answers) ? body.answers : [];
      const lesson = lessons.find((l) => l.id === lessonId);
      if (!lesson || !Array.isArray(lesson.miniQuiz) || !lesson.miniQuiz.length) {
        return sendJson(res, 404, { ok: false, message: 'الاختبار القصير غير موجود.' });
      }
      let correct = 0;
      lesson.miniQuiz.forEach((mq, idx) => {
        if (Number(answers[idx]) === Number(mq.answer)) correct++;
      });
      const pct = Math.round((correct / lesson.miniQuiz.length) * 100);
      prog.miniQuizScores[lessonId] = pct;
      resultPayload = { correct, total: lesson.miniQuiz.length, percent: pct };
    } else if (action === 'complete-lab') {
      const taskId = String(body.taskId || '');
      const task = labTasks.find((t) => t.id === taskId);
      if (!task) {
        return sendJson(res, 404, { ok: false, message: 'مهمة المعمل الرقمي غير موجودة.' });
      }
      let awarded = false;
      let newlyUnlocked = [];
      if (!prog.completedLabs.includes(taskId)) {
        prog.completedLabs.push(taskId);
        prog.points += Number(task.pointsReward || 60);
        prog.stars += Number(task.starsReward || 3);
        newlyUnlocked = evaluateRewardsServer(prog, gamification);
        awarded = true;
      }
      resultPayload = { awarded, newlyUnlocked };
    } else if (action === 'submit-quiz') {
      const quizKey = String(body.quizKey || '');
      const userAnswers = body.userAnswers && typeof body.userAnswers === 'object' ? body.userAnswers : {};
      const quiz = quizzes[quizKey];
      if (!quiz || !Array.isArray(quiz.questions) || !quiz.questions.length) {
        return sendJson(res, 404, { ok: false, message: 'الاختبار غير موجود.' });
      }

      const isFinal = quizKey === 'final';
      const activeStations = stations.filter((st) => st.availableForStudents !== false);

      if (isFinal) {
        const allPassed = activeStations.length > 0 && activeStations.every((st) => prog.passedStations.includes(st.id));
        if (!allPassed) {
          return sendJson(res, 403, { ok: false, message: 'يجب اجتياز جميع المحطات المتاحة قبل دخول الاختبار النهائي.' });
        }
      } else if (!isStationUnlockedForStudent(stations, prog, quizKey)) {
        return sendJson(res, 403, { ok: false, message: 'هذه المحطة مقفولة حاليًا.' });
      }

      const attemptsList = isFinal ? prog.finalExamAttempts : (prog.quizAttempts[quizKey] || []);
      const maxAttempts = Number(quiz.maxAttempts || 5);
      if (attemptsList.length >= maxAttempts) {
        return sendJson(res, 403, { ok: false, message: 'تم استنفاد الحد الأقصى لمحاولات هذا الاختبار.' });
      }

      const questions = quiz.questions;
      for (const q of questions) {
        if (q.type === 'matching') {
          const arr = userAnswers[q.id];
          if (!Array.isArray(arr) || arr.length < (q.pairs || []).length || arr.some((v) => !v)) {
            return sendJson(res, 400, { ok: false, message: 'يرجى إكمال جميع اختيارات التوصيل قبل التسليم.' });
          }
        } else if (userAnswers[q.id] === undefined || userAnswers[q.id] === null) {
          return sendJson(res, 400, { ok: false, message: 'يرجى الإجابة عن جميع الأسئلة أولًا.' });
        }
      }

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
          correctText = pairs.map((p) => `${p.left} ⬅ ${p.correct}`).join(' | ');
        } else {
          const picked = Number(userAnswers[q.id]);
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
      const attemptRecord = {
        date: new Date().toISOString().slice(0, 16).replace('T', ' '),
        score,
        passed,
        correctCount,
        total: questions.length,
        answers: details.map((d) => ({
          prompt: d.prompt,
          studentText: d.studentText,
          correctText: d.correctText,
          isCorrect: d.isCorrect
        }))
      };

      let newlyUnlocked = [];
      if (isFinal) {
        prog.finalExamAttempts.push(attemptRecord);
        if (!prog.finalExam || score >= Number(prog.finalExam.score || 0)) {
          prog.finalExam = { date: attemptRecord.date, score, passed, answers: attemptRecord.answers };
        }
        if (passed) {
          const allPassedNow = activeStations.every((st) => prog.passedStations.includes(st.id));
          if (allPassedNow) {
            if (!prog.certificate) {
              prog.certificate = {
                id: 'DSA-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
                studentName: userDoc.name,
                issuedDate: new Date().toISOString().slice(0, 10),
                finalScore: score
              };
            } else if (score > Number(prog.certificate.finalScore || 0)) {
              prog.certificate.finalScore = score;
            }
          }
          prog.points += Number(settings.pointsPerFinalPass || 250);
          prog.stars += Number(settings.starsPerFinalPass || 10);
          newlyUnlocked = evaluateRewardsServer(prog, gamification);
        }
      } else {
        prog.quizAttempts[quizKey] = prog.quizAttempts[quizKey] || [];
        prog.quizAttempts[quizKey].push(attemptRecord);
        if (passed && !prog.passedStations.includes(quizKey)) {
          prog.passedStations.push(quizKey);
          prog.points += Number(settings.pointsPerQuizPass || 100);
          prog.stars += Number(settings.starsPerQuizPass || 5);
        }
        if (passed) {
          newlyUnlocked = evaluateRewardsServer(prog, gamification);
        }
      }

      resultPayload = {
        score,
        passed,
        correctCount,
        total: questions.length,
        details,
        attemptRecord,
        newlyUnlocked
      };
    } else {
      return sendJson(res, 400, { ok: false, message: 'إجراء غير معروف.' });
    }

    await userRef.set({ progress: prog }, { merge: true });
    await db.collection('leaderboard').doc(uid).set({
      id: uid,
      name: userDoc.name || userDoc.email,
      points: prog.points,
      stars: prog.stars,
      badgesCount: prog.earnedBadges.length
    }, { merge: true });

    return sendJson(res, 200, {
      ok: true,
      progress: prog,
      ...resultPayload
    });
  } catch (err) {
    console.error('student-action error:', err);
    return sendJson(res, 500, {
      ok: false,
      code: 'STUDENT_ACTION_FAILED',
      message: 'تعذر حفظ تقدم الطالب على الخادم.'
    });
  }
};
