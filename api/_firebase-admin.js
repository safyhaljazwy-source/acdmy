const admin = require('firebase-admin');

function getServiceAccount() {
  const raw = process.env.FIREBASE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw);
    if (parsed.private_key && typeof parsed.private_key === 'string') {
      parsed.private_key = parsed.private_key.replace(/\\n/g, '\n');
    }
    return parsed;
  } catch (e) {
    console.error('Invalid FIREBASE_SERVICE_ACCOUNT_JSON:', e.message);
    return null;
  }
}

function initFirebaseAdmin() {
  if (admin.apps && admin.apps.length > 0) {
    return admin.app();
  }
  const sa = getServiceAccount();
  if (!sa) {
    return null;
  }
  return admin.initializeApp({
    credential: admin.credential.cert(sa),
    projectId: sa.project_id || 'digital-skills-academy-d7689'
  });
}

function getConfiguredAdminUids() {
  const raw = process.env.ADMIN_UIDS || '';
  return new Set(
    raw
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean)
  );
}

async function verifyCaller(req) {
  const app = initFirebaseAdmin();
  if (!app) {
    return {
      ok: false,
      status: 503,
      code: 'SERVER_NOT_CONFIGURED',
      message: 'إعدادات الخادم السحابي (FIREBASE_SERVICE_ACCOUNT_JSON) غير مضافة في Vercel بعد.'
    };
  }

  const authHeader = req.headers.authorization || req.headers.Authorization || '';
  const match = authHeader.match(/^Bearer\s+(.+)$/i);
  if (!match) {
    return {
      ok: false,
      status: 401,
      code: 'UNAUTHORIZED',
      message: 'مطلوب رمز مصادقة صالح من Firebase Authentication.'
    };
  }

  try {
    const decoded = await admin.auth().verifyIdToken(match[1], true);
    return { ok: true, decoded, auth: admin.auth(), db: admin.firestore() };
  } catch (err) {
    return {
      ok: false,
      status: 401,
      code: 'INVALID_TOKEN',
      message: 'انتهت صلاحية الجلسة أو رمز التحقق غير صالح.'
    };
  }
}

async function resolveIsAdmin(ctx) {
  const { decoded, db } = ctx;
  const uid = decoded.uid;

  if (decoded.admin === true || decoded.role === 'admin') {
    return true;
  }

  const envUids = getConfiguredAdminUids();
  if (envUids.has(uid)) {
    return true;
  }

  const adminDoc = await db.collection('admins').doc(uid).get();
  if (adminDoc.exists && adminDoc.data().active !== false) {
    return true;
  }

  const userDoc = await db.collection('users').doc(uid).get();
  if (userDoc.exists && userDoc.data().role === 'admin') {
    return true;
  }

  return false;
}

function sendJson(res, status, payload) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(payload));
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') {
    return req.body;
  }
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 2 * 1024 * 1024) {
        reject(new Error('Body too large'));
      }
    });
    req.on('end', () => {
      if (!raw) return resolve({});
      try {
        resolve(JSON.parse(raw));
      } catch (e) {
        reject(new Error('Invalid JSON'));
      }
    });
    req.on('error', reject);
  });
}

module.exports = {
  admin,
  initFirebaseAdmin,
  verifyCaller,
  resolveIsAdmin,
  sendJson,
  readJsonBody
};
