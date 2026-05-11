import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { apiUrl } from "../config/api";

const validateName  = n => { if(!n.trim()) return "Name is required"; if(n.trim().length<2) return "Name must be at least 2 characters"; if(n.trim().length>50) return "Name must be under 50 characters"; if(!/^[a-zA-Z\s]+$/.test(n.trim())) return "Name can only contain letters and spaces"; return ""; };
const validateEmail = e => { if(!e.trim()) return "Email is required"; if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.trim())) return "Enter a valid email address"; return ""; };

export default function Register(){
  const [form, setForm]   = useState({name:"",email:"",password:""});
  const [errors,setErrors]= useState({name:"",email:""});
  const [touched,setTouched]=useState({name:false,email:false});
  const [msg,  setMsg]    = useState("");
  const [loading,setLoading]=useState(false);
  const navigate = useNavigate();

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

  const submit = async e => {
    e.preventDefault();
    setTouched({name:true,email:true});
    const errs = validate(form);
    setErrors(errs);
    if(errs.name||errs.email) return;
    setLoading(true);
    try {
      await axios.post(apiUrl("/api/auth/register"), form);
      setMsg("success");
      setTimeout(()=>navigate("/login"),1500);
    } catch(err){
      if(!err.response) setMsg("Cannot connect to server.");
      else setMsg(err.response?.data?.message||"Registration failed");
    } finally{ setLoading(false); }
  };

  const inputStyle = (field) => ({
    width:"100%", padding:"10px 14px",
    border: "2px solid "+(errors[field]&&touched[field]?"#f87171":touched[field]&&!errors[field]?"#34d399":"#e8d5b7"),
    borderRadius:"8px", fontFamily:"Poppins,sans-serif", fontSize:".9rem", outline:"none",
    background: errors[field]&&touched[field]?"#fff5f5":touched[field]&&!errors[field]?"#f0fdf4":"#fdf6ec",
    transition:"border-color .2s, background .2s"
  });

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <h2>Create Account</h2>
          <p>Join Brew and Bites today</p>
        </div>
        <form onSubmit={submit} noValidate>

          <div className="form-group">
            <label style={{display:"flex",justifyContent:"space-between"}}>
              <span>Full Name</span>
              {touched.name&&!errors.name&&<span style={{color:"#34d399",fontSize:".78rem",fontWeight:600}}>Looks good!</span>}
            </label>
            <input type="text" value={form.name} placeholder="Your full name"
              style={inputStyle("name")}
              onChange={e=>handleChange("name",e.target.value)}
              onBlur={()=>handleBlur("name")} />
            {touched.name&&errors.name&&(
              <div style={{color:"#dc2626",fontSize:".78rem",marginTop:"5px",display:"flex",alignItems:"center",gap:"4px"}}>
                <span>&#9888;</span> {errors.name}
              </div>
            )}
          </div>

          <div className="form-group">
            <label style={{display:"flex",justifyContent:"space-between"}}>
              <span>Email Address</span>
              {touched.email&&!errors.email&&<span style={{color:"#34d399",fontSize:".78rem",fontWeight:600}}>Looks good!</span>}
            </label>
            <input type="email" value={form.email} placeholder="you@example.com"
              style={inputStyle("email")}
              onChange={e=>handleChange("email",e.target.value)}
              onBlur={()=>handleBlur("email")} />
            {touched.email&&errors.email&&(
              <div style={{color:"#dc2626",fontSize:".78rem",marginTop:"5px",display:"flex",alignItems:"center",gap:"4px"}}>
                <span>&#9888;</span> {errors.email}
              </div>
            )}
          </div>

          <div className="form-group">
            <label>Password</label>
            <input type="password" value={form.password} placeholder="Create a password"
              className="form-input" required
              onChange={e=>setForm({...form,password:e.target.value})} />
          </div>

          {msg==="success"&&(
            <div style={{background:"#d1fae5",color:"#065f46",padding:"10px 14px",borderRadius:"8px",fontSize:".86rem",marginBottom:"14px"}}>
              &#10003; Account created! Redirecting to login...
            </div>
          )}
          {msg&&msg!=="success"&&(
            <div style={{background:"#fee2e2",color:"#991b1b",padding:"10px 14px",borderRadius:"8px",fontSize:".86rem",marginBottom:"14px"}}>
              &#9888; {msg}
            </div>
          )}

          <button className="submit-btn" disabled={loading}>
            {loading?"Creating Account...":"Create Account"}
          </button>
        </form>
        <p className="auth-link">Already have an account? <Link to="/login">Sign in</Link></p>
      </div>
    </div>
  );
}
