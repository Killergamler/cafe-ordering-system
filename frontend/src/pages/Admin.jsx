import React, { useState } from "react";
import AdminOrders from "./admin/AdminOrders";
import AdminMenu   from "./admin/AdminMenu";
import { useNavigate } from "react-router-dom";

export default function Admin() {
  const [tab, setTab] = useState("orders");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("cafeUser") || "null");
  if (!user || user.role !== "admin") { navigate("/login"); return null; }

  const tabs = [
    { id:"orders", label:"Orders", icon:"📋" },
    { id:"menu",   label:"Menu Items", icon:"🍽️" },
  ];

  return (
    <div style={{minHeight:"100vh",background:"#fdf6ec",fontFamily:"Poppins,sans-serif"}}>
      <div style={{background:"#2c1810",padding:"0 40px",display:"flex",alignItems:"center",gap:"8px",height:"56px"}}>
        <span style={{color:"#d4a843",fontWeight:700,marginRight:"24px",fontSize:"1rem"}}>Staff Panel</span>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)}
            style={{background: tab===t.id ? "#d4a843":"transparent",
              color: tab===t.id ? "#2c1810":"#c8a882",
              border:"none",padding:"8px 20px",borderRadius:"6px",cursor:"pointer",
              fontFamily:"Poppins,sans-serif",fontWeight:600,fontSize:".88rem",
              display:"flex",alignItems:"center",gap:"6px"}}>
            {t.icon} {t.label}
          </button>
        ))}
        <button onClick={() => { localStorage.clear(); navigate("/login"); }}
          style={{marginLeft:"auto",background:"none",border:"1px solid rgba(200,168,130,.3)",
            color:"#c8a882",padding:"6px 16px",borderRadius:"6px",cursor:"pointer",
            fontFamily:"Poppins,sans-serif",fontSize:".85rem"}}>
          Logout
        </button>
      </div>
      <div style={{padding:"32px 40px"}}>
        {tab === "orders" && <AdminOrders />}
        {tab === "menu"   && <AdminMenu />}
      </div>
    </div>
  );
}