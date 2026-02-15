const express = require('express');
const authenticate = require('../middleware/authMiddleware');
const { 
  getTodaysLine,
  getAllLines,
  getLineById,
  createLine,
  updateLine,
  deleteLine,
  toggleLineActive
} = require('../controllers/importantLineController');
const router = express.Router();

router.use(authenticate);

// Public facing endpoints
router.get('/today', getTodaysLine);

// Admin/Management endpoints (you might want to add admin middleware later)
router.get('/', getAllLines);
router.get('/:id', getLineById);
router.post('/', createLine);
router.put('/:id', updateLine);
router.delete('/:id', deleteLine);
router.patch('/:id/toggle', toggleLineActive);

module.exports = router;