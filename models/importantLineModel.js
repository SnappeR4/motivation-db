const db = require('../config/database');

const getAllActiveLines = async () => {
  const result = await db.query('SELECT * FROM important_lines WHERE is_active = true');
  return result.rows;
};

const getLineById = async (id) => {
  const result = await db.query('SELECT * FROM important_lines WHERE id = $1', [id]);
  return result.rows[0];
};

module.exports = { getAllActiveLines, getLineById };