const db = require('../config/database');

const getCurrentUser = async (req, res, next) => {
  try {    
    // You can fetch additional user data if needed
    const result = await db.query(
      'SELECT id, name, email, created_at FROM users WHERE id = $1',
      [req.user.id]
    );
    const user = result.rows[0];
    
    res.json({
      success: true,
      data: user
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { getCurrentUser };