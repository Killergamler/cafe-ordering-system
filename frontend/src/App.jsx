import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar    from "./components/Navbar";
import Cart      from "./components/Cart";
import Home      from "./pages/Home";
import Menu      from "./pages/Menu";
import Checkout  from "./pages/Checkout";
import Orders    from "./pages/Orders";
import Login     from "./pages/Login";
import Register  from "./pages/Register";
import AdminPanel from "./pages/admin/AdminPanel";
import StaffPanel from "./pages/staff/StaffPanel";
import "./App.css";

const role = () => JSON.parse(localStorage.getItem("cafeUser")||"null")?.role;
const AdminRoute = ({children}) => role()==="admin" ? children : <Navigate to="/login"/>;
const StaffRoute = ({children}) => ["admin","staff"].includes(role()) ? children : <Navigate to="/login"/>;

class EB extends React.Component {
  constructor(p){super(p);this.state={err:false,msg:""};}
  static getDerivedStateFromError(e){return{err:true,msg:e.message};}
  render(){return this.state.err?<div style={{padding:"40px",textAlign:"center"}}><h2 style={{color:"#991b1b"}}>Error</h2><p style={{color:"#6b7280",margin:"12px 0"}}>{this.state.msg}</p><button onClick={()=>window.location.reload()} style={{background:"#2c1810",color:"#d4a843",border:"none",padding:"10px 24px",borderRadius:"8px",cursor:"pointer"}}>Reload</button></div>:this.props.children;}
}

export default function App(){
  return (
    <EB><CartProvider><BrowserRouter future={{v7_startTransition:true,v7_relativeSplatPath:true}}>
      <Routes>
        <Route path="/admin/*"  element={<AdminRoute><AdminPanel/></AdminRoute>}/>
        <Route path="/staff/*"  element={<StaffRoute><StaffPanel/></StaffRoute>}/>
        <Route path="/*" element={
          <><Navbar/><Cart/>
            <Routes>
              <Route path="/"         element={<Home/>}/>
              <Route path="/menu"     element={<Menu/>}/>
              <Route path="/checkout" element={<Checkout/>}/>
              <Route path="/orders"   element={<Orders/>}/>
              <Route path="/login"    element={<Login/>}/>
              <Route path="/register" element={<Register/>}/>
            </Routes>
          </>
        }/>
      </Routes>
    </BrowserRouter></CartProvider></EB>
  );
}