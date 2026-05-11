require("dotenv").config();
const mongoose = require("mongoose");
const Menu = require("./models/Menu");

(async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Mongo connected");

    const items = [
      { name:"Classic Cappuccino", category:"Coffee", price:140, description:"Double espresso topped with steamed milk and a thick layer of micro-foam.", image:"https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg", available:true },
      { name:"Hazelnut Latte", category:"Coffee", price:155, description:"Silky latte infused with roasted hazelnut syrup and finished with latte art.", image:"https://images.pexels.com/photos/373888/pexels-photo-373888.jpeg", available:true },
      { name:"Mocha Frappe", category:"Coffee", price:165, description:"Blended iced coffee with cocoa, fresh milk and whipped cream.", image:"https://images.pexels.com/photos/324028/pexels-photo-324028.jpeg", available:true },

      { name:"Masala Chai", category:"Tea", price:90, description:"Traditional Indian chai simmered with ginger, cardamom and warm spices.", image:"https://images.pexels.com/photos/1417945/pexels-photo-1417945.jpeg", available:true },
      { name:"Lemon Honey Green Tea", category:"Tea", price:95, description:"Light green tea brightened with lemon and natural honey.", image:"https://images.pexels.com/photos/3738889/pexels-photo-3738889.jpeg", available:true },
      { name:"Iced Peach Tea", category:"Tea", price:115, description:"Slow-brewed black tea shaken with peach syrup and ice.", image:"https://images.pexels.com/photos/434295/pexels-photo-434295.jpeg", available:true },

      { name:"Veg Grilled Sandwich", category:"Snacks", price:145, description:"Multigrain bread packed with grilled vegetables, cheese and cafe sauce.", image:"https://images.pexels.com/photos/1600711/pexels-photo-1600711.jpeg", available:true },
      { name:"Cheesy Garlic Bread", category:"Snacks", price:135, description:"Toasted baguette slices loaded with garlic butter and melted cheese.", image:"https://images.pexels.com/photos/4109130/pexels-photo-4109130.jpeg", available:true },
      { name:"Loaded Peri-Peri Fries", category:"Snacks", price:150, description:"Crispy fries tossed in peri-peri spice and topped with cheese sauce.", image:"https://images.pexels.com/photos/1580466/pexels-photo-1580466.jpeg", available:true },

      { name:"Baked Cheesecake", category:"Desserts", price:170, description:"New York-style baked cheesecake with berry coulis.", image:"https://images.pexels.com/photos/704569/pexels-photo-704569.jpeg", available:true },
      { name:"Chocolate Brownie", category:"Desserts", price:140, description:"Warm fudgy brownie served with chocolate drizzle.", image:"https://images.pexels.com/photos/4109990/pexels-photo-4109990.jpeg", available:true },
      { name:"Tiramisu Jar", category:"Desserts", price:180, description:"Layered espresso-soaked sponge and mascarpone cream in a jar.", image:"https://images.pexels.com/photos/4110003/pexels-photo-4110003.jpeg", available:true },

      { name:"Classic Cold Coffee", category:"Cold Drinks", price:150, description:"Chilled blend of coffee, milk and vanilla ice cream.", image:"https://images.pexels.com/photos/373882/pexels-photo-373882.jpeg", available:true },
      { name:"Mint Mojito Cooler", category:"Cold Drinks", price:135, description:"Sparkling lemon drink muddled with fresh mint and lime.", image:"https://images.pexels.com/photos/5531529/pexels-photo-5531529.jpeg", available:true },
      { name:"Strawberry Milkshake", category:"Cold Drinks", price:160, description:"Thick shake with strawberries and creamy vanilla ice cream.", image:"https://images.pexels.com/photos/3738824/pexels-photo-3738824.jpeg", available:true }
    ];

    await Menu.insertMany(items);
    console.log("Inserted", items.length, "menu items");
  } catch (err) {
    console.error(err);
  } finally {
    await mongoose.disconnect();
    process.exit();
  }
})();