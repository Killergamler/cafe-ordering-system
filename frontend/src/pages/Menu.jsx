import React, { useEffect, useState } from "react";
import axios from "axios";
import { useCart } from "../context/CartContext";
import { apiUrl } from "../config/api";


export default function Menu() {
  const [items, setItems]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [category, setCategory] = useState("All");
  const [search, setSearch]     = useState("");
  const { addToCart, count }    = useCart();   // expects addToCart from CartContext

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(apiUrl("/api/menu"));
        setItems(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const handleAddToCart = (item) => {
    if (typeof addToCart === "function") {
      addToCart(item);
    } else {
      console.warn("addToCart is not defined in CartContext");
    }
  };

  const filtered = items.filter(i => {
    if (category !== "All" && i.category !== category) return false;
    if (search && !i.name.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  if (loading) {
    return (
      <div style={{padding:"80px 20px", textAlign:"center", color:"#6b7280", fontFamily:"Poppins,sans-serif"}}>
        <div style={{width:"40px",height:"40px",border:"4px solid #e5e7eb",borderTopColor:"#d4a843",borderRadius:"50%",margin:"0 auto 16px"}} />
        Loading menu...
      </div>
    );
  }

  if (!items.length) {
    return (
      <div style={{padding:"80px 20px", textAlign:"center", color:"#6b7280", fontFamily:"Poppins,sans-serif"}}>
        <h2 style={{fontFamily:"Playfair Display,serif",color:"#2c1810",marginBottom:"8px"}}>No items available</h2>
        <p style={{fontSize:".9rem"}}>Please check back later. The cafe has not added any menu items yet.</p>
      </div>
    );
  }

  const cats = ["All", "Coffee", "Tea", "Snacks", "Desserts", "Cold Drinks"];

  return (
    <div style={{maxWidth:"1120px",margin:"0 auto",padding:"32px 20px 48px",fontFamily:"Poppins,sans-serif"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"24px",flexWrap:"wrap",gap:"16px"}}>
        <div>
          <div style={{fontSize:".8rem",textTransform:"uppercase",letterSpacing:"1px",color:"#a16207",fontWeight:600}}>Our Menu</div>
          <h1 style={{fontFamily:"Playfair Display,serif",fontSize:"2rem",color:"#2c1810"}}>Brew &amp; Bites Selection</h1>
          <p style={{color:"#6b7280",fontSize:".9rem",marginTop:"4px"}}>Freshly brewed coffee, handcrafted beverages and cafe favourites.</p>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
          <span style={{fontSize:".8rem",color:"#6b7280"}}>Items</span>
          <span style={{background:"#2c1810",color:"#d4a843",padding:"4px 10px",borderRadius:"999px",fontSize:".82rem",fontWeight:600}}>
            {items.length}
          </span>
          <span style={{marginLeft:"12px",fontSize:".8rem",color:"#6b7280"}}>Cart</span>
          <span style={{background:"#facc15",color:"#2c1810",padding:"4px 10px",borderRadius:"999px",fontSize:".82rem",fontWeight:700}}>
            {typeof count === "number" ? count : 0}
          </span>
        </div>
      </div>

      <div style={{display:"flex",flexWrap:"wrap",gap:"12px",marginBottom:"20px",alignItems:"center"}}>
        {cats.map(c => (
          <button key={c} onClick={() => setCategory(c)}
            style={{
              padding:"7px 16px",
              borderRadius:"999px",
              border:"none",
              cursor:"pointer",
              fontSize:".82rem",
              fontWeight:600,
              fontFamily:"Poppins,sans-serif",
              background: category===c ? "#2c1810" : "#f5e6d0",
              color: category===c ? "#d4a843" : "#2c1810",
              transition:"all .15s"
            }}>
            {c}
          </button>
        ))}
        <div style={{marginLeft:"auto",flexGrow:1,maxWidth:"260px"}}>
          <div style={{position:"relative"}}>
            <input
              type="text"
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search drinks or snacks..."
              style={{
                width:"100%",padding:"8px 30px 8px 12px",
                borderRadius:"999px",border:"1px solid #e5e7eb",
                fontFamily:"Poppins,sans-serif",fontSize:".86rem",outline:"none",
                background:"#f9fafb"
              }}
            />
            <span style={{position:"absolute",right:"10px",top:"50%",transform:"translateY(-50%)",fontSize:".8rem",color:"#9ca3af"}}>⌕</span>
          </div>
        </div>
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(260px,1fr))",gap:"18px"}}>
        {filtered.map(item => (
          <div key={item._id} style={{
            background:"white",
            borderRadius:"16px",
            overflow:"hidden",
            boxShadow:"0 2px 12px rgba(0,0,0,.06)",
            display:"flex",
            flexDirection:"column"
          }}>
            <div style={{height:"160px",overflow:"hidden",position:"relative",background:"#f5e6d0"}}>
              <img
                src={item.image || ("https://placehold.co/320x200?text="+encodeURIComponent(item.name))}
                alt={item.name}
                style={{width:"100%",height:"100%",objectFit:"cover"}}
                onError={e => { e.target.src = "https://placehold.co/320x200?text="+encodeURIComponent(item.name); }}
              />
              <span style={{
                position:"absolute",top:"10px",left:"10px",
                background:"rgba(44,24,16,.9)",color:"#facc15",
                padding:"3px 10px",borderRadius:"999px",
                fontSize:".75rem",fontWeight:600
              }}>
                {item.category}
              </span>
            </div>
            <div style={{padding:"14px 16px",flex:1,display:"flex",flexDirection:"column"}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:"6px",alignItems:"flex-start"}}>
                <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.1rem",color:"#2c1810",margin:0}}>
                  {item.name}
                </h3>
                <span style={{fontWeight:700,color:"#5c3317",fontSize:"1rem"}}>
                  Rs. {item.price}
                </span>
              </div>
              <p style={{fontSize:".82rem",color:"#6b7280",marginBottom:"12px",lineHeight:"1.5",flex:1}}>
                {item.description || "A freshly prepared cafe favourite from our kitchen."}
              </p>
              <button
                onClick={() => handleAddToCart(item)}
                style={{
                  marginTop:"auto",
                  background:"#2c1810",
                  color:"#d4a843",
                  border:"none",
                  padding:"9px 14px",
                  borderRadius:"999px",
                  cursor:"pointer",
                  fontFamily:"Poppins,sans-serif",
                  fontWeight:600,
                  fontSize:".85rem",
                  display:"flex",
                  alignItems:"center",
                  justifyContent:"center",
                  gap:"6px"
                }}
              >
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
