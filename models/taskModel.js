const db = require('../config/database');

const createTask = async (userId, { title, priority, energy, task_date }) => {
  const result = await db.query(
    `INSERT INTO tasks (user_id, title, priority, energy, task_date)
     VALUES ($1, $2, $3, $4, $5) RETURNING *`,
    [userId, title, priority, energy, task_date]
  );
  return result.rows[0];
};

const getTasksByUserAndDate = async (userId, date) => {
  const result = await db.query(
    `SELECT * FROM tasks 
     WHERE user_id = $1 AND task_date = $2 AND deleted_at IS NULL
     ORDER BY priority DESC, id`,
    [userId, date]
  );
  return result.rows;
};

const updateTask = async (taskId, userId, updates) => {
  const { title, priority, energy, status } = updates;
  const result = await db.query(
    `UPDATE tasks 
     SET title = COALESCE($1, title),
         priority = COALESCE($2, priority),
         energy = COALESCE($3, energy),
         status = COALESCE($4, status)
     WHERE id = $5 AND user_id = $6 AND deleted_at IS NULL
     RETURNING *`,
    [title, priority, energy, status, taskId, userId]
  );
  return result.rows[0];
};

const deleteTask = async (taskId, userId) => {
  const result = await db.query(
    `UPDATE tasks SET deleted_at = NOW() WHERE id = $1 AND user_id = $2 RETURNING id`,
    [taskId, userId]
  );
  return result.rows[0];
};

const completeTask = async (taskId, userId) => {
  const result = await db.query(
    `UPDATE tasks SET status = 'completed' WHERE id = $1 AND user_id = $2 AND deleted_at IS NULL RETURNING *`,
    [taskId, userId]
  );
  return result.rows[0];
};

module.exports = { createTask, getTasksByUserAndDate, updateTask, deleteTask, completeTask };