const importantLineService = require('../services/importantLineService');

// Existing endpoint for users
const getTodaysLine = async (req, res, next) => {
  try {
    const line = await importantLineService.getTodaysLine();
    res.json({ success: true, data: line });
  } catch (err) {
    next(err);
  }
};

// CRUD endpoints for management
const getAllLines = async (req, res, next) => {
  try {
    const { page = 1, limit = 20, category, active } = req.query;
    const lines = await importantLineService.getAllLines({ page, limit, category, active });
    res.json({ 
      success: true, 
      data: lines,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total: lines.length
      }
    });
  } catch (err) {
    next(err);
  }
};

const getLineById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const line = await importantLineService.getLineById(id);
    if (!line) {
      return res.status(404).json({ success: false, error: 'Line not found' });
    }
    res.json({ success: true, data: line });
  } catch (err) {
    next(err);
  }
};

const createLine = async (req, res, next) => {
  try {
    const { text, category } = req.body;
    
    if (!text || !category) {
      return res.status(400).json({ 
        success: false, 
        error: 'Text and category are required' 
      });
    }

    const line = await importantLineService.createLine({ text, category });
    res.status(201).json({ success: true, data: line });
  } catch (err) {
    if (err.code === '23505') { // Unique violation
      return res.status(409).json({ 
        success: false, 
        error: 'A line with this text already exists' 
      });
    }
    next(err);
  }
};

const updateLine = async (req, res, next) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const line = await importantLineService.updateLine(id, updates);
    if (!line) {
      return res.status(404).json({ success: false, error: 'Line not found' });
    }
    
    res.json({ success: true, data: line });
  } catch (err) {
    if (err.code === '23505') {
      return res.status(409).json({ 
        success: false, 
        error: 'A line with this text already exists' 
      });
    }
    next(err);
  }
};

const deleteLine = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await importantLineService.deleteLine(id);
    
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Line not found' });
    }
    
    res.json({ success: true, message: 'Line deleted successfully' });
  } catch (err) {
    next(err);
  }
};

const toggleLineActive = async (req, res, next) => {
  try {
    const { id } = req.params;
    const line = await importantLineService.toggleLineActive(id);
    
    if (!line) {
      return res.status(404).json({ success: false, error: 'Line not found' });
    }
    
    res.json({ 
      success: true, 
      data: line,
      message: `Line ${line.is_active ? 'activated' : 'deactivated'} successfully`
    });
  } catch (err) {
    next(err);
  }
};

module.exports = { 
  getTodaysLine,
  getAllLines,
  getLineById,
  createLine,
  updateLine,
  deleteLine,
  toggleLineActive
};