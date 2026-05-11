import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../../config/api";

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("cafeToken");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(apiUrl("/api/orders/analytics"), {
          headers: { Authorization: "Bearer " + token }
        });
        setStats(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  if (loading) {
    return (
      <div style={{padding:"60px 20px",textAlign:"center",color:"#6b7280",fontFamily:"Poppins,sans-serif"}}>
        Loading dashboard...
      </div>
    );
  }
  if (!stats) {
    return (
      <div style={{padding:"60px 20px",textAlign:"center",color:"#991b1b",fontFamily:"Poppins,sans-serif"}}>
        Unable to load dashboard data.
      </div>
    );
  }

  const cards = [
    { label: "Total Orders",   value: stats.totalOrders,            note: "All time",                     color:"#2c1810" },
    { label: "Total Revenue",  value: "Rs. " + stats.totalRevenue,  note: "Cancelled orders excluded",    color:"#065f46" },
    { label: "Today Orders",   value: stats.todayOrders,            note: "Since midnight",               color:"#1d4ed8" },
    { label: "Today Revenue",  value: "Rs. " + stats.todayRevenue,  note: "Completed orders today",       color:"#0369a1" }
  ];

  const statusOrder = ["Pending","Preparing","Ready","Delivered","Cancelled"];

  return (
    <div style={{fontFamily:"Poppins,sans-serif"}}>
      <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"1.9rem",color:"#2c1810",marginBottom:"24px"}}>
        Overview
      </h2>

      {/* Top summary cards */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(210px,1fr))",gap:"16px",marginBottom:"28px"}}>
        {cards.map(card => (
          <div key={card.label}
            style={{
              background:"white",
              borderRadius:"16px",
              padding:"20px 22px",
              boxShadow:"0 2px 10px rgba(0,0,0,.06)",
              borderTop:"3px solid " + card.color
            }}>
            <div style={{fontSize:".78rem",fontWeight:600,color:"#6b7280",textTransform:"uppercase",letterSpacing:"1px",marginBottom:"6px"}}>
              {card.label}
            </div>
            <div style={{fontSize:"1.8rem",fontWeight:700,color:card.color,fontFamily:"Playfair Display,serif"}}>
              {card.value}
            </div>
            <div style={{fontSize:".8rem",color:"#9ca3af",marginTop:"4px"}}>
              {card.note}
            </div>
          </div>
        ))}
      </div>

      {/* Middle: status + top items */}
      <div style={{display:"grid",gridTemplateColumns:"minmax(0,1.2fr) minmax(0,1fr)",gap:"18px",marginBottom:"28px"}}>
        <div style={{background:"white",borderRadius:"16px",padding:"20px 22px",boxShadow:"0 2px 10px rgba(0,0,0,.06)"}}>
          <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.1rem",color:"#2c1810",marginBottom:"14px"}}>
            Orders by Status
          </h3>
          {statusOrder.map(status => {
            const count = stats.byStatus?.[status] || 0;
            if (count === 0) return null;
            const total = stats.totalOrders || 1;
            const pct = Math.round((count / total) * 100);
            return (
              <div key={status}
                style={{
                  display:"flex",
                  justifyContent:"space-between",
                  alignItems:"center",
                  padding:"6px 0",
                  borderBottom:"1px solid #f5f5f5"
                }}>
                <span style={{fontSize:".88rem",fontWeight:600,color:"#374151"}}>
                  {status}
                </span>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <div style={{width:"90px",height:"6px",background:"#f3f4f6",borderRadius:"999px",overflow:"hidden"}}>
                    <div style={{width:pct+"%",height:"100%",background:"#d4a843",borderRadius:"999px"}} />
                  </div>
                  <span style={{fontSize:".85rem",color:"#111827",fontWeight:600}}>
                    {count} <span style={{color:"#9ca3af",fontWeight:400}}>({pct}%)</span>
                  </span>
                </div>
              </div>
            );
          })}
          {(!stats.byStatus || Object.keys(stats.byStatus).length === 0) && (
            <p style={{fontSize:".85rem",color:"#9ca3af",marginTop:"4px"}}>No orders yet.</p>
          )}
        </div>

        <div style={{background:"white",borderRadius:"16px",padding:"20px 22px",boxShadow:"0 2px 10px rgba(0,0,0,.06)"}}>
          <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.1rem",color:"#2c1810",marginBottom:"14px"}}>
            Top Selling Items
          </h3>
          {stats.topItems && stats.topItems.length > 0 ? (
            stats.topItems.map((item, idx) => (
              <div key={item.name}
                style={{
                  display:"flex",
                  justifyContent:"space-between",
                  alignItems:"center",
                  padding:"6px 0",
                  borderBottom:"1px solid #f5f5f5"
                }}>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{
                    width:"22px",
                    height:"22px",
                    borderRadius:"999px",
                    background:"#fbbf24",
                    color:"#2c1810",
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center",
                    fontSize:".8rem",
                    fontWeight:700
                  }}>
                    {idx + 1}
                  </span>
                  <span style={{fontSize:".88rem",color:"#374151",fontWeight:500}}>
                    {item.name}
                  </span>
                </div>
                <span style={{fontSize:".86rem",color:"#111827",fontWeight:600}}>
                  {item.qty} sold
                </span>
              </div>
            ))
          ) : (
            <p style={{fontSize:".85rem",color:"#9ca3af"}}>Not enough data yet.</p>
          )}
        </div>
      </div>

      {/* Bottom: last 7 days simple list */}
      <div style={{background:"white",borderRadius:"16px",padding:"20px 22px",boxShadow:"0 2px 10px rgba(0,0,0,.06)"}}>
        <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.1rem",color:"#2c1810",marginBottom:"12px"}}>
          Last 7 Days
        </h3>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(140px,1fr))",gap:"10px"}}>
          {stats.dailyRevenue?.map(d => (
            <div key={d.date}
              style={{
                padding:"10px 12px",
                borderRadius:"12px",
                background:"#fdf6ec",
                border:"1px solid #f5e6d0"
              }}>
              <div style={{fontSize:".8rem",color:"#6b7280"}}>{d.date}</div>
              <div style={{fontSize:"1rem",fontWeight:700,color:"#2c1810"}}>
                Rs. {d.revenue}
              </div>
              <div style={{fontSize:".78rem",color:"#9ca3af"}}>
                {d.count} orders
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
