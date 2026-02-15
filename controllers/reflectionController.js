const reflectionModel = require('../models/reflectionModel');
const { setReflectionSubmitted } = require('../models/dailyActivityModel');

const createOrUpdateReflection = async (req, res, next) => {
  try {
    const { went_well, distraction, improvement } = req.body;
    const date = req.query.date || new Date().toISOString().split('T')[0];
    const reflection = await reflectionModel.createOrUpdateReflection(req.user.id, date, {
      went_well,
      distraction,
      improvement
    });
    // Record reflection submission
    await setReflectionSubmitted(req.user.id, date);
    res.json({ success: true, data: reflection });
  } catch (err) {
    next(err);
  }
};

const getReflection = async (req, res, next) => {
  try {
    const { date } = req.params;
    const reflection = await reflectionModel.getReflectionByUserAndDate(req.user.id, date);
    if (!reflection) {
      return res.status(404).json({ success: false, error: 'Reflection not found' });
    }
    res.json({ success: true, data: reflection });
  } catch (err) {
    next(err);
  }
};

module.exports = { createOrUpdateReflection, getReflection };