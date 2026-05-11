import React, { useEffect, useState } from "react";
import axios from "axios";
import { apiUrl } from "../../config/api";

const validateName  = n => { if(!n.trim()) return "Name is required"; if(n.trim().length<2) return "Name must be at least 2 characters"; if(n.trim().length>50) return "Name must be under 50 characters"; if(!/^[a-zA-Z\s]+$/.test(n.trim())) return "Name can only contain letters and spaces"; return ""; };
const validateEmail = e => { if(!e.trim()) return "Email is required"; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())) return "Enter a valid email address"; return ""; };

export default function AdminStaff(){
  const [staff,  setStaff]  = useState([]);
  const [form,   setForm]   = useState({name:"",email:"",password:""});
  const [errors, setErrors] = useState({name:"",email:""});
  const [touched,setTouched]= useState({name:false,email:false});
  const [msg,    setMsg]    = useState("");
  const [delId,  setDelId]  = useState(null);
  const [saving, setSaving] = useState(false);
  const token = localStorage.getItem("cafeToken");

  useEffect(()=>{ axios.get(apiUrl("/api/auth/staff"),{headers:{Authorization:"Bearer "+token}}).then(r=>setStaff(r.data)).catch(console.error); },[]);

  const validate = f => ({ name:validateName(f.name), email:validateEmail(f.email) });

  const handleChange = (field, value) => {
    const updated = {...form,[field]:value};
    setForm(updated);
    if(touched[field]){
      setErrors(e=>({...e,[field]: field==="name"?validateName(value):validateEmail(value)}));
    }
  };

  const handleBlur = field => {
    setTouched(t=>({...t,[field]:true}));
    setErrors(e=>({...e,[field]: field==="name"?validateName(form[field]):validateEmail(form[field])}));
  };

  const create = async e => {
    e.preventDefault();
    setTouched({name:true,email:true});
    const errs = validate(form);
    setErrors(errs);
    if(errs.name||errs.email) return;
    setSaving(true); setMsg("");
    try {
      const{data}=await axios.post(apiUrl("/api/auth/create-staff"),form,{headers:{Authorization:"Bearer "+token}});
      setStaff(p=>[data.user,...p]);
      setForm({name:"",email:"",password:""});
      setTouched({name:false,email:false});
      setErrors({name:"",email:""});
      setMsg("success");
    } catch(e){ setMsg(e.response?.data?.message||"Failed to create staff"); }
    finally{ setSaving(false); }
  };

  const del = async()=>{ await axios.delete(apiUrl("/api/auth/staff/"+delId),{headers:{Authorization:"Bearer "+token}}); setStaff(p=>p.filter(s=>s._id!==delId)); setDelId(null); };

  const inputStyle = field => ({
    width:"100%", padding:"10px 14px",
    border:"2px solid "+(errors[field]&&touched[field]?"#f87171":touched[field]&&!errors[field]?"#34d399":"#e8d5b7"),
    borderRadius:"8px", fontFamily:"Poppins,sans-serif", fontSize:".9rem", outline:"none",
    background: errors[field]&&touched[field]?"#fff5f5":touched[field]&&!errors[field]?"#f0fdf4":"white",
    transition:"border-color .2s,background .2s"
  });

  return (
    <div>
      <h2 style={{fontFamily:"serif",fontSize:"1.8rem",color:"#2c1810",marginBottom:"28px"}}>Staff Accounts</h2>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"28px",alignItems:"start"}}>

        <div style={{background:"white",borderRadius:"14px",padding:"24px",boxShadow:"0 2px 10px rgba(0,0,0,.06)"}}>
          <h3 style={{fontFamily:"serif",fontSize:"1.2rem",color:"#2c1810",marginBottom:"18px"}}>Create Staff Account</h3>
          <form onSubmit={create} noValidate>

            <div style={{marginBottom:"16px"}}>
              <label style={{display:"flex",justifyContent:"space-between",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"5px"}}>
                <span>Full Name</span>
                {touched.name&&!errors.name&&<span style={{color:"#34d399",fontSize:".76rem"}}>Looks good!</span>}
              </label>
              <input type="text" value={form.name} placeholder="Staff member name"
                style={inputStyle("name")}
                onChange={e=>handleChange("name",e.target.value)}
                onBlur={()=>handleBlur("name")} />
              {touched.name&&errors.name&&(
                <div style={{color:"#dc2626",fontSize:".76rem",marginTop:"4px",display:"flex",alignItems:"center",gap:"4px"}}>
                  <span>&#9888;</span> {errors.name}
                </div>
              )}
            </div>

            <div style={{marginBottom:"16px"}}>
              <label style={{display:"flex",justifyContent:"space-between",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"5px"}}>
                <span>Email</span>
                {touched.email&&!errors.email&&<span style={{color:"#34d399",fontSize:".76rem"}}>Looks good!</span>}
              </label>
              <input type="email" value={form.email} placeholder="staff@cafe.com"
                style={inputStyle("email")}
                onChange={e=>handleChange("email",e.target.value)}
                onBlur={()=>handleBlur("email")} />
              {touched.email&&errors.email&&(
                <div style={{color:"#dc2626",fontSize:".76rem",marginTop:"4px",display:"flex",alignItems:"center",gap:"4px"}}>
                  <span>&#9888;</span> {errors.email}
                </div>
              )}
            </div>

            <div style={{marginBottom:"16px"}}>
              <label style={{display:"block",fontSize:".83rem",fontWeight:600,color:"#2c1810",marginBottom:"5px"}}>Password</label>
              <input type="password" value={form.password} placeholder="Set a password" required
                style={{width:"100%",padding:"10px 14px",border:"2px solid #e8d5b7",borderRadius:"8px",fontFamily:"Poppins,sans-serif",fontSize:".9rem",outline:"none"}}
                onChange={e=>setForm({...form,password:e.target.value})} />
            </div>

            {msg==="success"&&<div style={{background:"#d1fae5",color:"#065f46",padding:"10px 14px",borderRadius:"8px",fontSize:".84rem",marginBottom:"12px"}}>&#10003; Staff account created successfully!</div>}
            {msg&&msg!=="success"&&<div style={{background:"#fee2e2",color:"#991b1b",padding:"10px 14px",borderRadius:"8px",fontSize:".84rem",marginBottom:"12px"}}>&#9888; {msg}</div>}

            <button type="submit" disabled={saving}
              style={{width:"100%",padding:"12px",background:"#2c1810",color:"#d4a843",border:"none",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:700,fontSize:".9rem",opacity:saving?.7:1}}>
              {saving?"Creating...":"Create Staff Account"}
            </button>
          </form>
        </div>

        <div>
          <h3 style={{fontFamily:"serif",fontSize:"1.2rem",color:"#2c1810",marginBottom:"16px"}}>Staff Members ({staff.length})</h3>
          {staff.length===0
            ?<p style={{color:"#6b7280",fontSize:".88rem",background:"white",padding:"20px",borderRadius:"12px",textAlign:"center"}}>No staff accounts yet.</p>
            :staff.map(s=>(
              <div key={s._id} style={{background:"white",borderRadius:"12px",padding:"16px 18px",marginBottom:"10px",boxShadow:"0 2px 8px rgba(0,0,0,.05)",display:"flex",justifyContent:"space-between",alignItems:"center"}}>
                <div>
                  <div style={{fontWeight:600,color:"#2c1810",fontSize:".92rem"}}>{s.name}</div>
                  <div style={{fontSize:".8rem",color:"#6b7280",marginTop:"2px"}}>{s.email}</div>
                  <div style={{fontSize:".72rem",color:"#a0aec0",marginTop:"2px"}}>Joined {new Date(s.createdAt).toLocaleDateString()}</div>
                </div>
                <button onClick={()=>setDelId(s._id)}
                  style={{background:"#fee2e2",color:"#991b1b",border:"none",padding:"7px 16px",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:600,fontSize:".8rem"}}>
                  Remove
                </button>
              </div>
            ))
          }
        </div>
      </div>

      {delId&&(
        <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,.5)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <div style={{background:"white",borderRadius:"16px",padding:"32px",maxWidth:"360px",textAlign:"center"}}>
            <h3 style={{fontFamily:"serif",color:"#2c1810",marginBottom:"8px"}}>Remove Staff?</h3>
            <p style={{color:"#6b7280",fontSize:".86rem",marginBottom:"22px"}}>This will delete the account permanently.</p>
            <div style={{display:"flex",gap:"10px",justifyContent:"center"}}>
              <button onClick={()=>setDelId(null)} style={{padding:"10px 24px",background:"#f5e6d0",color:"#2c1810",border:"none",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:600}}>Cancel</button>
              <button onClick={del} style={{padding:"10px 24px",background:"#991b1b",color:"white",border:"none",borderRadius:"8px",cursor:"pointer",fontFamily:"Poppins,sans-serif",fontWeight:700}}>Remove</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
