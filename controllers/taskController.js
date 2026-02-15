const taskModel = require('../models/taskModel');
const { incrementTaskCompletion } = require('../models/dailyActivityModel');

const createTask = async (req, res, next) => {
  try {
    const { title, priority, energy, task_date } = req.body;
    const task = await taskModel.createTask(req.user.id, { title, priority, energy, task_date });
    res.status(201).json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const getTodayTasks = async (req, res, next) => {
  try {
    const today = new Date().toISOString().split('T')[0];
    const tasks = await taskModel.getTasksByUserAndDate(req.user.id, today);
    res.json({ success: true, data: tasks });
  } catch (err) {
    next(err);
  }
};

const updateTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    const task = await taskModel.updateTask(id, req.user.id, updates);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

const deleteTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await taskModel.deleteTask(id, req.user.id);
    if (!deleted) return res.status(404).json({ success: false, error: 'Task not found' });
    res.json({ success: true, data: { message: 'Task deleted' } });
  } catch (err) {
    next(err);
  }
};

const completeTask = async (req, res, next) => {
  try {
    const { id } = req.params;
    const task = await taskModel.completeTask(id, req.user.id);
    if (!task) return res.status(404).json({ success: false, error: 'Task not found' });
    // Record task completion for streaks
    await incrementTaskCompletion(req.user.id, new Date().toISOString().split('T')[0]);
    res.json({ success: true, data: task });
  } catch (err) {
    next(err);
  }
};

module.exports = { createTask, getTodayTasks, updateTask, deleteTask, completeTask };