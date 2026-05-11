const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  items: [
    {
      name:     { type: String, required: true },
      price:    { type: Number, required: true },
      quantity: { type: Number, default: 1 }
    }
  ],
  totalAmount:   { type: Number, required: true },
  tableNumber:   { type: Number },
  status:        { type: String, enum: ["Pending","Preparing","Ready","Delivered","Cancelled"], default: "Pending" },
  paymentMethod: { type: String, enum: ["Cash","Card","UPI"], default: "Cash" }
}, { timestamps: true });
module.exports = mongoose.model("Order", orderSchema);