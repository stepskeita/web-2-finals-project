const Product = require('../models/Product');

// Get all products with pagination and search
const getAllProducts = async (query) => {
  const { page = 1, limit = 10, search = '' } = query;

  const pageNum = parseInt(page);
  const limitNum = parseInt(limit);
  const skip = (pageNum - 1) * limitNum;

  // Build search query
  const searchQuery = search
    ? { name: { $regex: search, $options: 'i' } }
    : {};

  // Get products with pagination
  const products = await Product.find(searchQuery)
    .populate('supplier', 'name email')
    .limit(limitNum)
    .skip(skip)
    .sort({ createdAt: -1 });

  // Get total count for pagination
  const total = await Product.countDocuments(searchQuery);

  return {
    products,
    pagination: {
      currentPage: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalItems: total,
      itemsPerPage: limitNum,
    },
  };
};

// Get product by ID
const getProductById = async (id) => {
  const product = await Product.findById(id).populate('supplier', 'name email phone');

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

// Create new product
const createProduct = async (productData) => {
  const product = await Product.create(productData);
  return await product.populate('supplier', 'name email');
};

// Update product
const updateProduct = async (id, productData) => {
  const product = await Product.findByIdAndUpdate(
    id,
    productData,
    {
      new: true,
      runValidators: true,
    }
  ).populate('supplier', 'name email');

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

// Delete product
const deleteProduct = async (id) => {
  const product = await Product.findByIdAndDelete(id);

  if (!product) {
    throw new Error('Product not found');
  }

  return product;
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
