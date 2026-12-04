
const express = require("express");
const router = express.Router();
const Order = require("../models/Order");
const authMiddleware = require("../middleware/authMiddleware");

// Save a new order
router.post("/", authMiddleware, async (req, res) => {
  try {
    const { items, total, address, payment } = req.body;

    if (!items || items.length === 0 || !total || !address) {
      return res.status(400).json({
        message: "Please provide all order details",
      });
    }

    const order = await Order.create({
      userId: req.user.id,
      items,
      total,
      address,
      payment,
    });

    res.status(201).json({
      message: "Order saved successfully",
      order,
    });
  } catch (error) {
    res.status(500).json({
      message: "Unable to save order",
    });
  }
});

// Get logged-in user's orders
router.get("/", authMiddleware, async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
    }).sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    res.status(500).json({
      message: "Unable to fetch orders",
    });
  }
});

module.exports = router;
