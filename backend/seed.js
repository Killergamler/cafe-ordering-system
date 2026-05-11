require("dotenv").config();
const mongoose = require("mongoose");
const Menu = require("./models/Menu");

const items = [
  { name: "Espresso", price: 120, category: "Coffee", description: "Strong black coffee", image: "", available: true },
  { name: "Americano", price: 140, category: "Coffee", description: "Espresso with hot water", image: "", available: true },
  { name: "Cappuccino", price: 160, category: "Coffee", description: "Espresso with steamed milk foam", image: "", available: true },
  { name: "Latte", price: 170, category: "Coffee", description: "Espresso with lots of steamed milk", image: "", available: true },
  { name: "Mocha", price: 180, category: "Coffee", description: "Chocolate espresso milk blend", image: "", available: true },
  { name: "Cold Brew", price: 190, category: "Coffee", description: "Slow-steeped cold coffee", image: "", available: true },
  { name: "Flat White", price: 165, category: "Coffee", description: "Double shot with microfoam milk", image: "", available: true },
  { name: "Green Tea", price: 100, category: "Tea", description: "Fresh green tea leaves", image: "", available: true },
  { name: "Masala Chai", price: 90, category: "Tea", description: "Spiced Indian milk tea", image: "", available: true },
  { name: "Lemon Tea", price: 95, category: "Tea", description: "Hot tea with lemon", image: "", available: true },
  { name: "Iced Tea", price: 110, category: "Tea", description: "Chilled black tea with ice", image: "", available: true },
  { name: "Chamomile Tea", price: 105, category: "Tea", description: "Calming herbal flower tea", image: "", available: true },
  { name: "Club Sandwich", price: 220, category: "Snacks", description: "Triple layered sandwich", image: "", available: true },
  { name: "Veggie Wrap", price: 200, category: "Snacks", description: "Grilled veggies in tortilla", image: "", available: true },
  { name: "Paneer Toast", price: 180, category: "Snacks", description: "Spiced paneer on toasted bread", image: "", available: true },
  { name: "French Fries", price: 130, category: "Snacks", description: "Crispy golden fries", image: "", available: true },
  { name: "Garlic Bread", price: 120, category: "Snacks", description: "Toasted bread with garlic butter", image: "", available: true },
  { name: "Spring Rolls", price: 150, category: "Snacks", description: "Crispy veggie filled rolls", image: "", available: true },
  { name: "Chocolate Cake", price: 250, category: "Desserts", description: "Rich layered chocolate cake", image: "", available: true },
  { name: "Cheesecake", price: 270, category: "Desserts", description: "Creamy New York style cheesecake", image: "", available: true },
  { name: "Brownie", price: 150, category: "Desserts", description: "Fudgy walnut brownie", image: "", available: true },
  { name: "Waffles", price: 230, category: "Desserts", description: "Crispy waffles with maple syrup", image: "", available: true },
  { name: "Pancakes", price: 210, category: "Desserts", description: "Fluffy pancakes with butter", image: "", available: true },
  { name: "Ice Cream", price: 140, category: "Desserts", description: "Scoops of vanilla ice cream", image: "", available: true },
  { name: "Cold Coffee", price: 160, category: "Cold Drinks", description: "Chilled blended coffee", image: "", available: true },
  { name: "Mango Smoothie", price: 210, category: "Cold Drinks", description: "Thick mango shake", image: "", available: true },
  { name: "Strawberry Smoothie", price: 200, category: "Cold Drinks", description: "Fresh strawberry blend", image: "", available: true },
  { name: "Banana Shake", price: 190, category: "Cold Drinks", description: "Creamy banana milkshake", image: "", available: true },
  { name: "Virgin Mojito", price: 180, category: "Cold Drinks", description: "Lime mint fizzy mocktail", image: "", available: true },
  { name: "Lemonade", price: 120, category: "Cold Drinks", description: "Fresh squeezed cold lemonade", image: "", available: true }
];

mongoose.connect(process.env.MONGO_URI)
  .then(async () => {
    await Menu.deleteMany({});
    const result = await Menu.insertMany(items);
    console.log(result.length + " menu items added!");
    process.exit(0);
  })
  .catch(err => { console.error(err); process.exit(1); });
