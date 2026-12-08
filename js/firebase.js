import { initializeApp, deleteApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { getAnalytics, isSupported as isAnalyticsSupported, logEvent } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-analytics.js";
import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
  getIdTokenResult
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import {
  getFirestore,
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  collection,
  getDocs,
  writeBatch
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

window.DSA = window.DSA || {};

const firebaseConfig = {
  apiKey: "AIzaSyD8HZ_dejdKnwLLs_55Io3njqYPWTuZCv8",
  authDomain: "digital-skills-academy-d7689.firebaseapp.com",
  projectId: "digital-skills-academy-d7689",
  storageBucket: "digital-skills-academy-d7689.firebasestorage.app",
  messagingSenderId: "194254638865",
  appId: "1:194254638865:web:8f7c12ff81a146240086b0",
  measurementId: "G-LJTBPJESCY"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
let analytics = null;

const persistenceReady = setPersistence(auth, browserLocalPersistence).catch(() => {});

isAnalyticsSupported()
  .then((supported) => {
    if (supported) {
      analytics = getAnalytics(app);
    }
  })
  .catch(() => {
    analytics = null;
  });

let authReadyResolved = false;
let resolveAuthReady;
const authReadyPromise = new Promise((resolve) => {
  resolveAuthReady = resolve;
});

onAuthStateChanged(
  auth,
  (user) => {
    if (!authReadyResolved) {
      authReadyResolved = true;
      resolveAuthReady(user);
    }
  },
  (err) => {
    console.error('Firebase auth state error:', err);
    if (!authReadyResolved) {
      authReadyResolved = true;
      resolveAuthReady(null);
    }
  }
);

async function waitForAuthReady(timeoutMs = 10000) {
  await Promise.race([
    persistenceReady,
    new Promise((resolve) => setTimeout(resolve, 3000))
  ]);
  return Promise.race([
    authReadyPromise,
    new Promise((_, reject) =>
      setTimeout(() => reject(new Error('انتهت مهلة انتظار Firebase Authentication.')), timeoutMs)
    )
  ]);
}

async function getUserAdminClaim(authUser, forceRefresh = false) {
  if (!authUser) return false;
  try {
    const tokenResult = await getIdTokenResult(authUser, forceRefresh);
    const claims = (tokenResult && tokenResult.claims) || {};
    return claims.admin === true || claims.role === 'admin';
  } catch (e) {
    return false;
  }
}

async function refreshAuthToken(authUser) {
  if (!authUser) return null;
  try {
    return await authUser.getIdToken(true);
  } catch (e) {
    return null;
  }
}

async function checkAdminRoleDoc(uid) {
  if (!uid) return false;
  try {
    const snap = await getDoc(doc(db, 'admins', uid));
    return snap.exists() && snap.data().active !== false;
  } catch (e) {
    return false;
  }
}

async function callApi(path, payload = {}) {
  const currentUser = auth.currentUser;
  if (!currentUser) {
    const err = new Error('يجب تسجيل الدخول أولًا.');
    err.code = 'UNAUTHENTICATED';
    throw err;
  }
  const token = await currentUser.getIdToken();
  const res = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`
    },
    body: JSON.stringify(payload)
  });
  let data = null;
  try {
    data = await res.json();
  } catch (e) {
    data = null;
  }
  if (!res.ok || !data || data.ok === false) {
    const err = new Error((data && data.message) || `فشل الطلب (${res.status})`);
    err.status = res.status;
    err.code = (data && data.code) || (res.status === 404 ? 'API_NOT_FOUND' : 'API_ERROR');
    throw err;
  }
  return data;
}

function getAuthErrorMessage(err) {
  const code = err && err.code ? err.code : '';
  switch (code) {
    case 'auth/invalid-credential':
    case 'auth/user-not-found':
    case 'auth/wrong-password':
      return 'البريد الإلكتروني أو كلمة المرور غير صحيحة.';
    case 'auth/email-already-in-use':
      return 'هذا البريد الإلكتروني مسجل بالفعل.';
    case 'auth/weak-password':
      return 'كلمة المرور ضعيفة، يجب أن تكون 6 أحرف على الأقل.';
    case 'auth/invalid-email':
      return 'صيغة البريد الإلكتروني غير صحيحة.';
    case 'auth/too-many-requests':
      return 'تم تجاوز عدد المحاولات المسموح بها، يرجى المحاولة لاحقًا.';
    case 'auth/network-request-failed':
      return 'تعذر الاتصال بالخادم، تحقق من اتصال الإنترنت.';
    case 'auth/user-disabled':
      return 'تم تعطيل هذا الحساب.';
    case 'auth/operation-not-allowed':
      return 'تسجيل الدخول بالبريد وكلمة المرور غير مفعّل في إعدادات Firebase Auth.';
    default:
      return (err && err.message) ? `حدث خطأ في المصادقة: ${err.message}` : 'حدث خطأ غير متوقع أثناء المصادقة.';
  }
}

function stripUndefined(value) {
  return JSON.parse(JSON.stringify(value));
}

function sanitizeUserForFirestore(userObj) {
  const copy = stripUndefined(userObj);
  delete copy.password;
  return copy;
}

async function signIn(email, password) {
  await persistenceReady;
  const cleanEmail = email.trim().toLowerCase();
  const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
  return { user: cred.user };
}

async function registerStudent({ name, email, password }) {
  await persistenceReady;
  const cleanEmail = email.trim().toLowerCase();
  const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
  if (name) {
    await updateProfile(cred.user, { displayName: name }).catch(() => {});
  }
  return cred.user;
}

async function sendPasswordReset(email) {
  await sendPasswordResetEmail(auth, email.trim().toLowerCase());
}

async function logout() {
  await signOut(auth);
}

async function createStudentAsAdmin({ email, password, name }) {
  const secondaryName = 'dsa-admin-worker-' + Date.now();
  const secondaryApp = initializeApp(firebaseConfig, secondaryName);
  const secondaryAuth = getAuth(secondaryApp);
  try {
    const cred = await createUserWithEmailAndPassword(secondaryAuth, email.trim().toLowerCase(), password);
    if (name) {
      await updateProfile(cred.user, { displayName: name }).catch(() => {});
    }
    const uid = cred.user.uid;
    await signOut(secondaryAuth).catch(() => {});
    return uid;
  } finally {
    await deleteApp(secondaryApp).catch(() => {});
  }
}

async function loadAcademyDocs() {
  const keys = ['settings', 'stations', 'lessons', 'quizzes', 'labTasks', 'gamification'];
  const snaps = await Promise.all(keys.map((k) => getDoc(doc(db, 'academy', k))));
  const result = {};
  let hasSettings = false;

  keys.forEach((k, idx) => {
    if (snaps[idx].exists()) {
      result[k] = snaps[idx].data();
      if (k === 'settings') hasSettings = true;
    }
  });

  return { exists: hasSettings, data: result };
}

async function seedAcademyDocs(initialState, includeSampleUsers = false) {
  const batch = writeBatch(db);
  batch.set(doc(db, 'academy', 'settings'), stripUndefined({
    version: initialState.version || 1,
    settings: initialState.settings
  }));
  batch.set(doc(db, 'academy', 'stations'), stripUndefined({
    items: initialState.stations
  }));
  batch.set(doc(db, 'academy', 'lessons'), stripUndefined({
    items: initialState.lessons
  }));
  batch.set(doc(db, 'academy', 'quizzes'), stripUndefined({
    data: initialState.quizzes
  }));
  batch.set(doc(db, 'academy', 'labTasks'), stripUndefined({
    items: initialState.labTasks
  }));
  batch.set(doc(db, 'academy', 'gamification'), stripUndefined({
    badges: initialState.badges,
    challenges: initialState.challenges
  }));

  if (includeSampleUsers && Array.isArray(initialState.users)) {
    initialState.users
      .filter((u) => u.id === 'stu-sara' || u.id === 'stu-omar')
      .forEach((u) => {
        batch.set(doc(db, 'users', u.id), sanitizeUserForFirestore(u));
        const p = u.progress || {};
        batch.set(doc(db, 'leaderboard', u.id), stripUndefined({
          id: u.id,
          name: u.name,
          points: Number(p.points || 0),
          stars: Number(p.stars || 0),
          badgesCount: Array.isArray(p.earnedBadges) ? p.earnedBadges.length : 0
        }));
      });
  }

  await batch.commit();
}

async function saveAcademyDoc(docId, payload) {
  await setDoc(doc(db, 'academy', docId), stripUndefined(payload));
}

async function loadUserDoc(uid) {
  const snap = await getDoc(doc(db, 'users', uid));
  return snap.exists() ? { id: snap.id, ...snap.data() } : null;
}

async function loadAllUsers() {
  const snap = await getDocs(collection(db, 'users'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function loadLeaderboardDocs() {
  const snap = await getDocs(collection(db, 'leaderboard'));
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

async function saveLeaderboardDoc(uid, entry) {
  await setDoc(doc(db, 'leaderboard', uid), stripUndefined(entry));
}

async function deleteLeaderboardDoc(uid) {
  await deleteDoc(doc(db, 'leaderboard', uid));
}

async function saveUserDoc(userObj) {
  const clean = sanitizeUserForFirestore(userObj);
  await setDoc(doc(db, 'users', clean.id), clean);
}

async function deleteUserDoc(uid) {
  await deleteDoc(doc(db, 'users', uid));
}

function logAnalyticsEvent(name, params = {}) {
  if (!analytics) return;
  try {
    logEvent(analytics, name, params);
  } catch (e) {
    // Ignore analytics errors (e.g. blocked by browser)
  }
}

window.DSA.Firebase = {
  app,
  auth,
  db,
  getAnalytics: () => analytics,
  waitForAuthReady,
  getUserAdminClaim,
  refreshAuthToken,
  checkAdminRoleDoc,
  callApi,
  getAuthErrorMessage,
  signIn,
  registerStudent,
  sendPasswordReset,
  logout,
  createStudentAsAdmin,
  loadAcademyDocs,
  seedAcademyDocs,
  saveAcademyDoc,
  loadUserDoc,
  loadAllUsers,
  loadLeaderboardDocs,
  saveLeaderboardDoc,
  deleteLeaderboardDoc,
  saveUserDoc,
  deleteUserDoc,
  logAnalyticsEvent
};
