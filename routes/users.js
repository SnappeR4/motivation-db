const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { getCurrentUser } = require('../controllers/userController');
const router = express.Router();

router.use(authenticate);
router.get('/me', getCurrentUser);

module.exports = router;