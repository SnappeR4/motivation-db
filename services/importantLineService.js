const db = require('../config/database');

// Existing method for daily line
const getTodaysLine = async (date = new Date()) => {
  const lines = await getAllActiveLines();
  if (!lines.length) return { text: 'No lines available', category: 'Focus' };

  const dateStr = date.toISOString().split('T')[0];
  const hash = dateStr.split('-').join('');
  const index = parseInt(hash) % lines.length;
  return lines[index];
};

// CRUD methods
const getAllActiveLines = async () => {
  const result = await db.query(
    'SELECT * FROM important_lines WHERE is_active = true ORDER BY category, id'
  );
  return result.rows;
};

const getAllLines = async ({ page = 1, limit = 20, category, active }) => {
  let query = 'SELECT * FROM important_lines WHERE 1=1';
  const params = [];
  let paramIndex = 1;

  if (category) {
    query += ` AND category = $${paramIndex}`;
    params.push(category);
    paramIndex++;
  }

  if (active !== undefined) {
    query += ` AND is_active = $${paramIndex}`;
    params.push(active === 'true');
    paramIndex++;
  }

  // Add pagination
  const offset = (page - 1) * limit;
  query += ` ORDER BY id DESC LIMIT $${paramIndex} OFFSET $${paramIndex + 1}`;
  params.push(limit, offset);

  const result = await db.query(query, params);
  return result.rows;
};

const getLineById = async (id) => {
  const result = await db.query(
    'SELECT * FROM important_lines WHERE id = $1',
    [id]
  );
  return result.rows[0];
};

const createLine = async ({ text, category }) => {
  const result = await db.query(
    `INSERT INTO important_lines (text, category, is_active) 
     VALUES ($1, $2, true) 
     RETURNING *`,
    [text, category]
  );
  return result.rows[0];
};

const updateLine = async (id, updates) => {
  const { text, category, is_active } = updates;
  
  // Build dynamic update query
  const updateFields = [];
  const values = [];
  let paramIndex = 1;

  if (text !== undefined) {
    updateFields.push(`text = $${paramIndex}`);
    values.push(text);
    paramIndex++;
  }
  if (category !== undefined) {
    updateFields.push(`category = $${paramIndex}`);
    values.push(category);
    paramIndex++;
  }
  if (is_active !== undefined) {
    updateFields.push(`is_active = $${paramIndex}`);
    values.push(is_active);
    paramIndex++;
  }

  if (updateFields.length === 0) return null;

  values.push(id);
  const query = `
    UPDATE important_lines 
    SET ${updateFields.join(', ')} 
    WHERE id = $${paramIndex} 
    RETURNING *
  `;

  const result = await db.query(query, values);
  return result.rows[0];
};

const deleteLine = async (id) => {
  const result = await db.query(
    'DELETE FROM important_lines WHERE id = $1 RETURNING id',
    [id]
  );
  return result.rows[0];
};

const toggleLineActive = async (id) => {
  const result = await db.query(
    `UPDATE important_lines 
     SET is_active = NOT is_active 
     WHERE id = $1 
     RETURNING *`,
    [id]
  );
  return result.rows[0];
};

module.exports = { 
  getTodaysLine,
  getAllActiveLines,
  getAllLines,
  getLineById,
  createLine,
  updateLine,
  deleteLine,
  toggleLineActive
};