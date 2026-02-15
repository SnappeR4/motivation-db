const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { getStreaks } = require('../controllers/streakController');
const router = express.Router();

router.use(authenticate);
router.get('/', getStreaks);

module.exports = router;