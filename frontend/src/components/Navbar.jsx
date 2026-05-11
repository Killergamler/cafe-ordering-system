import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
export default function Navbar(){
  const { count, setOpen } = useCart();
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("cafeUser")||"null");
  const logout = () => { localStorage.clear(); navigate("/login"); };
  return (
    <nav className="navbar">
      <Link to="/" className="logo">Brew and Bites</Link>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/menu">Menu</Link>
        {user ? (
          <>
            {user.role==="admin"  && <Link to="/admin"  style={{color:"#d4a843",fontWeight:700}}>Admin Panel</Link>}
            {user.role==="staff"  && <Link to="/staff"  style={{color:"#d4a843",fontWeight:700}}>Kitchen Board</Link>}
            {user.role==="customer" && <Link to="/orders">My Orders</Link>}
            <button className="nav-btn-logout" onClick={logout}>Logout</button>
          </>
        ) : (
          <><Link to="/login">Login</Link><Link to="/register">Register</Link></>
        )}
        <button className="cart-btn" onClick={()=>setOpen(true)}>
          Cart <span className="cart-count">{count}</span>
        </button>
      </div>
    </nav>
  );
}