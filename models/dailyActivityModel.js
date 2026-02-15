const db = require('../config/database');

const recordLogin = async (userId, date) => {
  await db.query(
    `INSERT INTO daily_user_activities (user_id, date, login_flag)
     VALUES ($1, $2, true)
     ON CONFLICT (user_id, date) 
     DO UPDATE SET login_flag = true`,
    [userId, date]
  );
};

const incrementTaskCompletion = async (userId, date) => {
  await db.query(
    `INSERT INTO daily_user_activities (user_id, date, tasks_completed_count)
     VALUES ($1, $2, 1)
     ON CONFLICT (user_id, date) 
     DO UPDATE SET tasks_completed_count = daily_user_activities.tasks_completed_count + 1`,
    [userId, date]
  );
};

const setReflectionSubmitted = async (userId, date) => {
  await db.query(
    `INSERT INTO daily_user_activities (user_id, date, reflection_submitted_flag)
     VALUES ($1, $2, true)
     ON CONFLICT (user_id, date) 
     DO UPDATE SET reflection_submitted_flag = true`,
    [userId, date]
  );
};

const getActivityForUser = async (userId) => {
  const result = await db.query(
    'SELECT * FROM daily_user_activities WHERE user_id = $1 ORDER BY date DESC',
    [userId]
  );
  return result.rows;
};

module.exports = { recordLogin, incrementTaskCompletion, setReflectionSubmitted, getActivityForUser };