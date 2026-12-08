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

  try {
    const body = await readJsonBody(req);
    const { decoded, auth, db } = ctx;
    const uid = decoded.uid;
    const isAdmin = await resolveIsAdmin(ctx);

    const userRef = db.collection('users').doc(uid);
    const userSnap = await userRef.get();
    const authUser = await auth.getUser(uid);
    const email = (authUser.email || decoded.email || '').toLowerCase();

    let userData;
    if (!userSnap.exists) {
      userData = {
        id: uid,
        name: (body && body.name) || authUser.displayName || email.split('@')[0] || 'مستخدم',
        email,
        role: isAdmin ? 'admin' : 'student',
        status: 'active',
        createdAt: new Date().toISOString().slice(0, 10)
      };
      if (!isAdmin) {
        userData.progress = buildEmptyProgress();
      }
      await userRef.set(userData);
    } else {
      userData = { id: uid, ...userSnap.data() };
      if (isAdmin && userData.role !== 'admin') {
        userData.role = 'admin';
        userData.status = userData.status || 'active';
        await userRef.set({ role: 'admin', status: userData.status }, { merge: true });
      }
    }

    if (isAdmin) {
      const currentClaims = authUser.customClaims || {};
      if (currentClaims.admin !== true || currentClaims.role !== 'admin') {
        await auth.setCustomUserClaims(uid, { ...currentClaims, admin: true, role: 'admin' });
      }
      const adminRegRef = db.collection('admins').doc(uid);
      const adminRegSnap = await adminRegRef.get();
      if (!adminRegSnap.exists) {
        await adminRegRef.set({
          uid,
          email,
          role: 'admin',
          active: true,
          syncedAt: new Date().toISOString()
        });
      }
    } else if (userData.role === 'student' && userData.status !== 'disabled') {
      const p = userData.progress || buildEmptyProgress();
      await db.collection('leaderboard').doc(uid).set({
        id: uid,
        name: userData.name || email.split('@')[0],
        points: Number(p.points || 0),
        stars: Number(p.stars || 0),
        badgesCount: Array.isArray(p.earnedBadges) ? p.earnedBadges.length : 0
      }, { merge: true });
    }

    return sendJson(res, 200, {
      ok: true,
      isAdmin,
      role: isAdmin ? 'admin' : userData.role,
      user: userData
    });
  } catch (err) {
    console.error('auth-session error:', err);
    return sendJson(res, 500, {
      ok: false,
      code: 'SESSION_SYNC_FAILED',
      message: 'تعذر التحقق من الجلسة على الخادم.'
    });
  }
};
