const taskModel = require('../models/taskModel');
const importantLineService = require('../services/importantLineService');
const streakService = require('../services/streakService');

const getTodayDashboard = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const [tasks, line, streaks] = await Promise.all([
      taskModel.getTasksByUserAndDate(req.user.id, today),
      importantLineService.getTodaysLine(),
      streakService.computeStreaks(req.user.id)
    ]);

    const totalTasks = tasks.length;
    const completedTasks = tasks.filter(t => t.status === 'completed').length;
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

    res.json({
      success: true,
      data: {
        date: today,
        tasks,
        importantLine: line,
        progress,
        streaks
      }
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTodayDashboard };