const router = require("express").Router();
const Menu   = require("../models/Menu");
const { verify, isAdmin } = require("../middleware/auth");

// Customer - only available items
router.get("/", async (req,res) => {
  try {
    const items = await Menu.find({ available: true }).sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

// Admin - all items
router.get("/all", verify, isAdmin, async (req,res) => {
  try {
    const items = await Menu.find().sort({ createdAt: -1 });
    res.json(items);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
});

router.post("/", verify, isAdmin, async (req,res) => {
  try {
    const body = req.body || {};
    const item = await Menu.create({
      name:        body.name,
      description: body.description || "",
      price:       body.price,
      category:    body.category,
      image:       body.image || "",
      available:   typeof body.available === "boolean" ? body.available : true
    });
    res.status(201).json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.put("/:id", verify, isAdmin, async (req,res) => {
  try {
    const body = req.body || {};
    const update = {};

    if (body.name !== undefined)        update.name = body.name;
    if (body.description !== undefined) update.description = body.description;
    if (body.price !== undefined)       update.price = body.price;
    if (body.category !== undefined)    update.category = body.category;
    if (body.image !== undefined)       update.image = body.image;
    if (typeof body.available === "boolean") update.available = body.available;

    if (!Object.keys(update).length) {
      return res.status(400).json({ message: "No valid fields to update" });
    }

    const item = await Menu.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true }
    );
    if (!item) return res.status(404).json({ message: "Menu item not found" });
    res.json(item);
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

router.delete("/:id", verify, isAdmin, async (req,res) => {
  try {
    const deleted = await Menu.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: "Menu item not found" });
    res.json({ message: "Deleted" });
  } catch (e) {
    res.status(400).json({ message: e.message });
  }
});

module.exports = router;
