const router = require("express").Router();
const Order  = require("../models/Order");
const { verify, isAdmin, isStaff } = require("../middleware/auth");

router.post("/", verify, async (req,res) => {
  try {
    const { items, tableNumber, paymentMethod } = req.body;
    if (!items?.length) return res.status(400).json({message:"No items"});

    const normalizedItems = items.map(i => ({
      name: String(i.name || "").trim(),
      price: Number(i.price),
      quantity: Number(i.quantity ?? 1)
    }));

    if (normalizedItems.some(i =>
      !i.name || !Number.isFinite(i.price) || i.price < 0 || !Number.isInteger(i.quantity) || i.quantity < 1
    )) {
      return res.status(400).json({ message: "Invalid order items" });
    }

    const parsedTableNumber =
      tableNumber === undefined || tableNumber === null || tableNumber === ""
        ? undefined
        : Number(tableNumber);

    if (parsedTableNumber !== undefined && (!Number.isInteger(parsedTableNumber) || parsedTableNumber < 1)) {
      return res.status(400).json({ message: "Invalid table number" });
    }

    const totalAmount = normalizedItems.reduce((s,i)=>s+i.price*i.quantity,0);
    res.status(201).json(await Order.create({
      user: req.user.id,
      items: normalizedItems,
      totalAmount,
      tableNumber: parsedTableNumber,
      paymentMethod
    }));
  } catch(e) { res.status(400).json({message:e.message}); }
});

router.get("/my-orders", verify, async (req,res) => {
  try { res.json(await Order.find({user:req.user.id}).sort({createdAt:-1})); }
  catch(e) { res.status(500).json({message:e.message}); }
});

router.get("/all", verify, isStaff, async (req,res) => {
  try { res.json(await Order.find().populate("user","name email").sort({createdAt:-1})); }
  catch(e) { res.status(500).json({message:e.message}); }
});

router.get("/analytics", verify, isAdmin, async (req,res) => {
  try {
    const allOrders   = await Order.find();
    const paidOrders  = allOrders.filter(o => o.status !== "Cancelled");

    const revenue      = paidOrders.reduce((s,o) => s+o.totalAmount, 0);
    const byStatus     = allOrders.reduce((a,o) => ({...a,[o.status]:(a[o.status]||0)+1}), {});

    const today = new Date(); today.setHours(0,0,0,0);
    const todayPaid    = paidOrders.filter(o => new Date(o.createdAt) >= today);
    const todayAll     = allOrders.filter(o  => new Date(o.createdAt) >= today);
    const todayRevenue = todayPaid.reduce((s,o) => s+o.totalAmount, 0);

    const last7 = Array.from({length:7},(_,i) => {
      const d = new Date(); d.setDate(d.getDate()-i); d.setHours(0,0,0,0); return d;
    }).reverse();

    const dailyRevenue = last7.map(d => {
      const next = new Date(d); next.setDate(d.getDate()+1);
      const dayPaid = paidOrders.filter(o => { const c=new Date(o.createdAt); return c>=d&&c<next; });
      const dayAll  = allOrders.filter(o  => { const c=new Date(o.createdAt); return c>=d&&c<next; });
      return {
        date:    d.toLocaleDateString("en-IN",{day:"2-digit",month:"short"}),
        revenue: dayPaid.reduce((s,o) => s+o.totalAmount, 0),
        count:   dayAll.length
      };
    });

    const topItems = {};
    paidOrders.forEach(o => o.items.forEach(i => { topItems[i.name]=(topItems[i.name]||0)+i.quantity; }));
    const topItemsSorted = Object.entries(topItems).sort((a,b)=>b[1]-a[1]).slice(0,5).map(([name,qty])=>({name,qty}));

    const cancelledCount   = allOrders.filter(o=>o.status==="Cancelled").length;
    const cancelledRevenue = allOrders.filter(o=>o.status==="Cancelled").reduce((s,o)=>s+o.totalAmount,0);

    res.json({
      totalOrders:       allOrders.length,
      totalRevenue:      revenue,
      todayOrders:       todayAll.length,
      todayRevenue,
      cancelledCount,
      cancelledRevenue,
      byStatus,
      dailyRevenue,
      topItems:          topItemsSorted
    });
  } catch(e) { res.status(500).json({message:e.message}); }
});

router.put("/:id/status", verify, isStaff, async (req,res) => {
  try {
    const validStatuses = ["Pending","Preparing","Ready","Delivered","Cancelled"];
    if (!validStatuses.includes(req.body.status)) {
      return res.status(400).json({ message: "Invalid status value" });
    }

    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true, runValidators: true }
    );

    if (!updated) return res.status(404).json({ message: "Order not found" });
    res.json(updated);
  }
  catch(e) { res.status(400).json({message:e.message}); }
});

module.exports = router;
