window.DSA = window.DSA || {};

(function () {
  const STORAGE_KEY = 'dsa_academy_state_v1';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function buildInitialState() {
    const wordLessons = window.DSA.DATA.wordLessons || [];
    const pptLessons = window.DSA.DATA.pptLessons || [];
    const excelLessons = window.DSA.DATA.excelLessons || [];
    const accessLessons = window.DSA.DATA.accessLessons || [];
    const windowsLessons = window.DSA.DATA.windowsLessons || [];

    return {
      version: 1,
      settings: {
        academyNameAr: 'أكاديمية المهارات الرقمية',
        academyNameEn: 'Digital Skills Academy',
        ownerName: 'Safia Aljazwi',
        ownerMajor: 'Safia Aljazwi',
        pointsPerLesson: 25,
        starsPerLesson: 1,
        pointsPerQuizPass: 100,
        starsPerQuizPass: 5,
        pointsPerFinalPass: 250,
        starsPerFinalPass: 10
      },
      stations: [
        {
          id: 'word',
          order: 1,
          title: 'المحطة الأولى: Microsoft Word',
          shortTitle: 'Microsoft Word',
          subtitle: 'إعداد المستندات والأبحاث الاحترافية وتنسيق النصوص والفهارس',
          color: '#2b579a',
          softColor: '#e8f0fe',
          icon: 'assets/icons/word.svg',
          projectTitle: 'المشروع العملي: إنشاء بحث متكامل ومنسق',
          projectDesc: 'صفحة غلاف، فهرس تلقائي، جداول، صور بالتفاف مربع، ترقيم صفحات، وعلامة مائية.',
          unlockedByDefault: true,
          availableForStudents: true
        },
        {
          id: 'powerpoint',
          order: 2,
          title: 'المحطة الثانية: Microsoft PowerPoint',
          shortTitle: 'Microsoft PowerPoint',
          subtitle: 'تصميم العروض التقديمية الجذابة والانتقالات والحركات والوسائط',
          color: '#d24726',
          softColor: '#fdeee9',
          icon: 'assets/icons/powerpoint.svg',
          projectTitle: 'المشروع العملي: إنشاء عرض تقديمي من 5 شرائح أو أكثر',
          projectDesc: 'عرض تقديمي متكامل بتصميم موحد وأيقونات ومخطط وانتقالات وحركات.',
          unlockedByDefault: false,
          availableForStudents: true
        },
        {
          id: 'excel',
          order: 3,
          title: 'المحطة الثالثة: Microsoft Excel',
          shortTitle: 'Microsoft Excel',
          subtitle: 'الجداول الحسابية والدوال الأساسية والشرطية والبحث والرسوم البيانية',
          color: '#217346',
          softColor: '#e7f5ed',
          icon: 'assets/icons/excel.svg',
          projectTitle: 'المشروع العملي: إنشاء كشف درجات تلقائي',
          projectDesc: 'كشف درجات يحسب المجموع والمتوسط والتقدير تلقائيًا بدوال SUM و AVERAGE و IF.',
          unlockedByDefault: false,
          availableForStudents: true
        },
        {
          id: 'access',
          order: 4,
          title: 'المحطة الرابعة: Microsoft Access',
          shortTitle: 'Microsoft Access',
          subtitle: 'تصميم قواعد البيانات والجداول والعلاقات والاستعلامات والنماذج والتقارير',
          color: '#a4373a',
          softColor: '#fbeaea',
          icon: 'assets/icons/access.svg',
          projectTitle: 'المشروع العملي: إنشاء قاعدة بيانات للطلاب',
          projectDesc: 'جدول طلاب بمفتاح أساسي، علاقة مع الدرجات، استعلام تصفية، ونموذج وتقرير.',
          unlockedByDefault: false,
          availableForStudents: true
        },
        {
          id: 'windows',
          order: 5,
          title: 'المحطة الخامسة: مهارات الكمبيوتر واختصارات Windows',
          shortTitle: 'Windows & Shortcuts',
          subtitle: 'إدارة الملفات واحتراف الاختصارات الأساسية والمتقدمة لرفع الإنتاجية',
          color: '#0078d4',
          softColor: '#eaf4fd',
          icon: 'assets/icons/windows.svg',
          projectTitle: 'التطبيق العملي: تحدي سرعة اختصارات Windows',
          projectDesc: 'تنفيذ 12+ اختصارًا أساسيًا ومتقدمًا في سيناريوهات العمل اليومية.',
          unlockedByDefault: false,
          availableForStudents: true
        }
      ],
      lessons: [
        ...deepClone(wordLessons),
        ...deepClone(pptLessons),
        ...deepClone(excelLessons),
        ...deepClone(accessLessons),
        ...deepClone(windowsLessons)
      ],
      quizzes: deepClone(window.DSA.DATA.defaultQuizzes),
      labTasks: deepClone(window.DSA.DATA.labTasks),
      badges: [
        { id: 'badge-word', title: 'خبير Word', icon: '📘', desc: 'اجتياز اختبار محطة Microsoft Word بنجاح', rule: 'pass_word', color: '#2b579a' },
        { id: 'badge-ppt', title: 'مبدع PowerPoint', icon: '📙', desc: 'اجتياز اختبار محطة Microsoft PowerPoint بنجاح', rule: 'pass_powerpoint', color: '#d24726' },
        { id: 'badge-excel', title: 'بطل Excel', icon: '📗', desc: 'اجتياز اختبار محطة Microsoft Excel بنجاح', rule: 'pass_excel', color: '#217346' },
        { id: 'badge-access', title: 'محترف Access', icon: '📕', desc: 'اجتياز اختبار محطة Microsoft Access بنجاح', rule: 'pass_access', color: '#a4373a' },
        { id: 'badge-windows', title: 'نجم Windows', icon: '💻', desc: 'اجتياز اختبار محطة مهارات Windows بنجاح', rule: 'pass_windows', color: '#0078d4' },
        { id: 'badge-lab', title: 'مهندس المعمل الرقمي', icon: '🧪', desc: 'إتمام 3 مهام تطبيقية في المعمل الرقمي', rule: 'labs_3', color: '#06b6d4' },
        { id: 'badge-challenge', title: 'بطل التحديات', icon: '🏆', desc: 'إتمام تحديين من تحديات الأكاديمية', rule: 'challenges_2', color: '#f59e0b' },
        { id: 'badge-grad', title: 'محترف رقمي معتمد', icon: '🎓', desc: 'اجتياز الاختبار النهائي الشامل ونيل الشهادة', rule: 'pass_final', color: '#6c3ce9' }
      ],
      challenges: [
        {
          id: 'ch-1',
          title: 'تحدي الانطلاقة السريعة',
          desc: 'أكمل أول 3 دروس في الأكاديمية لتحصل على دفعة نقاط إضافية!',
          type: 'lessons_count',
          target: 3,
          bonusPoints: 75,
          bonusStars: 3,
          active: true
        },
        {
          id: 'ch-2',
          title: 'تحدي معادلات Excel الذكية',
          desc: 'نفّذ مهمة كشف الدرجات التفاعلي في المعمل الرقمي (Excel Lab) بنجاح.',
          type: 'lab_id',
          target: 'lab-excel',
          bonusPoints: 100,
          bonusStars: 4,
          active: true
        },
        {
          id: 'ch-3',
          title: 'مسابقة التفوق (90% فأعلى)',
          desc: 'احصل على 90% فأعلى في أي اختبار محطة لتنال مكافأة التفوق.',
          type: 'high_score',
          target: 90,
          bonusPoints: 120,
          bonusStars: 5,
          active: true
        },
        {
          id: 'ch-4',
          title: 'تحدي المحطات الخمس',
          desc: 'افتح واجتز جميع المحطات التعليمية الخمس استعدادًا للاختبار النهائي.',
          type: 'stations_passed',
          target: 5,
          bonusPoints: 200,
          bonusStars: 8,
          active: true
        }
      ],
      users: [
        {
          id: 'stu-sara',
          name: 'سارة عبد الرحمن',
          email: 'sara@dsa.edu',
          role: 'student',
          status: 'active',
          createdAt: '2026-09-15',
          progress: {
            completedLessons: ['word-1', 'word-2', 'word-3', 'word-4', 'word-5', 'ppt-1', 'ppt-2', 'ppt-3', 'ppt-4', 'excel-1', 'excel-2'],
            miniQuizScores: { 'word-1': 100, 'word-2': 100, 'word-3': 100, 'word-4': 100, 'word-5': 100 },
            completedLabs: ['lab-word', 'lab-ppt'],
            quizAttempts: {
              word: [{ date: '2026-10-12', score: 92, passed: true, answers: [] }],
              powerpoint: [{ date: '2026-10-20', score: 88, passed: true, answers: [] }]
            },
            passedStations: ['word', 'powerpoint'],
            points: 720,
            stars: 24,
            earnedBadges: ['badge-word', 'badge-ppt'],
            completedChallenges: ['ch-1', 'ch-3'],
            finalExam: null,
            finalExamAttempts: [],
            certificate: null
          }
        },
        {
          id: 'stu-omar',
          name: 'عمر خالد المنصور',
          email: 'omar@dsa.edu',
          role: 'student',
          status: 'active',
          createdAt: '2026-09-10',
          progress: {
            completedLessons: ['word-1', 'word-2', 'word-3', 'word-4', 'word-5', 'ppt-1', 'ppt-2', 'ppt-3', 'ppt-4', 'excel-1', 'excel-2', 'excel-3', 'excel-4', 'excel-5', 'access-1', 'access-2', 'access-3', 'access-4', 'win-1', 'win-2', 'win-3'],
            miniQuizScores: {},
            completedLabs: ['lab-word', 'lab-ppt', 'lab-excel', 'lab-access', 'lab-windows'],
            quizAttempts: {
              word: [{ date: '2026-09-25', score: 95, passed: true, answers: [] }],
              powerpoint: [{ date: '2026-10-01', score: 90, passed: true, answers: [] }],
              excel: [{ date: '2026-10-10', score: 94, passed: true, answers: [] }],
              access: [{ date: '2026-10-18', score: 89, passed: true, answers: [] }],
              windows: [{ date: '2026-10-24', score: 96, passed: true, answers: [] }]
            },
            passedStations: ['word', 'powerpoint', 'excel', 'access', 'windows'],
            points: 1480,
            stars: 49,
            earnedBadges: ['badge-word', 'badge-ppt', 'badge-excel', 'badge-access', 'badge-windows', 'badge-lab', 'badge-challenge', 'badge-grad'],
            completedChallenges: ['ch-1', 'ch-2', 'ch-3', 'ch-4'],
            finalExam: { date: '2026-10-28', score: 94, passed: true, answers: [] },
            finalExamAttempts: [{ date: '2026-10-28', score: 94, passed: true, answers: [] }],
            certificate: {
              id: 'DSA-2026-9042',
              studentName: 'عمر خالد المنصور',
              issuedDate: '2026-10-28',
              finalScore: 94
            }
          }
        }
      ],
      leaderboard: [],
      sessionUserId: null
    };
  }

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

  function buildDemoStudentProgress() {
    return {
      completedLessons: ['word-1', 'word-2'],
      miniQuizScores: { 'word-1': 100, 'word-2': 100 },
      completedLabs: [],
      quizAttempts: {},
      passedStations: [],
      points: 90,
      stars: 3,
      earnedBadges: [],
      completedChallenges: [],
      finalExam: null,
      finalExamAttempts: [],
      certificate: null
    };
  }

  let state = null;
  let studentPreviewUser = null;
  let lastSyncedSnapshot = {
    settings: null,
    stations: null,
    lessons: null,
    quizzes: null,
    labTasks: null,
    gamification: null,
    users: {}
  };
  let pendingMicrotaskSave = null;
  let syncQueue = Promise.resolve();

  function captureSnapshot(s) {
    const usersSnap = {};
    (s.users || []).forEach(u => {
      const clean = deepClone(u);
      delete clean.password;
      usersSnap[u.id] = JSON.stringify(clean);
    });
    lastSyncedSnapshot = {
      settings: JSON.stringify({ version: s.version || 1, settings: s.settings }),
      stations: JSON.stringify({ items: s.stations }),
      lessons: JSON.stringify({ items: s.lessons }),
      quizzes: JSON.stringify({ data: s.quizzes }),
      labTasks: JSON.stringify({ items: s.labTasks }),
      gamification: JSON.stringify({ badges: s.badges, challenges: s.challenges }),
      users: usersSnap
    };
  }

  function normalizeStations(stations) {
    return (stations || []).map((st, i) => ({
      ...st,
      order: Number(st.order || i + 1),
      availableForStudents: st.availableForStudents !== false
    }));
  }

  function applyAcademyDocs(targetState, academyData) {
    if (academyData.settings) {
      targetState.version = academyData.settings.version || 1;
      targetState.settings = academyData.settings.settings || targetState.settings;
    }
    if (academyData.stations && Array.isArray(academyData.stations.items)) {
      targetState.stations = normalizeStations(academyData.stations.items);
    }
    if (academyData.lessons && Array.isArray(academyData.lessons.items)) {
      targetState.lessons = academyData.lessons.items;
    }
    if (academyData.quizzes && academyData.quizzes.data) {
      targetState.quizzes = academyData.quizzes.data;
    }
    if (academyData.labTasks && Array.isArray(academyData.labTasks.items)) {
      targetState.labTasks = academyData.labTasks.items;
    }
    if (academyData.gamification) {
      if (Array.isArray(academyData.gamification.badges)) targetState.badges = academyData.gamification.badges;
      if (Array.isArray(academyData.gamification.challenges)) targetState.challenges = academyData.gamification.challenges;
    }
  }

  function withTimeout(promise, ms, label) {
    return Promise.race([
      promise,
      new Promise((_, reject) =>
        setTimeout(() => reject(new Error(label || 'انتهت مهلة الاتصال بقاعدة بيانات Firebase.')), ms)
      )
    ]);
  }

  async function syncAuthSession(authUser, extraProfile = null) {
    const fb = window.DSA.Firebase;
    const base = buildInitialState();
    studentPreviewUser = null;

    if (!authUser || !fb) {
      state = base;
      state.users = [];
      state.leaderboard = [];
      state.sessionUserId = null;
      captureSnapshot(state);
      return state;
    }

    const email = (authUser.email || '').toLowerCase();
    let userDoc = null;
    let isVerifiedAdmin = false;

    // 1. Try trusted server session endpoint first (verifies token, ADMIN_UIDS, claims, admins doc)
    let serverHandled = false;
    try {
      const apiRes = await withTimeout(
        fb.callApi('/api/auth-session', {
          name: (extraProfile && extraProfile.name) || authUser.displayName || ''
        }),
        7000,
        'انتهت مهلة التحقق من الخادم.'
      );
      if (apiRes && apiRes.ok && apiRes.user) {
        serverHandled = true;
        userDoc = apiRes.user;
        isVerifiedAdmin = Boolean(apiRes.isAdmin || userDoc.role === 'admin');
        if (isVerifiedAdmin) {
          await fb.refreshAuthToken(authUser);
        }
      }
    } catch (apiErr) {
      // Fallback gracefully when running locally or before Vercel Service Account is configured
      if (apiErr && apiErr.code && apiErr.code !== 'API_NOT_FOUND' && apiErr.code !== 'SERVER_NOT_CONFIGURED') {
        console.warn('Server auth-session check failed, falling back to Firebase direct verification:', apiErr);
      }
    }

    // 2. Fallback direct Firebase verification (Custom Claims + /admins/{uid} + /users/{uid})
    if (!serverHandled) {
      const [hasAdminClaim, hasAdminDoc, loadedUser] = await Promise.all([
        withTimeout(fb.getUserAdminClaim(authUser, true), 8000, 'انتهت مهلة التحقق من صلاحيات الحساب.').catch(() => false),
        withTimeout(fb.checkAdminRoleDoc(authUser.uid), 8000, 'انتهت مهلة التحقق من سجل الإدارة.').catch(() => false),
        withTimeout(fb.loadUserDoc(authUser.uid), 10000, 'انتهت مهلة قراءة بيانات المستخدم من Firestore.')
      ]);

      userDoc = loadedUser;
      isVerifiedAdmin = Boolean(
        hasAdminClaim ||
        hasAdminDoc ||
        (userDoc && userDoc.role === 'admin')
      );

      if (!userDoc) {
        const resolvedRole = isVerifiedAdmin ? 'admin' : 'student';
        userDoc = {
          id: authUser.uid,
          name: (extraProfile && extraProfile.name) || authUser.displayName || email.split('@')[0] || 'مستخدم',
          email,
          role: resolvedRole,
          status: 'active',
          createdAt: new Date().toISOString().slice(0, 10)
        };
        if (userDoc.role === 'student') {
          userDoc.progress = (extraProfile && extraProfile.progress)
            ? deepClone(extraProfile.progress)
            : buildEmptyProgress();
        }
        await withTimeout(
          fb.saveUserDoc(userDoc),
          10000,
          'انتهت مهلة حفظ بيانات المستخدم في Firestore.'
        );
      } else if (isVerifiedAdmin && userDoc.role !== 'admin') {
        userDoc.role = 'admin';
        await fb.saveUserDoc(userDoc).catch((err) => {
          console.warn('Could not upgrade userDoc role to admin directly:', err);
        });
      }
    }

    // 3. Load academy curriculum & settings (only verified admin seeds if missing)
    let academyRes = { exists: false, data: {} };
    try {
      academyRes = await withTimeout(
        fb.loadAcademyDocs(),
        10000,
        'انتهت مهلة قراءة بيانات المناهج من Firestore.'
      );
      if (!academyRes.exists && userDoc.role === 'admin') {
        try {
          await withTimeout(fb.seedAcademyDocs(base, true), 12000, 'انتهت مهلة تهيئة بيانات الأكاديمية.');
          academyRes = await withTimeout(fb.loadAcademyDocs(), 10000, 'انتهت مهلة إعادة قراءة المناهج.');
        } catch (seedErr) {
          console.warn('Skipping initial academy Firestore seed:', seedErr);
        }
      }
    } catch (e) {
      console.warn('Failed to load academy docs from Firestore, using local defaults:', e);
    }

    if (academyRes && academyRes.data) {
      applyAcademyDocs(base, academyRes.data);
    }

    // 4. Load users (admin only) or public leaderboard summary (students)
    let allUsers = [userDoc];
    let leaderboardDocs = [];
    if (userDoc.role === 'admin') {
      try {
        allUsers = await withTimeout(
          fb.loadAllUsers(),
          10000,
          'انتهت مهلة تحميل قائمة المستخدمين.'
        );
      } catch (e) {
        console.warn('Could not load all users as admin, falling back to current user:', e);
        allUsers = [userDoc];
      }
    } else {
      try {
        leaderboardDocs = await withTimeout(
          fb.loadLeaderboardDocs(),
          8000,
          'انتهت مهلة تحميل لوحة الشرف.'
        );
      } catch (e) {
        leaderboardDocs = [];
      }
    }

    if (!allUsers.some(u => u.id === userDoc.id)) {
      allUsers.push(userDoc);
    }

    base.users = allUsers.map(u => {
      const copy = deepClone(u);
      delete copy.password;
      return copy;
    });
    base.leaderboard = leaderboardDocs;
    base.sessionUserId = authUser.uid;
    state = base;
    captureSnapshot(state);
    saveLocalCache();
    return state;
  }

  async function load() {
    const fb = window.DSA.Firebase;
    if (fb) {
      const authUser = await fb.waitForAuthReady(10000);
      return syncAuthSession(authUser);
    }

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        state = JSON.parse(raw);
        if (!state || !state.users || !state.stations) {
          state = buildInitialState();
          saveLocalCache();
        } else {
          state.stations = normalizeStations(state.stations);
        }
      } else {
        state = buildInitialState();
        saveLocalCache();
      }
    } catch (e) {
      state = buildInitialState();
      saveLocalCache();
    }
    return state;
  }

  function saveLocalCache() {
    if (studentPreviewUser) return;
    try {
      if (!state) return;
      const cache = deepClone(state);
      if (window.DSA.Firebase) {
        (cache.users || []).forEach(u => { delete u.password; });
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(cache));
    } catch (e) {
      console.error('Failed to save local cache:', e);
    }
  }

  async function flushToFirestore() {
    const fb = window.DSA.Firebase;
    if (!fb || !state || !state.sessionUserId || studentPreviewUser) return;
    const actualUser = getActualUser();
    if (!actualUser || actualUser.role !== 'admin') {
      // Student progress mutations are handled securely by /api/student-action
      return;
    }

    const ops = [];
    const academyPayloads = {
      settings: { version: state.version || 1, settings: state.settings },
      stations: { items: state.stations },
      lessons: { items: state.lessons },
      quizzes: { data: state.quizzes },
      labTasks: { items: state.labTasks },
      gamification: { badges: state.badges, challenges: state.challenges }
    };

    Object.entries(academyPayloads).forEach(([docKey, payload]) => {
      const json = JSON.stringify(payload);
      if (lastSyncedSnapshot[docKey] !== json) {
        lastSyncedSnapshot[docKey] = json;
        ops.push(fb.saveAcademyDoc(docKey, payload));
      }
    });

    const currentUserIds = new Set();
    (state.users || []).forEach(u => {
      currentUserIds.add(u.id);
      const clean = deepClone(u);
      delete clean.password;
      const json = JSON.stringify(clean);
      if (lastSyncedSnapshot.users[u.id] !== json) {
        lastSyncedSnapshot.users[u.id] = json;
        ops.push(fb.saveUserDoc(clean));
        if (u.role === 'student') {
          if (u.status === 'disabled') {
            ops.push(fb.deleteLeaderboardDoc(u.id).catch(() => {}));
          } else {
            const p = u.progress || {};
            ops.push(fb.saveLeaderboardDoc(u.id, {
              id: u.id,
              name: u.name || u.email,
              points: Number(p.points || 0),
              stars: Number(p.stars || 0),
              badgesCount: Array.isArray(p.earnedBadges) ? p.earnedBadges.length : 0
            }).catch(() => {}));
          }
        }
      }
    });

    Object.keys(lastSyncedSnapshot.users).forEach(uid => {
      if (!currentUserIds.has(uid)) {
        delete lastSyncedSnapshot.users[uid];
        ops.push(fb.deleteUserDoc(uid));
        ops.push(fb.deleteLeaderboardDoc(uid).catch(() => {}));
      }
    });

    if (ops.length > 0) {
      await Promise.all(ops);
    }
  }

  function save() {
    if (studentPreviewUser) {
      // Student Preview Mode is strictly isolated in memory and never touches real student data or Firestore
      return Promise.resolve();
    }
    saveLocalCache();
    const fb = window.DSA.Firebase;
    if (!fb || !state || !state.sessionUserId) {
      return Promise.resolve();
    }
    const actualUser = getActualUser();
    if (!actualUser || actualUser.role !== 'admin') {
      return Promise.resolve();
    }

    if (!pendingMicrotaskSave) {
      pendingMicrotaskSave = new Promise((resolve) => {
        queueMicrotask(() => {
          pendingMicrotaskSave = null;
          syncQueue = syncQueue
            .then(() => flushToFirestore())
            .catch((err) => {
              console.error('Firestore sync error:', err);
              if (window.DSA.UI) {
                window.DSA.UI.toast('تعذر حفظ التغييرات على الخادم السحابي. تحقق من الاتصال وصلاحيات Firestore.', 'danger');
              }
            })
            .finally(resolve);
        });
      });
    }
    return pendingMicrotaskSave;
  }

  async function performStudentAction(action, payload, localHandler) {
    const user = getCurrentUser();
    if (!user) throw new Error('لم يتم تسجيل الدخول.');

    if (isStudentPreviewMode()) {
      // Strictly isolated in-memory simulation
      return typeof localHandler === 'function' ? localHandler(user) : { ok: true };
    }

    const fb = window.DSA.Firebase;
    if (!fb) {
      const res = typeof localHandler === 'function' ? localHandler(user) : { ok: true };
      saveLocalCache();
      return res;
    }

    // In Firebase mode, student progress is strictly verified and persisted on the trusted server
    const apiRes = await fb.callApi('/api/student-action', { action, ...payload });
    if (apiRes && apiRes.progress) {
      user.progress = apiRes.progress;
      updateLocalLeaderboardEntry(user);
      saveLocalCache();
    }
    return apiRes;
  }

  function updateLocalLeaderboardEntry(user) {
    if (!state || !user || user.role !== 'student') return;
    if (!Array.isArray(state.leaderboard)) state.leaderboard = [];
    const p = ensureStudentProgress(user);
    const entry = {
      id: user.id,
      name: user.name,
      points: Number(p.points || 0),
      stars: Number(p.stars || 0),
      badgesCount: (p.earnedBadges || []).length
    };
    const idx = state.leaderboard.findIndex(x => x.id === user.id);
    if (idx >= 0) state.leaderboard[idx] = entry;
    else state.leaderboard.push(entry);
  }

  async function resetAll() {
    const currentUser = getActualUser();
    const fresh = buildInitialState();
    const fb = window.DSA.Firebase;

    if (fb && currentUser && currentUser.role === 'admin') {
      const preservedUsers = [];
      const cleanAdmin = deepClone(currentUser);
      delete cleanAdmin.password;
      preservedUsers.push(cleanAdmin);

      fresh.users
        .filter(u => u.id === 'stu-sara' || u.id === 'stu-omar')
        .forEach(u => {
          const clean = deepClone(u);
          delete clean.password;
          preservedUsers.push(clean);
        });

      fresh.users = preservedUsers;
      fresh.sessionUserId = currentUser.id;
      state = fresh;
      await fb.seedAcademyDocs(state, true);
      await fb.saveUserDoc(cleanAdmin);
      captureSnapshot(state);
      saveLocalCache();
      return state;
    }

    if (!fb && currentUser) {
      fresh.sessionUserId = currentUser.id;
    }
    state = fresh;
    saveLocalCache();
    return state;
  }

  function getState() {
    if (!state) state = buildInitialState();
    return state;
  }

  function getActualUser() {
    const s = getState();
    if (!s.sessionUserId) return null;
    return s.users.find(u => u.id === s.sessionUserId) || null;
  }

  function getCurrentUser() {
    if (studentPreviewUser) return studentPreviewUser;
    return getActualUser();
  }

  function enterStudentPreview() {
    const actual = getActualUser();
    if (!actual || actual.role !== 'admin') return null;
    studentPreviewUser = {
      id: 'preview-student-sandbox',
      name: 'طالب تجريبي (معاينة الأدمن)',
      email: actual.email,
      role: 'student',
      status: 'active',
      isPreview: true,
      progress: buildEmptyProgress()
    };
    return studentPreviewUser;
  }

  function exitStudentPreview() {
    studentPreviewUser = null;
  }

  function isStudentPreviewMode() {
    return Boolean(studentPreviewUser);
  }

  function ensureStudentProgress(user) {
    if (!user.progress) {
      user.progress = buildEmptyProgress();
    }
    if (!Array.isArray(user.progress.finalExamAttempts)) {
      user.progress.finalExamAttempts = [];
    }
    return user.progress;
  }

  function getAvailableStations(includeHidden = false) {
    const s = getState();
    return [...(s.stations || [])]
      .filter(st => includeHidden || st.availableForStudents !== false)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  function isStationUnlocked(user, stationId) {
    if (isStudentPreviewMode() || !user || user.role === 'admin') return true;
    const stations = getAvailableStations(false);
    const idx = stations.findIndex(st => st.id === stationId);
    if (idx < 0) return false;
    if (idx === 0) return true;
    const stationObj = stations[idx];
    if (stationObj.unlockedByDefault) return true;
    const prevStation = stations[idx - 1];
    const prog = ensureStudentProgress(user);
    return prog.passedStations.includes(prevStation.id);
  }

  function getStationLessons(stationId) {
    return getState().lessons
      .filter(l => l.stationId === stationId)
      .sort((a, b) => (a.order || 0) - (b.order || 0));
  }

  function isStudentEligibleForCertificate(user) {
    if (!user || user.role !== 'student') return false;
    const stations = getAvailableStations(false);
    if (!stations.length) return false;
    const prog = ensureStudentProgress(user);
    const allStationsPassed = stations.every(st => prog.passedStations.includes(st.id));
    return Boolean(allStationsPassed && prog.finalExam && prog.finalExam.passed);
  }

  function getStudentOverallProgress(user) {
    const s = getState();
    const prog = ensureStudentProgress(user);
    const activeStations = getAvailableStations(isStudentPreviewMode() || (user && user.role === 'admin'));
    const activeStationIds = new Set(activeStations.map(st => st.id));
    const activeLessons = s.lessons.filter(l => activeStationIds.has(l.stationId));
    const totalLessons = activeLessons.length || 1;
    const completed = prog.completedLessons.filter(id => activeLessons.some(l => l.id === id)).length;
    const lessonWeight = 0.6;
    const quizWeight = 0.4;
    const totalStations = activeStations.length || 1;
    const passedCount = prog.passedStations.filter(id => activeStationIds.has(id)).length;
    const pct = Math.round(((completed / totalLessons) * lessonWeight + (passedCount / totalStations) * quizWeight) * 100);
    return {
      completedLessons: completed,
      totalLessons: activeLessons.length,
      remainingLessons: Math.max(0, activeLessons.length - completed),
      passedStations: passedCount,
      totalStations: activeStations.length,
      percent: Math.min(100, pct)
    };
  }

  function getBestStationScore(user, stationId) {
    const prog = ensureStudentProgress(user);
    const attempts = prog.quizAttempts[stationId] || [];
    if (!attempts.length) return null;
    return Math.max(...attempts.map(a => a.score));
  }

  window.DSA.Store = {
    load,
    save,
    resetAll,
    syncAuthSession,
    performStudentAction,
    buildEmptyProgress,
    buildDemoStudentProgress,
    getState,
    getActualUser,
    getCurrentUser,
    enterStudentPreview,
    exitStudentPreview,
    isStudentPreviewMode,
    ensureStudentProgress,
    getAvailableStations,
    isStationUnlocked,
    getStationLessons,
    isStudentEligibleForCertificate,
    getStudentOverallProgress,
    getBestStationScore,
    deepClone
  };
})();
