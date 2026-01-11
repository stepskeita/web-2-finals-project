const express = require('express');
const router = express.Router();
const {
  getAllSuppliers,
  getSupplierById,
  createSupplier,
  updateSupplier,
  deleteSupplier,
} = require('../controllers/supplierController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// @route   GET /api/suppliers
// @desc    Get all suppliers
// @access  Private
router.get('/', getAllSuppliers);

// @route   GET /api/suppliers/:id
// @desc    Get single supplier
// @access  Private
router.get('/:id', getSupplierById);

// @route   POST /api/suppliers
// @desc    Create new supplier
// @access  Private/Admin
router.post('/', authorize('Admin'), createSupplier);

// @route   PUT /api/suppliers/:id
// @desc    Update supplier
// @access  Private/Admin
router.put('/:id', authorize('Admin'), updateSupplier);

// @route   DELETE /api/suppliers/:id
// @desc    Delete supplier
// @access  Private/Admin
router.delete('/:id', authorize('Admin'), deleteSupplier);

module.exports = router;
