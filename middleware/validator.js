const { body, validationResult } = require('express-validator');

const validate = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }
  next();
};

const taskValidation = [
  body('title').notEmpty().withMessage('Title is required'),
  body('priority').isInt({ min: 1, max: 3 }).withMessage('Priority must be 1-3'),
  body('energy').isIn(['low', 'medium', 'high']).withMessage('Energy must be low/medium/high'),
  body('task_date').isISO8601().withMessage('Invalid date format'),
  validate
];

const reflectionValidation = [
  body('went_well').optional().isString(),
  body('distraction').optional().isString(),
  body('improvement').optional().isString(),
  validate
];

module.exports = { taskValidation, reflectionValidation };