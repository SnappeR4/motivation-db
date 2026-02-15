const streakService = require('../services/streakService');

const getStreaks = async (req, res, next) => {
  try {
    const streaks = await streakService.computeStreaks(req.user.id);
    res.json({ success: true, data: streaks });
  } catch (err) {
    next(err);
  }
};

module.exports = { getStreaks };