const express = require('express');
const router = express.Router();
const {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} = require('../controllers/productController');
const { protect, authorize } = require('../middleware/authMiddleware');

// All routes require authentication
router.use(protect);

// @route   GET /api/products
// @desc    Get all products (with pagination & search)
// @access  Private
router.get('/', getAllProducts);

// @route   GET /api/products/:id
// @desc    Get single product
// @access  Private
router.get('/:id', getProductById);

// @route   POST /api/products
// @desc    Create new product
// @access  Private/Admin
router.post('/', authorize('Admin'), createProduct);

// @route   PUT /api/products/:id
// @desc    Update product
// @access  Private/Admin
router.put('/:id', authorize('Admin'), updateProduct);

// @route   DELETE /api/products/:id
// @desc    Delete product
// @access  Private/Admin
router.delete('/:id', authorize('Admin'), deleteProduct);

module.exports = router;
