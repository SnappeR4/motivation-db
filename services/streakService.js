const { getActivityForUser } = require('../models/dailyActivityModel');

const computeStreaks = async (userId) => {
  const activities = await getActivityForUser(userId);
  // activities sorted desc by date
  const todayStr = new Date().toISOString().split('T')[0];
  const today = new Date(todayStr);

  let loginStreak = 0;
  let taskStreak = 0;
  let reflectionStreak = 0;
  let bestLoginStreak = 0;
  let bestTaskStreak = 0;
  let bestReflectionStreak = 0;

  // Helper to count consecutive days from today backwards
  const countConsecutive = (condition) => {
    let count = 0;
    let currentDate = new Date(today);
    for (const activity of activities) {
      const actDate = new Date(activity.date);
      if (actDate.getTime() !== currentDate.getTime()) break;
      if (!condition(activity)) break;
      count++;
      currentDate.setDate(currentDate.getDate() - 1);
    }
    return count;
  };

  // Compute current streaks
  loginStreak = countConsecutive(act => act.login_flag);
  taskStreak = countConsecutive(act => act.tasks_completed_count > 0);
  reflectionStreak = countConsecutive(act => act.reflection_submitted_flag);

  // Compute best streaks by scanning all activities
  const allDates = [...new Set(activities.map(a => a.date))].sort().reverse();
  const best = (predicate) => {
    let max = 0;
    let current = 0;
    let prevDate = null;
    for (const dateStr of allDates) {
      const act = activities.find(a => a.date.toISOString().split('T')[0] === dateStr);
      if (!act) continue;
      const date = new Date(dateStr);
      if (prevDate && (prevDate - date) / (1000 * 60 * 60 * 24) !== 1) {
        current = 0;
      }
      if (predicate(act)) {
        current++;
        max = Math.max(max, current);
      } else {
        current = 0;
      }
      prevDate = date;
    }
    return max;
  };

  bestLoginStreak = best(act => act.login_flag);
  bestTaskStreak = best(act => act.tasks_completed_count > 0);
  bestReflectionStreak = best(act => act.reflection_submitted_flag);

  return {
    login: { current: loginStreak, best: bestLoginStreak },
    tasks: { current: taskStreak, best: bestTaskStreak },
    reflection: { current: reflectionStreak, best: bestReflectionStreak }
  };
};

module.exports = { computeStreaks };