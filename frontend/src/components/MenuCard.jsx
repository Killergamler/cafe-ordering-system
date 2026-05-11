import React from "react";
import { useCart } from "../context/CartContext";
export default function MenuCard({ item }) {
  const { addToCart } = useCart();
  return (
    <div className="menu-card">
      <div className="menu-card-img">
        <img src={item.image} alt={item.name} onError={e=>{e.target.src="https://placehold.co/300x200?text="+item.name;}} />
        <span className="menu-card-badge">{item.category}</span>
      </div>
      <div className="menu-card-body">
        <div className="menu-card-cat">{item.category}</div>
        <h3>{item.name}</h3>
        <p>{item.description}</p>
        <div className="menu-card-footer">
          <div className="price">Rs. {item.price}<span> /cup</span></div>
          <button className="add-btn" onClick={()=>addToCart(item)} title="Add to cart">+</button>
        </div>
      </div>
    </div>
  );
}
