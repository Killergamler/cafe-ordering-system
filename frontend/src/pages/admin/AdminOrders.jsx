import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../../config/api";
const ST = ["Pending","Preparing","Ready","Delivered","Cancelled"];
const SC = {Pending:{bg:"#fef3c7",color:"#92400e"},Preparing:{bg:"#dbeafe",color:"#1e40af"},Ready:{bg:"#d1fae5",color:"#065f46"},Delivered:{bg:"#e0f2fe",color:"#0369a1"},Cancelled:{bg:"#fee2e2",color:"#991b1b"}};
export default function AdminOrders(){
  const [orders,setOrders] = useState([]);
  const [filter,setFilter] = useState("All");
  const [loading,setLoading] = useState(true);
  const token = localStorage.getItem("cafeToken");
  useEffect(()=>{ fetch(); const t=setInterval(fetch,10000); return()=>clearInterval(t); },[]);
  const fetch = async()=>{ try{const{data}=await axios.get(apiUrl("/api/orders/all"),{headers:{Authorization:"Bearer "+token}});setOrders(data);}catch(e){console.error(e);}finally{setLoading(false);} };
  const setStatus = async(id,status)=>{ await axios.put(apiUrl("/api/orders/"+id+"/status"),{status},{headers:{Authorization:"Bearer "+token}}); setOrders(p=>p.map(o=>o._id===id?{...o,status}:o)); };
  const filtered = filter==="All"?orders:orders.filter(o=>o.status===filter);
  const counts = ST.reduce((a,s)=>({...a,[s]:orders.filter(o=>o.status===s).length}),{});
  if(loading) return <p style={{color:"#6b7280"}}>Loading...</p>;
  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"24px"}}>
        <h2 style={{fontFamily:"serif",fontSize:"1.8rem",color:"#2c1810"}}>All Orders</h2>
        <button onClick={fetch} style={{background:"#2c1810",color:"#d4a843",border:"none",padding:"9px 20px",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:600}}>Refresh</button>
      </div>
      <div style={{display:"flex",gap:"10px",flexWrap:"wrap",marginBottom:"24px"}}>
        {[["All",orders.length,"#f5e6d0","#2c1810"],...ST.map(s=>[s,counts[s],SC[s].bg,SC[s].color])].map(([s,c,bg,col])=>(
          <div key={s} onClick={()=>setFilter(s)} style={{background:filter===s?"#2c1810":bg,color:filter===s?"#d4a843":col,padding:"10px 18px",borderRadius:"10px",cursor:"pointer",textAlign:"center",border:filter===s?"2px solid #d4a843":"2px solid transparent",transition:"all .2s",minWidth:"80px"}}>
            <div style={{fontSize:"1.3rem",fontWeight:700}}>{c}</div>
            <div style={{fontSize:".7rem",fontWeight:600,textTransform:"uppercase",letterSpacing:".5px"}}>{s}</div>
          </div>
        ))}
      </div>
      <div style={{display:"grid",gap:"14px"}}>
        {filtered.map(o=>(
          <div key={o._id} style={{background:"white",borderRadius:"14px",padding:"20px 24px",boxShadow:"0 2px 10px rgba(0,0,0,.06)",borderLeft:"4px solid "+(SC[o.status]?.color||"#d4a843")}}>
            <div style={{display:"flex",justifyContent:"space-between",flexWrap:"wrap",gap:"10px",marginBottom:"12px"}}>
              <div>
                <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                  <span style={{fontWeight:700,color:"#2c1810"}}>#{o._id.slice(-6).toUpperCase()}</span>
                  <span style={{background:SC[o.status]?.bg,color:SC[o.status]?.color,padding:"3px 12px",borderRadius:"20px",fontSize:".72rem",fontWeight:700,textTransform:"uppercase"}}>{o.status}</span>
                </div>
                <div style={{fontSize:".78rem",color:"#6b7280",marginTop:"4px"}}>Table #{o.tableNumber} | {o.paymentMethod} | {o.user?.name} | {new Date(o.createdAt).toLocaleString()}</div>
              </div>
              <span style={{fontWeight:700,fontSize:"1.1rem",color:"#2c1810"}}>Rs. {o.totalAmount}</span>
            </div>
            <div style={{background:"#fdf6ec",borderRadius:"8px",padding:"10px 14px",marginBottom:"14px"}}>
              {o.items.map((i,idx)=><div key={idx} style={{display:"flex",justifyContent:"space-between",fontSize:".84rem",padding:"3px 0"}}><span>{i.name} x{i.quantity}</span><span style={{color:"#6b7280"}}>Rs.{i.price*i.quantity}</span></div>)}
            </div>
            <div style={{display:"flex",gap:"6px",flexWrap:"wrap",alignItems:"center"}}>
              <span style={{fontSize:".78rem",color:"#6b7280",fontWeight:600,marginRight:"4px"}}>Status:</span>
              {ST.map(s=><button key={s} onClick={()=>setStatus(o._id,s)} style={{padding:"5px 14px",borderRadius:"20px",border:"none",cursor:"pointer",fontSize:".75rem",fontWeight:600,fontFamily:"Poppins,sans-serif",background:o.status===s?SC[s].color:SC[s].bg,color:o.status===s?"white":SC[s].color,transition:"all .2s"}}>{s}</button>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
