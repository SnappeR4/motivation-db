const importantLineService = require('../services/importantLineService');

const getTodaysLine = async (req, res, next) => {
  try {
    const line = await importantLineService.getTodaysLine();
    res.json({ success: true, data: line });
  } catch (err) {
    next(err);
  }
};

module.exports = { getTodaysLine };