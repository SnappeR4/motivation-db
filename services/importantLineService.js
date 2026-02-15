const { getAllActiveLines } = require('../models/importantLineModel');

// Deterministic: same line for all users on a given day (using date as seed)
const getTodaysLine = async (date = new Date()) => {
  const lines = await getAllActiveLines();
  if (!lines.length) return { text: 'No lines available', category: 'Focus' };

  // Use date string to get consistent index
  const dateStr = date.toISOString().split('T')[0];
  const hash = dateStr.split('-').join(''); // e.g., 20250215
  const index = parseInt(hash) % lines.length;
  return lines[index];
};

module.exports = { getTodaysLine };