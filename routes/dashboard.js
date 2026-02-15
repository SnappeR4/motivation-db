const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { getTodayDashboard } = require('../controllers/dashboardController');
const router = express.Router();

router.use(authenticate);
router.get('/today', getTodayDashboard);

module.exports = router;