const authService = require('../services/authService');

const register = async (req, res, next) => {
  try {
    const { name, email, password } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ success: false, error: 'Missing fields' });
    }
    const user = await authService.register(name, email, password);
    res.status(201).json({ success: true, data: user });
  } catch (err) {
    if (err.message === 'Email already registered') {
      return res.status(409).json({ success: false, error: err.message });
    }
    next(err);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Missing fields' });
    }
    const result = await authService.login(email, password);
    // Record login activity
    const { recordLogin } = require('../models/dailyActivityModel');
    await recordLogin(result.user.id, new Date().toISOString().split('T')[0]);
    res.json({ success: true, data: result });
  } catch (err) {
    if (err.message === 'Invalid credentials') {
      return res.status(401).json({ success: false, error: err.message });
    }
    next(err);
  }
};

module.exports = { register, login };