const jwt = require('jsonwebtoken');
const { findUserById } = require('../models/userModel');

const authenticate = async (req, res, next) => {
  try {
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (!token) throw new Error();

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await findUserById(decoded.userId);
    if (!user) throw new Error();

    req.user = user;
    next();
  } catch (err) {
    res.status(401).json({ success: false, error: 'Please authenticate' });
  }
};

module.exports = authenticate;