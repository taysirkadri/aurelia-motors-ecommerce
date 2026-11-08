const mongoose = require('mongoose');
const Product = require('../models/Product');

/**
 * Helper to validate MongoDB ObjectId strings consistently.
 */
const isValidObjectId = (id) => mongoose.Types.ObjectId.isValid(id);

/**
 * Escapes special regex characters to prevent regex injection in search queries.
 */
const escapeRegex = (text) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * @route   GET /api/products
 * @desc    Retrieve all products with optional category, search, and sort query params
 * @access  Public
 */
const getProducts = async (req, res, next) => {
  try {
    const { category, search, sort } = req.query;
    const filter = {};

    if (category && category.trim() && category.toLowerCase() !== 'all') {
      filter.category = { $regex: `^${escapeRegex(category.trim())}$`, $options: 'i' };
    }

    if (search && search.trim()) {
      const safeSearch = escapeRegex(search.trim());
      filter.$or = [
        { name: { $regex: safeSearch, $options: 'i' } },
        { description: { $regex: safeSearch, $options: 'i' } },
        { material: { $regex: safeSearch, $options: 'i' } },
        { purity: { $regex: safeSearch, $options: 'i' } },
        { category: { $regex: safeSearch, $options: 'i' } },
      ];
    }

    // Supported sort keys
    const sortMap = {
      price_asc: { price: 1 },
      price_desc: { price: -1 },
      name_asc: { name: 1 },
      name_desc: { name: -1 },
      oldest: { createdAt: 1 },
      newest: { createdAt: -1 },
    };

    const sortOrder = sortMap[sort] || { createdAt: -1 };

    const products = await Product.find(filter).sort(sortOrder);

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   GET /api/products/:id
 * @desc    Retrieve a single product by MongoDB ObjectId
 * @access  Public
 */
const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format.',
      });
    }

    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      data: product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   POST /api/products
 * @desc    Create a new luxury jewelry product
 * @access  Private (JWT Bearer)
 */
const createProduct = async (req, res, next) => {
  try {
    const {
      name,
      category,
      description,
      price,
      stock,
      material,
      purity,
      imageUrl,
      featured,
    } = req.body;

    const product = await Product.create({
      name,
      category,
      description,
      price,
      stock,
      material,
      purity,
      imageUrl,
      featured: Boolean(featured),
    });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully.',
      data: product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   PUT /api/products/:id
 * @desc    Update an existing product by ID
 * @access  Private (JWT Bearer)
 */
const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format.',
      });
    }

    const allowedFields = [
      'name',
      'category',
      'description',
      'price',
      'stock',
      'material',
      'purity',
      'imageUrl',
      'featured',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully.',
      data: product,
    });
  } catch (error) {
    return next(error);
  }
};

/**
 * @route   DELETE /api/products/:id
 * @desc    Delete a product by ID
 * @access  Private (JWT Bearer)
 */
const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid product ID format.',
      });
    }

    const product = await Product.findByIdAndDelete(id);

    if (!product) {
      return res.status(404).json({
        success: false,
        message: 'Product not found.',
      });
    }

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully.',
      data: product,
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
};
