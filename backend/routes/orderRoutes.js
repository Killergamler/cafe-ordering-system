const router = require("express").Router();
const Order = require("../models/Order");
const { protect, adminOnly } = require("../middleware/authMiddleware");
router.post("/", protect, async (req, res) => {
  try {
    const { items, tableNumber, paymentMethod } = req.body;
    const totalAmount = items.reduce((s, i) => s + i.price * i.quantity, 0);
    res.status(201).json(await Order.create({ user: req.user.id, items, totalAmount, tableNumber, paymentMethod }));
  } catch (e) { res.status(400).json({ message: e.message }); }
});
router.get("/my-orders", protect, async (req, res) => { try { res.json(await Order.find({ user: req.user.id }).sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.get("/all", protect, adminOnly, async (req, res) => { try { res.json(await Order.find().populate("user","name email").sort({ createdAt: -1 })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.put("/:id/status", protect, adminOnly, async (req, res) => { try { res.json(await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true })); } catch (e) { res.status(400).json({ message: e.message }); } });
module.exports = router;
