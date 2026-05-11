import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { apiUrl } from "../config/api";
export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  useEffect(()=>{
    const token = localStorage.getItem("cafeToken");
    if (!token) return navigate("/login");
    axios.get(apiUrl("/api/orders/my-orders"),{ headers:{Authorization:"Bearer "+token} })
      .then(r=>setOrders(r.data)).catch(()=>navigate("/login")).finally(()=>setLoading(false));
  },[navigate]);
  if (loading) return <p style={{textAlign:"center",marginTop:"60px",color:"#6b7280"}}>Loading orders...</p>;
  return (
    <div className="orders-page">
      <h2>My Orders</h2>
      {orders.length===0 ? (
        <div style={{textAlign:"center",padding:"60px 20px"}}>
          <div style={{fontSize:"4rem",marginBottom:"16px"}}>??</div>
          <p style={{color:"#6b7280"}}>No orders yet. <a href="/menu" style={{color:"#d4a843",fontWeight:600}}>Order something!</a></p>
        </div>
      ) : orders.map(o=>(
        <div className="order-card" key={o._id}>
          <div className="order-card-header">
            <span className="order-id">Order #{o._id.slice(-6).toUpperCase()}</span>
            <span className={"status-badge status-"+o.status}>{o.status}</span>
          </div>
          {o.items.map((i,idx)=>(
            <div key={idx} style={{display:"flex",justifyContent:"space-between",fontSize:".88rem",color:"#6b7280",padding:"4px 0"}}>
              <span>{i.name} × {i.quantity||i.qty}</span><span>Rs. {i.price*(i.quantity||i.qty)}</span>
            </div>
          ))}
          <div style={{fontWeight:700,color:"#2c1810",marginTop:"10px",fontSize:"1rem"}}>Total: Rs. {o.totalAmount}</div>
          <div className="order-meta">Table {o.tableNumber} &nbsp;|&nbsp; {o.paymentMethod} &nbsp;|&nbsp; {new Date(o.createdAt).toLocaleString()}</div>
        </div>
      ))}
    </div>
  );
}
