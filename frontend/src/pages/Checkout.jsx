import React, { useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../config/api";
export default function Checkout() {
  const { cart, total, clear } = useCart();
  const [table,   setTable]   = useState("");
  const [payment, setPayment] = useState("Cash");
  const [msg,     setMsg]     = useState("");
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const submit = async e => {
    e.preventDefault();
    const token = localStorage.getItem("cafeToken");
    if (!token) return navigate("/login");

    const items = cart.map(i => ({
      name:     i.name,
      price:    i.price,
      quantity: i.qty
    }));

    try {
      await axios.post(
        apiUrl("/api/orders"),
        { items, tableNumber: Number(table), paymentMethod: payment },
        { headers: { Authorization: "Bearer " + token } }
      );
      clear();
      setSuccess(true);
      setTimeout(() => navigate("/orders"), 2000);
    } catch(err) {
      if (!err.response) {
        setMsg("Cannot connect to server. Make sure backend is running.");
      } else {
        setMsg(err.response?.data?.message || "Order failed.");
      }
    }
  };

  if (success) return (
    <div style={{textAlign:"center",padding:"80px 20px"}}>
      <div style={{fontSize:"4rem",marginBottom:"16px"}}>&#10003;</div>
      <h2 style={{fontFamily:"serif",color:"#065f46",marginBottom:"12px"}}>Order Placed Successfully!</h2>
      <p style={{color:"#6b7280"}}>Redirecting to your orders...</p>
    </div>
  );

  if (cart.length === 0) return (
    <div style={{textAlign:"center",padding:"80px 20px"}}>
      <h2 style={{fontFamily:"serif",color:"#2c1810",marginBottom:"12px"}}>Your cart is empty</h2>
      <a href="/menu" style={{background:"#2c1810",color:"#d4a843",padding:"12px 28px",borderRadius:"8px",textDecoration:"none",fontWeight:600,display:"inline-block",marginTop:"12px"}}>Browse Menu</a>
    </div>
  );

  return (
    <div className="checkout-page">
      <div className="checkout-card">
        <h2>Checkout</h2>
        {cart.map(i => (
          <div className="order-item-row" key={i._id}>
            <span>{i.name} x {i.qty}</span>
            <span style={{fontWeight:600}}>Rs. {i.price * i.qty}</span>
          </div>
        ))}
        <div className="order-total">
          <span>Total</span>
          <span>Rs. {total}</span>
        </div>
        <form onSubmit={submit} style={{marginTop:"20px"}}>
          <div className="form-group">
            <label>Table Number</label>
            <input className="form-input" type="number" min="1" value={table}
              onChange={e => setTable(e.target.value)}
              placeholder="Enter your table number" required />
          </div>
          <div className="form-group">
            <label>Payment Method</label>
            <select className="form-select" value={payment} onChange={e => setPayment(e.target.value)}>
              <option>Cash</option>
              <option>Card</option>
              <option>UPI</option>
            </select>
          </div>
          {msg && (
            <div style={{background:"#fee2e2",color:"#991b1b",padding:"10px 14px",borderRadius:"8px",fontSize:".88rem",marginBottom:"14px"}}>
              {msg}
            </div>
          )}
          <button className="submit-btn">Place Order</button>
        </form>
      </div>
    </div>
  );
}
