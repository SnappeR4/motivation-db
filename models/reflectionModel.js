const db = require('../config/database');

const createOrUpdateReflection = async (userId, date, { went_well, distraction, improvement }) => {
  const result = await db.query(
    `INSERT INTO reflections (user_id, date, went_well, distraction, improvement)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (user_id, date) 
     DO UPDATE SET went_well = EXCLUDED.went_well,
                   distraction = EXCLUDED.distraction,
                   improvement = EXCLUDED.improvement
     RETURNING *`,
    [userId, date, went_well, distraction, improvement]
  );
  return result.rows[0];
};

const getReflectionByUserAndDate = async (userId, date) => {
  const result = await db.query(
    'SELECT * FROM reflections WHERE user_id = $1 AND date = $2',
    [userId, date]
  );
  return result.rows[0];
};

const getReflectionsByUserInRange = async (userId, startDate, endDate) => {
  const result = await db.query(
    'SELECT * FROM reflections WHERE user_id = $1 AND date BETWEEN $2 AND $3 ORDER BY date DESC',
    [userId, startDate, endDate]
  );
  return result.rows;
};

module.exports = { createOrUpdateReflection, getReflectionByUserAndDate, getReflectionsByUserInRange };