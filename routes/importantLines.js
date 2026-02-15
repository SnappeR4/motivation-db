const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { getTodaysLine } = require('../controllers/importantLineController');
const router = express.Router();

router.use(authenticate);
router.get('/today', getTodaysLine);

module.exports = router;