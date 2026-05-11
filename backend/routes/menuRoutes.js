const router = require("express").Router();
const MenuItem = require("../models/MenuItem");
const { protect, adminOnly } = require("../middleware/authMiddleware");
router.get("/", async (req, res) => { try { res.json(await MenuItem.find({ available: true })); } catch (e) { res.status(500).json({ message: e.message }); } });
router.post("/", protect, adminOnly, async (req, res) => { try { res.status(201).json(await MenuItem.create(req.body)); } catch (e) { res.status(400).json({ message: e.message }); } });
router.put("/:id", protect, adminOnly, async (req, res) => { try { res.json(await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true })); } catch (e) { res.status(400).json({ message: e.message }); } });
router.delete("/:id", protect, adminOnly, async (req, res) => { try { await MenuItem.findByIdAndDelete(req.params.id); res.json({ message: "Deleted" }); } catch (e) { res.status(500).json({ message: e.message }); } });
module.exports = router;
