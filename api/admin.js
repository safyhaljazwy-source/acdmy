const { verifyCaller, resolveIsAdmin, sendJson, readJsonBody } = require('./_firebase-admin');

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

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { ok: false, message: 'Method not allowed' });
  }

  const ctx = await verifyCaller(req);
  if (!ctx.ok) {
    return sendJson(res, ctx.status, { ok: false, code: ctx.code, message: ctx.message });
  }

  const isAdmin = await resolveIsAdmin(ctx);
  if (!isAdmin) {
    return sendJson(res, 403, {
      ok: false,
      code: 'FORBIDDEN',
      message: 'غير مصرح لك بتنفيذ وظائف الإدارة.'
    });
  }

  try {
    const body = await readJsonBody(req);
    const { action } = body;
    const { auth, db, decoded } = ctx;

    if (action === 'create-student') {
      const name = String(body.name || '').trim();
      const email = String(body.email || '').trim().toLowerCase();
      const password = String(body.password || '');
      const status = body.status === 'disabled' ? 'disabled' : 'active';

      if (!name || !email || password.length < 6) {
        return sendJson(res, 400, { ok: false, message: 'بيانات الطالب غير مكتملة أو كلمة المرور أقل من 6 أحرف.' });
      }

      const created = await auth.createUser({
        email,
        password,
        displayName: name,
        disabled: status === 'disabled'
      });

      const studentDoc = {
        id: created.uid,
        name,
        email,
        role: 'student',
        status,
        createdAt: new Date().toISOString().slice(0, 10),
        progress: buildEmptyProgress()
      };

      await db.collection('users').doc(created.uid).set(studentDoc);
      if (status !== 'disabled') {
        await db.collection('leaderboard').doc(created.uid).set({
          id: created.uid,
          name,
          points: 0,
          stars: 0,
          badgesCount: 0
        });
      }

      return sendJson(res, 200, { ok: true, student: studentDoc });
    }

    if (action === 'toggle-status') {
      const uid = String(body.uid || '').trim();
      const nextStatus = body.status === 'disabled' ? 'disabled' : 'active';
      if (!uid || uid === decoded.uid) {
        return sendJson(res, 400, { ok: false, message: 'معرّف الطالب غير صالح.' });
      }

      const targetRef = db.collection('users').doc(uid);
      const targetSnap = await targetRef.get();
      if (!targetSnap.exists) {
        return sendJson(res, 404, { ok: false, message: 'الطالب غير موجود في قاعدة البيانات.' });
      }
      const targetData = targetSnap.data();
      if (targetData.role === 'admin') {
        return sendJson(res, 403, { ok: false, message: 'لا يمكن تعطيل حساب أدمن من هذه العملية.' });
      }

      await targetRef.set({ status: nextStatus }, { merge: true });
      await auth.updateUser(uid, { disabled: nextStatus === 'disabled' }).catch(() => {});

      if (nextStatus === 'disabled') {
        await db.collection('leaderboard').doc(uid).delete().catch(() => {});
      } else {
        const p = targetData.progress || {};
        await db.collection('leaderboard').doc(uid).set({
          id: uid,
          name: targetData.name || targetData.email,
          points: Number(p.points || 0),
          stars: Number(p.stars || 0),
          badgesCount: Array.isArray(p.earnedBadges) ? p.earnedBadges.length : 0
        });
      }

      return sendJson(res, 200, { ok: true, uid, status: nextStatus });
    }

    if (action === 'delete-student') {
      const uid = String(body.uid || '').trim();
      if (!uid || uid === decoded.uid) {
        return sendJson(res, 400, { ok: false, message: 'معرّف الطالب غير صالح.' });
      }

      const targetRef = db.collection('users').doc(uid);
      const targetSnap = await targetRef.get();
      const adminRegSnap = await db.collection('admins').doc(uid).get();

      if (adminRegSnap.exists || (targetSnap.exists && targetSnap.data().role === 'admin')) {
        return sendJson(res, 403, { ok: false, message: 'لا يمكن حذف حساب أدمن.' });
      }

      let authUser = null;
      try {
        authUser = await auth.getUser(uid);
      } catch (e) {
        if (e.code !== 'auth/user-not-found') throw e;
      }

      if (authUser && authUser.customClaims && (authUser.customClaims.admin || authUser.customClaims.role === 'admin')) {
        return sendJson(res, 403, { ok: false, message: 'لا يمكن حذف حساب يملك صلاحيات أدمن.' });
      }

      if (authUser) {
        await auth.deleteUser(uid);
      }
      await targetRef.delete().catch(() => {});
      await db.collection('leaderboard').doc(uid).delete().catch(() => {});

      return sendJson(res, 200, {
        ok: true,
        uid,
        deletedAuth: Boolean(authUser),
        message: 'تم حذف حساب الطالب وبياناته نهائيًا من Firebase Auth و Firestore.'
      });
    }

    if (action === 'issue-certificate') {
      const uid = String(body.uid || '').trim();
      const customName = body.studentName ? String(body.studentName).trim() : '';
      if (!uid) {
        return sendJson(res, 400, { ok: false, message: 'معرّف الطالب مطلوب.' });
      }

      const targetRef = db.collection('users').doc(uid);
      const targetSnap = await targetRef.get();
      if (!targetSnap.exists) {
        return sendJson(res, 404, { ok: false, message: 'الطالب غير موجود.' });
      }
      const stu = targetSnap.data();
      if (stu.role !== 'student') {
        return sendJson(res, 400, { ok: false, message: 'الشهادات مخصصة للطلاب فقط.' });
      }

      const stationsSnap = await db.collection('academy').doc('stations').get();
      const stations = (stationsSnap.exists && Array.isArray(stationsSnap.data().items))
        ? stationsSnap.data().items.filter((st) => st.availableForStudents !== false)
        : [];
      const prog = stu.progress || buildEmptyProgress();
      const passedStations = Array.isArray(prog.passedStations) ? prog.passedStations : [];
      const allStationsPassed = stations.length > 0 && stations.every((st) => passedStations.includes(st.id));

      if (!allStationsPassed || !prog.finalExam || !prog.finalExam.passed) {
        return sendJson(res, 400, {
          ok: false,
          message: 'لا يمكن إصدار الشهادة لأن الطالب لم يكمل جميع المحطات أو لم يجتز الاختبار النهائي بعد.'
        });
      }

      const finalName = customName || stu.name;
      const existingCert = prog.certificate;
      const cert = existingCert
        ? {
            ...existingCert,
            studentName: finalName,
            finalScore: Math.max(Number(existingCert.finalScore || 0), Number(prog.finalExam.score || 0))
          }
        : {
            id: 'DSA-' + new Date().getFullYear() + '-' + String(Math.floor(1000 + Math.random() * 9000)),
            studentName: finalName,
            issuedDate: new Date().toISOString().slice(0, 10),
            finalScore: Number(prog.finalExam.score || 0)
          };

      prog.certificate = cert;
      await targetRef.set({ name: finalName, progress: prog }, { merge: true });
      return sendJson(res, 200, { ok: true, certificate: cert });
    }

    return sendJson(res, 400, { ok: false, message: 'إجراء إداري غير معروف.' });
  } catch (err) {
    console.error('admin api error:', err);
    return sendJson(res, 500, {
      ok: false,
      code: err.code || 'ADMIN_ACTION_FAILED',
      message: err.message || 'حدث خطأ أثناء تنفيذ العملية الإدارية.'
    });
  }
};
