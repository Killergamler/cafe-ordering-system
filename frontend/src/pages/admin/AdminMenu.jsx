import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../../config/api";
const CATS = ["Coffee","Tea","Snacks","Desserts","Cold Drinks"];
const EMPTY = { name:"", description:"", price:"", category:"Coffee", image:"", available:true };

export default function AdminMenu() {
  const [items,   setItems]   = useState([]);
  const [form,    setForm]    = useState(EMPTY);
  const [editId,  setEditId]  = useState(null);
  const [show,    setShow]    = useState(false);
  const [delId,   setDelId]   = useState(null);
  const [saving,  setSaving]  = useState(false);
  const [cat,     setCat]     = useState("All");
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("cafeToken");

  useEffect(() => {
    const load = async () => {
      try {
        const { data } = await axios.get(apiUrl("/api/menu/all"), {
          headers: { Authorization: "Bearer " + token }
        });
        setItems(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const openAdd  = ()   => { setForm(EMPTY); setEditId(null); setShow(true); };
  const openEdit = item => {
    setForm({
      name: item.name,
      description: item.description,
      price: item.price,
      category: item.category,
      image: item.image,
      available: item.available
    });
    setEditId(item._id);
    setShow(true);
  };

  const save = async e => {
    e.preventDefault();
    setSaving(true);
    const payload = {
      ...form,
      price: Number(form.price),
      available: form.available ?? true
    };
    try {
      if (editId) {
        const { data } = await axios.put(apiUrl("/api/menu/" + editId), payload, {
          headers: { Authorization: "Bearer " + token }
        });
        setItems(prev => prev.map(i => (i._id === editId ? data : i)));
      } else {
        const { data } = await axios.post(apiUrl("/api/menu"), payload, {
          headers: { Authorization: "Bearer " + token }
        });
        setItems(prev => [data, ...prev]);
      }
      setShow(false);
    } catch (e) {
      alert(e.response?.data?.message || "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const del = async () => {
    try {
      await axios.delete(apiUrl("/api/menu/" + delId), {
        headers: { Authorization: "Bearer " + token }
      });
      setItems(prev => prev.filter(i => i._id !== delId));
    } catch (e) {
      alert("Delete failed");
    } finally {
      setDelId(null);
    }
  };

  const filtered = cat === "All" ? items : items.filter(i => i.category === cat);

  if (loading) {
    return (
      <div style={{padding:"40px 0",textAlign:"center",color:"#6b7280"}}>
        Loading menu items...
      </div>
    );
  }

  return (
    <div>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"24px",flexWrap:"wrap",gap:"16px"}}>
        <div>
          <h2 style={{fontFamily:"Playfair Display,serif",fontSize:"1.8rem",color:"#2c1810",margin:0}}>Menu Items</h2>
          <p style={{color:"#6b7280",fontSize:".88rem",marginTop:"4px"}}>Manage all dishes visible to customers.</p>
        </div>
        <button
          onClick={openAdd}
          style={{
            background:"#d4a843",
            color:"#2c1810",
            border:"none",
            padding:"10px 22px",
            borderRadius:"10px",
            cursor:"pointer",
            fontFamily:"Poppins,sans-serif",
            fontWeight:700,
            fontSize:".88rem"
          }}
        >
          + Add New Item
        </button>
      </div>

      <div style={{display:"flex",gap:"8px",flexWrap:"wrap",marginBottom:"18px"}}>
        {["All", ...CATS].map(c => (
          <button
            key={c}
            onClick={() => setCat(c)}
            style={{
              padding:"7px 16px",
              borderRadius:"999px",
              border:"none",
              cursor:"pointer",
              fontFamily:"Poppins,sans-serif",
              fontSize:".82rem",
              fontWeight:600,
              background: cat === c ? "#2c1810" : "#f5e6d0",
              color: cat === c ? "#d4a843" : "#2c1810"
            }}
          >
            {c}
          </button>
        ))}
      </div>

      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(280px,1fr))",gap:"18px"}}>
        {filtered.map(item => (
          <div
            key={item._id}
            style={{
              background:"white",
              borderRadius:"16px",
              overflow:"hidden",
              boxShadow:"0 2px 10px rgba(0,0,0,.06)",
              opacity: item.available ? 1 : 0.6
            }}
          >
            <div style={{height:"150px",overflow:"hidden",position:"relative",background:"#f5e6d0"}}>
              <img
                src={item.image || ("https://placehold.co/280x150?text=" + encodeURIComponent(item.name))}
                alt={item.name}
                style={{width:"100%",height:"100%",objectFit:"cover"}}
                onError={e => {
                  e.target.src = "https://placehold.co/280x150?text=" + encodeURIComponent(item.name);
                }}
              />
              <span
                style={{
                  position:"absolute",
                  top:"10px",
                  left:"10px",
                  background:"#d4a843",
                  color:"#2c1810",
                  padding:"3px 10px",
                  borderRadius:"999px",
                  fontSize:".72rem",
                  fontWeight:700
                }}
              >
                {item.category}
              </span>
              {!item.available && (
                <div
                  style={{
                    position:"absolute",
                    inset:0,
                    background:"rgba(0,0,0,.45)",
                    display:"flex",
                    alignItems:"center",
                    justifyContent:"center"
                  }}
                >
                  <span
                    style={{
                      background:"#991b1b",
                      color:"white",
                      padding:"4px 12px",
                      borderRadius:"999px",
                      fontSize:".78rem",
                      fontWeight:700
                    }}
                  >
                    UNAVAILABLE
                  </span>
                </div>
              )}
            </div>

            <div style={{padding:"14px 16px"}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"6px"}}>
                <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.05rem",color:"#2c1810",margin:0}}>
                  {item.name}
                </h3>
                <span style={{fontWeight:700,color:"#5c3317",fontSize:"1rem"}}>Rs. {item.price}</span>
              </div>
              <p style={{fontSize:".82rem",color:"#6b7280",marginBottom:"12px",lineHeight:"1.5"}}>
                {item.description || "No description"}
              </p>
              <div style={{display:"flex",gap:"8px"}}>
                <button
                  onClick={() => openEdit(item)}
                  style={{
                    flex:1,
                    padding:"8px",
                    background:"#2c1810",
                    color:"#d4a843",
                    border:"none",
                    borderRadius:"8px",
                    cursor:"pointer",
                    fontFamily:"Poppins,sans-serif",
                    fontSize:".82rem",
                    fontWeight:600
                  }}
                >
                  Edit
                </button>
                <button
                  onClick={() => setDelId(item._id)}
                  style={{
                    flex:1,
                    padding:"8px",
                    background:"#fee2e2",
                    color:"#991b1b",
                    border:"none",
                    borderRadius:"8px",
                    cursor:"pointer",
                    fontFamily:"Poppins,sans-serif",
                    fontSize:".82rem",
                    fontWeight:600
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {show && (
        <div
          style={{
            position:"fixed",
            inset:0,
            background:"rgba(0,0,0,.5)",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            padding:"20px",
            zIndex:50
          }}
        >
          <div
            style={{
              background:"white",
              borderRadius:"16px",
              padding:"28px",
              width:"100%",
              maxWidth:"520px",
              maxHeight:"90vh",
              overflowY:"auto"
            }}
          >
            <h3 style={{fontFamily:"Playfair Display,serif",fontSize:"1.4rem",color:"#2c1810",marginBottom:"20px"}}>
              {editId ? "Edit Item" : "Add New Item"}
            </h3>
            <form onSubmit={save}>
              {[["name","Item Name","text","e.g. Cappuccino"],["price","Price (Rs.)","number","e.g. 120"],["image","Image URL","text","https://..."]].map(([f,l,t,ph]) => (
                <div key={f} style={{marginBottom:"14px"}}>
                  <label style={{display:"block",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"6px"}}>{l}</label>
                  <input
                    type={t}
                    value={form[f]}
                    onChange={e => setForm({...form,[f]:e.target.value})}
                    placeholder={ph}
                    required={f !== "image"}
                    style={{
                      width:"100%",
                      padding:"10px 14px",
                      border:"2px solid #f5e6d0",
                      borderRadius:"8px",
                      fontFamily:"Poppins,sans-serif",
                      fontSize:".9rem",
                      outline:"none"
                    }}
                  />
                </div>
              ))}
              <div style={{marginBottom:"14px"}}>
                <label style={{display:"block",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"6px"}}>Description</label>
                <textarea
                  value={form.description}
                  onChange={e => setForm({...form,description:e.target.value})}
                  rows={2}
                  style={{
                    width:"100%",
                    padding:"10px 14px",
                    border:"2px solid #f5e6d0",
                    borderRadius:"8px",
                    fontFamily:"Poppins,sans-serif",
                    fontSize:".9rem",
                    outline:"none",
                    resize:"vertical"
                  }}
                />
              </div>
              <div style={{marginBottom:"14px"}}>
                <label style={{display:"block",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"6px"}}>Category</label>
                <select
                  value={form.category}
                  onChange={e => setForm({...form,category:e.target.value})}
                  style={{
                    width:"100%",
                    padding:"10px 14px",
                    border:"2px solid #f5e6d0",
                    borderRadius:"8px",
                    fontFamily:"Poppins,sans-serif",
                    fontSize:".9rem"
                  }}
                >
                  {CATS.map(c => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div style={{marginBottom:"18px",display:"flex",alignItems:"center",gap:"8px"}}>
                <input
                  type="checkbox"
                  id="avail"
                  checked={form.available}
                  onChange={e => setForm({...form,available:e.target.checked})}
                  style={{width:"18px",height:"18px",cursor:"pointer"}}
                />
                <label htmlFor="avail" style={{fontSize:".88rem",fontWeight:600,color:"#2c1810",cursor:"pointer"}}>
                  Available on customer menu
                </label>
              </div>
              {form.image && (
                <img
                  src={form.image}
                  alt="preview"
                  style={{width:"100%",height:"140px",objectFit:"cover",borderRadius:"8px",marginBottom:"16px"}}
                  onError={e => {
                    e.target.style.display = "none";
                  }}
                />
              )}
              <div style={{display:"flex",gap:"10px"}}>
                <button
                  type="button"
                  onClick={() => setShow(false)}
                  style={{
                    flex:1,
                    padding:"11px",
                    background:"#f5e6d0",
                    color:"#2c1810",
                    border:"none",
                    borderRadius:"8px",
                    cursor:"pointer",
                    fontFamily:"Poppins,sans-serif",
                    fontWeight:600
                  }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  style={{
                    flex:1,
                    padding:"11px",
                    background:"#2c1810",
                    color:"#d4a843",
                    border:"none",
                    borderRadius:"8px",
                    cursor:"pointer",
                    fontFamily:"Poppins,sans-serif",
                    fontWeight:700,
                    opacity: saving ? .7 : 1
                  }}
                >
                  {saving ? "Saving..." : editId ? "Save Changes" : "Add Item"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {delId && (
        <div
          style={{
            position:"fixed",
            inset:0,
            background:"rgba(0,0,0,.5)",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            zIndex:60
          }}
        >
          <div
            style={{
              background:"white",
              borderRadius:"16px",
              padding:"26px",
              maxWidth:"340px",
              textAlign:"center"
            }}
          >
            <h3 style={{fontFamily:"Playfair Display,serif",color:"#2c1810",marginBottom:"8px"}}>Delete this item?</h3>
            <p style={{color:"#6b7280",fontSize:".86rem",marginBottom:"20px"}}>This action cannot be undone.</p>
            <div style={{display:"flex",gap:"10px",justifyContent:"center"}}>
              <button
                onClick={() => setDelId(null)}
                style={{
                  padding:"9px 20px",
                  background:"#f5e6d0",
                  color:"#2c1810",
                  border:"none",
                  borderRadius:"8px",
                  cursor:"pointer",
                  fontFamily:"Poppins,sans-serif",
                  fontWeight:600
                }}
              >
                Cancel
              </button>
              <button
                onClick={del}
                style={{
                  padding:"9px 20px",
                  background:"#991b1b",
                  color:"white",
                  border:"none",
                  borderRadius:"8px",
                  cursor:"pointer",
                  fontFamily:"Poppins,sans-serif",
                  fontWeight:700
                }}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
