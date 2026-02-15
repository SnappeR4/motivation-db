const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { taskValidation } = require('../middleware/validator');
const taskController = require('../controllers/taskController');
const router = express.Router();

router.use(authenticate);

router.post('/', taskValidation, taskController.createTask);
router.get('/today', taskController.getTodayTasks);
router.put('/:id', taskController.updateTask);
router.delete('/:id', taskController.deleteTask);
router.patch('/:id/complete', taskController.completeTask);

module.exports = router;