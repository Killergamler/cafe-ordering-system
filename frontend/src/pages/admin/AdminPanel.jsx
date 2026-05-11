import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminDashboard from "./AdminDashboard";
import AdminOrders    from "./AdminOrders";
import AdminMenu      from "./AdminMenu";
import AdminStaff     from "./AdminStaff";

const TABS = [
  {id:"dashboard", label:"Dashboard",   icon:"📊"},
  {id:"orders",    label:"Orders",      icon:"📋"},
  {id:"menu",      label:"Menu Items",  icon:"🍽️"},
  {id:"staff",     label:"Staff",       icon:"👥"},
];

export default function AdminPanel(){
  const [tab, setTab] = useState("dashboard");
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("cafeUser")||"null");
  if(!user||user.role!=="admin"){ navigate("/login"); return null; }
  return (
    <div style={{display:"flex",minHeight:"100vh",fontFamily:"Poppins,sans-serif"}}>
      <aside style={{width:"220px",background:"#2c1810",display:"flex",flexDirection:"column",flexShrink:0,position:"sticky",top:0,height:"100vh"}}>
        <div style={{padding:"24px 20px",borderBottom:"1px solid rgba(255,255,255,.1)"}}>
          <div style={{fontFamily:"serif",fontSize:"1.2rem",color:"#d4a843",fontWeight:700}}>Brew and Bites</div>
          <div style={{fontSize:".75rem",color:"#c8a882",marginTop:"4px"}}>Admin Panel</div>
        </div>
        <nav style={{padding:"12px 10px",flex:1}}>
          {TABS.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={{width:"100%",display:"flex",alignItems:"center",gap:"10px",padding:"11px 14px",borderRadius:"8px",border:"none",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontSize:".88rem",fontWeight:600,marginBottom:"4px",
                background: tab===t.id?"#d4a843":"transparent", color: tab===t.id?"#2c1810":"#c8a882",
                transition:"all .2s"}}>
              <span>{t.icon}</span>{t.label}
            </button>
          ))}
        </nav>
        <div style={{padding:"16px 10px",borderTop:"1px solid rgba(255,255,255,.1)"}}>
          <div style={{padding:"0 14px",marginBottom:"8px",fontSize:".8rem",color:"#c8a882"}}>Hi, {user.name}</div>
          <button onClick={()=>{localStorage.clear();navigate("/login");}}
            style={{width:"100%",padding:"9px 14px",background:"rgba(255,255,255,.08)",border:"none",color:"#c8a882",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontSize:".85rem",fontWeight:600,textAlign:"left"}}>
            Logout
          </button>
        </div>
      </aside>
      <main style={{flex:1,background:"#fdf6ec",padding:"32px",overflowY:"auto"}}>
        {tab==="dashboard" && <AdminDashboard/>}
        {tab==="orders"    && <AdminOrders/>}
        {tab==="menu"      && <AdminMenu/>}
        {tab==="staff"     && <AdminStaff/>}
      </main>
    </div>
  );
}