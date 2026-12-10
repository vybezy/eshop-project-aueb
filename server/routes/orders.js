// AUEB-WEB-2026
const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Order = require('../models/Order');
const Product = require('../models/Product');
const auth = require('../middleware/auth'); // Adjust to { auth } or function name if exported differently

//POST/api/orders - Create a new order (Authenticated users only)
router.post('/', auth, async (req, res, next) => {
  try {
    const { items } = req.body;

    // Ensure the order contains at least one item
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Order must contain at least one item.' });
    }

    let calculatedTotalPrice = 0;
    const processedItems = [];

    // Validate each product in the database for accurate pricing and stock
    for (const item of items) {
      if (!mongoose.Types.ObjectId.isValid(item.productId)) {
        return res.status(400).json({ message: `Invalid product ID: ${item.productId}` });
      }

      const product = await Product.findById(item.productId);
      if (!product) {
        return res.status(404).json({ message: `Product with ID ${item.productId} not found.` });
      }

      const quantity = Number(item.quantity);
      if (!quantity || quantity < 1) {
        return res.status(400).json({ message: `Invalid quantity for product ${product.name}.` });
      }

      if (product.stock < quantity) {
        return res.status(400).json({
          message: `Insufficient stock for product: ${product.name} (Available: ${product.stock}).`,
        });
      }

      // Store item snapshot using the authoritative price from the database
      processedItems.push({
        product: product._id,
        name: product.name,
        price: product.price,
        quantity: quantity,
      });

      calculatedTotalPrice += product.price * quantity;
    }

    // Decrement product stock
    for (const item of processedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    // Create and save the order using the user id from the JWT payload
    const newOrder = new Order({
      user: req.user.id,
      items: processedItems,
      totalPrice: Number(calculatedTotalPrice.toFixed(2)),
    });

    const savedOrder = await newOrder.save();
    res.status(201).json(savedOrder);
  } catch (err) {
    next(err);
  }
});

//GET/api/orders/my - Get orders for the authenticated user
router.get('/my', auth, async (req, res, next) => {
  try {
    const orders = await Order.find({ user: req.user.id })
      .sort({ createdAt: -1 })
      .populate('items.product', 'name category image');

    res.status(200).json(orders);
  } catch (err) {
    next(err);
  }
});

//GET /api/orders - Get all orders (Admin only)
router.get('/', auth, async (req, res, next) => {
  try {
    if (req.user.role !== 'Admin') {
      return res.status(403).json({ message: 'Access denied. Admin role required.' });
    }

    const allOrders = await Order.find({})
      .sort({ createdAt: -1 })
      .populate('user', 'firstName lastName email');

    res.status(200).json(allOrders);
  } catch (err) {
    next(err);
  }
});

module.exports = router;