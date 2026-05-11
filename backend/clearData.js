require("dotenv").config();
const mongoose = require("mongoose");
const Order = require("./models/Order");
const Menu  = require("./models/Menu");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");

    const o = await Order.deleteMany({});
    const m = await Menu.deleteMany({});

    console.log("Orders removed:", o.deletedCount);
    console.log("Menu items removed:", m.deletedCount);
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
})();