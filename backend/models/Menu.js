const mongoose = require("mongoose");

const menuSchema = new mongoose.Schema({
  name:        { type: String, required: true },
  description: { type: String, default: "" },
  price:       { type: Number, required: true },
  category:    { type: String, enum: ["Coffee","Tea","Snacks","Desserts","Cold Drinks"], required: true },
  image:       { type: String, default: "" },
  available:   { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("Menu", menuSchema);