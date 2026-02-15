const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { reflectionValidation } = require('../middleware/validator');
const reflectionController = require('../controllers/reflectionController');
const router = express.Router();

router.use(authenticate);

router.post('/', reflectionValidation, reflectionController.createOrUpdateReflection);
router.get('/:date', reflectionController.getReflection);

module.exports = router;