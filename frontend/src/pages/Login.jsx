import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";
import { apiUrl } from "../config/api";
export default function Login() {
  const [form, setForm] = useState({ email:"", password:"" });
  const [err,  setErr]  = useState("");
  const navigate = useNavigate();
  const submit = async e => {
    e.preventDefault();
    try {
      const { data } = await axios.post(apiUrl("/api/auth/login"), form);
      localStorage.setItem("cafeToken", data.token);
      localStorage.setItem("cafeUser",  JSON.stringify(data.user));
      const nextPath =
        data?.user?.role === "admin"
          ? "/admin"
          : data?.user?.role === "staff"
            ? "/staff"
            : "/menu";
      navigate(nextPath);
    } catch(err) {
      localStorage.removeItem("cafeToken");
      localStorage.removeItem("cafeUser");
      if (!err.response) {
        setErr("Cannot connect to server. Make sure backend is running on port 5000.");
      } else {
        setErr(err.response?.data?.message || "Invalid credentials");
      }
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div style={{fontSize:"3rem"}}>&#9749;</div>
          <h2>Welcome Back</h2>
          <p>Sign in to your account</p>
        </div>
        <form onSubmit={submit}>
          <div className="form-group">
            <label>Email Address</label>
            <input className="form-input" type="email" value={form.email}
              onChange={e=>setForm({...form,email:e.target.value})}
              placeholder="you@example.com" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input className="form-input" type="password" value={form.password}
              onChange={e=>setForm({...form,password:e.target.value})}
              placeholder="Enter your password" required />
          </div>
          {err && (
            <div style={{background:"#fee2e2",color:"#991b1b",padding:"10px 14px",borderRadius:"8px",fontSize:".88rem",marginBottom:"14px"}}>
              &#9888; {err}
            </div>
          )}
          <button className="submit-btn">Sign In &rarr;</button>
        </form>
        <p className="auth-link">No account? <Link to="/register">Create one</Link></p>
      </div>
    </div>
  );
}
