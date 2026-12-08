window.DSA = window.DSA || {};

(function () {
  const LEVELS = [
    { id: 'beginner', name: 'مبتدئ', minPoints: 0, icon: '🌱', color: '#64748b', perk: 'فتح الخارطة التعليمية الأساسية والمساعد التعليمي' },
    { id: 'learner', name: 'متعلم', minPoints: 300, icon: '📘', color: '#0891b2', perk: 'إطار حساب فيروزي مميز + تلميحات مجانية في المعمل الرقمي' },
    { id: 'advanced', name: 'متقدم', minPoints: 700, icon: '🚀', color: '#6c3ce9', perk: 'شارة تميز في لوحة الشرف + أولوية التحديات المتقدمة' },
    { id: 'pro', name: 'محترف رقمي', minPoints: 1200, icon: '👑', color: '#f59e0b', perk: 'ختم التفوق الذهبي على الشهادة المعتمدة' }
  ];

  function getLevelInfo(points) {
    let current = LEVELS[0];
    let next = LEVELS[1];
    for (let i = 0; i < LEVELS.length; i++) {
      if (points >= LEVELS[i].minPoints) {
        current = LEVELS[i];
        next = LEVELS[i + 1] || null;
      }
    }
    const progressToNext = next
      ? Math.min(100, Math.round(((points - current.minPoints) / (next.minPoints - current.minPoints)) * 100))
      : 100;
    return { current, next, progressToNext, allLevels: LEVELS };
  }

  function evaluateAllRewards(user, silent) {
    if (!user || user.role !== 'student') return [];
    const Store = window.DSA.Store;
    const state = Store.getState();
    const prog = Store.ensureStudentProgress(user);
    const newlyUnlocked = [];
    const oldLevel = getLevelInfo(prog.points).current.id;

    // 1. Check Challenges
    (state.challenges || []).forEach(ch => {
      if (!ch.active || prog.completedChallenges.includes(ch.id)) return;
      let achieved = false;
      if (ch.type === 'lessons_count') {
        achieved = prog.completedLessons.length >= Number(ch.target);
      } else if (ch.type === 'lab_id') {
        achieved = prog.completedLabs.includes(ch.target);
      } else if (ch.type === 'high_score') {
        const allScores = Object.values(prog.quizAttempts || {}).flat().map(a => a.score);
        if (prog.finalExam) allScores.push(prog.finalExam.score);
        achieved = allScores.some(sc => sc >= Number(ch.target));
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

    // 2. Check Badges
    (state.badges || []).forEach(b => {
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

    const newLevel = getLevelInfo(prog.points).current;
    if (newLevel.id !== oldLevel) {
      newlyUnlocked.push({ kind: 'level', title: newLevel.name, icon: newLevel.icon });
    }

    Store.save();

    if (!silent && newlyUnlocked.length > 0 && window.DSA.UI) {
      window.DSA.UI.launchConfetti();
      newlyUnlocked.forEach(item => {
        if (item.kind === 'badge') {
          window.DSA.UI.toast(`🏅 مبارك! حصلت على شارة "${item.title}" ${item.icon || ''}`, 'reward');
        } else if (item.kind === 'challenge') {
          window.DSA.UI.toast(`🏆 أتممت تحدي "${item.title}"! (+${item.points} نقطة و ${item.stars} نجمة)`, 'reward');
        } else if (item.kind === 'level') {
          window.DSA.UI.toast(`🚀 ترقية مستوى! أصبحت الآن في مستوى "${item.title}" ${item.icon}`, 'reward');
        }
      });
    }

    return newlyUnlocked;
  }

  function awardPointsAndStars(user, points, stars, reasonText) {
    if (!user || user.role !== 'student') return;
    const Store = window.DSA.Store;
    const prog = Store.ensureStudentProgress(user);
    prog.points += Number(points || 0);
    prog.stars += Number(stars || 0);
    Store.save();
    if (reasonText && window.DSA.UI) {
      window.DSA.UI.toast(`✨ ${reasonText}: +${points} نقطة و ⭐ +${stars} نجوم`, 'reward');
    }
    evaluateAllRewards(user, false);
  }

  function getLeaderboard() {
    const state = window.DSA.Store.getState();
    const actualUser = window.DSA.Store.getActualUser();
    const usePublicBoard = (!actualUser || actualUser.role !== 'admin') &&
      Array.isArray(state.leaderboard) &&
      state.leaderboard.length > 0;

    if (usePublicBoard) {
      return state.leaderboard
        .map(entry => ({
          id: entry.id,
          name: entry.name || 'طالب',
          points: Number(entry.points || 0),
          stars: Number(entry.stars || 0),
          badgesCount: Number(entry.badgesCount || 0),
          level: getLevelInfo(Number(entry.points || 0)).current
        }))
        .sort((a, b) => b.points - a.points || b.stars - a.stars);
    }

    return state.users
      .filter(u => u.role === 'student' && u.status !== 'disabled')
      .map(u => {
        const p = window.DSA.Store.ensureStudentProgress(u);
        return {
          id: u.id,
          name: u.name,
          points: p.points || 0,
          stars: p.stars || 0,
          badgesCount: (p.earnedBadges || []).length,
          level: getLevelInfo(p.points || 0).current
        };
      })
      .sort((a, b) => b.points - a.points || b.stars - a.stars);
  }

  window.DSA.Gamification = {
    LEVELS,
    getLevelInfo,
    evaluateAllRewards,
    awardPointsAndStars,
    getLeaderboard
  };
})();
