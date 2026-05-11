import { useState, useEffect, useCallback } from "react";
import axios from "axios";

const API = "http://localhost:5000/api";

const STATUS_CONFIG = {
  pending:   { label: "Pending",   color: "#f59e0b" },
  preparing: { label: "Preparing", color: "#3b82f6" },
  ready:     { label: "Ready",     color: "#10b981" },
  delivered: { label: "Delivered", color: "#6366f1" },
  cancelled: { label: "Cancelled", color: "#ef4444" },
};

const nextStatus = { pending: "preparing", preparing: "ready", ready: "delivered" };

export default function StaffPanel() {
  const [orders, setOrders]   = useState([]);
  const [filter, setFilter]   = useState("pending");
  const [loading, setLoading] = useState(false);
  const [time, setTime]       = useState(new Date());
  const token = localStorage.getItem("token");

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    try {
      const res = await axios.get(`${API}/orders/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setOrders(res.data);
    } catch (e) { console.error(e); }
    setLoading(false);
  }, [token]);

  useEffect(() => {
    fetchOrders();
    const i = setInterval(fetchOrders, 30000);
    return () => clearInterval(i);
  }, [fetchOrders]);

  useEffect(() => {
    const i = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(i);
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`${API}/orders/${id}/status`, { status }, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchOrders();
    } catch (e) { console.error(e); }
  };

  const today = new Date().toDateString();
  const todayOrders    = orders.filter(o => new Date(o.createdAt).toDateString() === today);
  const pendingOrders  = orders.filter(o => o.status === "pending");
  const completedToday = todayOrders.filter(o => o.status === "delivered");
  const totalSales     = todayOrders.filter(o => o.status !== "cancelled").reduce((s, o) => s + (o.totalAmount || o.total || 0), 0);
  const filtered       = orders.filter(o => o.status === filter);

  return (
    <div style={{ minHeight: "100vh", background: "#0f172a", fontFamily: "Arial, sans-serif" }}>

      {/* HEADER */}
      <div style={{ background: "#1e293b", borderBottom: "2px solid #f59e0b44", padding: "14px 28px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div style={{ color: "#f59e0b", fontWeight: 800, fontSize: 22 }}>Brew and Bites</div>
          <div style={{ color: "#475569", fontSize: 12 }}>Kitchen Staff Dashboard</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ color: "#94a3b8", fontSize: 13, background: "#0f172a", padding: "6px 14px", borderRadius: 8 }}>
            {time.toLocaleTimeString()}
          </div>
          <span style={{ background: "#f59e0b22", color: "#f59e0b", border: "1px solid #f59e0b55", borderRadius: 8, padding: "6px 14px", fontSize: 13, fontWeight: 700 }}>
            Staff
          </span>
          <button onClick={fetchOrders} disabled={loading} style={{ background: "#f59e0b", color: "#000", border: "none", borderRadius: 8, padding: "8px 18px", fontWeight: 700, cursor: "pointer" }}>
            {loading ? "Loading..." : "Refresh"}
          </button>
          <button onClick={() => { localStorage.clear(); window.location.href = "/login"; }} style={{ background: "transparent", color: "#ef4444", border: "1px solid #ef4444", borderRadius: 8, padding: "8px 16px", fontWeight: 600, cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </div>

      <div style={{ padding: "24px 28px" }}>

        {/* KPI CARDS */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 24 }}>
          <div style={{ background: "#1e293b", borderRadius: 14, border: "1px solid #334155", padding: "22px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#f1f5f9" }}>{todayOrders.length}</div>
            <div style={{ color: "#64748b", fontSize: 13, fontWeight: 700, marginTop: 6, letterSpacing: 1 }}>TOTAL ORDERS TODAY</div>
          </div>
          <div onClick={() => setFilter("pending")} style={{ background: "#fef3c711", borderRadius: 14, border: "2px solid #f59e0b55", padding: "22px 16px", textAlign: "center", cursor: "pointer" }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#f59e0b" }}>{pendingOrders.length}</div>
            <div style={{ color: "#f59e0b99", fontSize: 13, fontWeight: 700, marginTop: 6, letterSpacing: 1 }}>PENDING ORDERS</div>
            {pendingOrders.length > 0 && <div style={{ marginTop: 8, background: "#ef4444", color: "#fff", borderRadius: 20, padding: "3px 10px", fontSize: 11, fontWeight: 700, display: "inline-block" }}>Needs Attention</div>}
          </div>
          <div onClick={() => setFilter("delivered")} style={{ background: "#d1fae511", borderRadius: 14, border: "2px solid #10b98155", padding: "22px 16px", textAlign: "center", cursor: "pointer" }}>
            <div style={{ fontSize: 40, fontWeight: 900, color: "#10b981" }}>{completedToday.length}</div>
            <div style={{ color: "#10b98199", fontSize: 13, fontWeight: 700, marginTop: 6, letterSpacing: 1 }}>COMPLETED TODAY</div>
          </div>
          <div style={{ background: "#dbeafe11", borderRadius: 14, border: "2px solid #3b82f655", padding: "22px 16px", textAlign: "center" }}>
            <div style={{ fontSize: 36, fontWeight: 900, color: "#3b82f6" }}>Rs.{totalSales.toLocaleString()}</div>
            <div style={{ color: "#3b82f699", fontSize: 13, fontWeight: 700, marginTop: 6, letterSpacing: 1 }}>TOTAL SALES TODAY</div>
          </div>
        </div>

        {/* CREATE ORDER BUTTON */}
        <div style={{ marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
          <button onClick={() => window.location.href = "/menu"} style={{ background: "linear-gradient(135deg,#f59e0b,#f97316)", color: "#000", border: "none", borderRadius: 12, padding: "14px 32px", fontWeight: 800, fontSize: 16, cursor: "pointer" }}>
            + Create New Order
          </button>
          <span style={{ color: "#475569", fontSize: 13 }}>Go to menu and place order for table</span>
        </div>

        {/* STATUS TABS */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          {Object.entries(STATUS_CONFIG).map(([key, cfg]) => (
            <button key={key} onClick={() => setFilter(key)} style={{ background: filter === key ? cfg.color : "#1e293b", color: filter === key ? "#fff" : "#94a3b8", border: `2px solid ${filter === key ? cfg.color : "#334155"}`, borderRadius: 10, padding: "8px 18px", fontWeight: 700, fontSize: 13, cursor: "pointer" }}>
              {cfg.label} ({orders.filter(o => o.status === key).length})
            </button>
          ))}
        </div>

        {/* ORDERS */}
        {filtered.length === 0 ? (
          <div style={{ background: "#1e293b", borderRadius: 16, padding: "60px", textAlign: "center", border: "1px dashed #334155" }}>
            <div style={{ color: "#64748b", fontSize: 16, fontWeight: 600 }}>No {STATUS_CONFIG[filter].label} Orders</div>
            <div style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>Orders will appear here automatically</div>
          </div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(300px,1fr))", gap: 16 }}>
            {filtered.map(order => (
              <div key={order._id} style={{ background: "#1e293b", borderRadius: 16, border: "1px solid #334155", overflow: "hidden" }}>
                <div style={{ padding: "14px 18px", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div>
                    <div style={{ color: "#f1f5f9", fontWeight: 800 }}>Order #{order._id.slice(-6).toUpperCase()}</div>
                    <div style={{ color: "#64748b", fontSize: 12 }}>{new Date(order.createdAt).toLocaleTimeString()}</div>
                  </div>
                  <span style={{ background: STATUS_CONFIG[order.status].color, color: "#fff", borderRadius: 20, padding: "4px 12px", fontSize: 12, fontWeight: 700 }}>
                    {STATUS_CONFIG[order.status].label}
                  </span>
                </div>
                <div style={{ padding: "14px 18px" }}>
                  {order.items?.map((item, i) => (
                    <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "5px 0", borderBottom: "1px solid #0f172a" }}>
                      <span style={{ color: "#e2e8f0", fontSize: 14 }}>{item.name || item.menuItem?.name}</span>
                      <span style={{ color: "#f59e0b", fontWeight: 700 }}>x{item.quantity}</span>
                    </div>
                  ))}
                  <div style={{ display: "flex", justifyContent: "space-between", marginTop: 10, paddingTop: 8, borderTop: "1px solid #334155" }}>
                    <span style={{ color: "#64748b" }}>Total</span>
                    <span style={{ color: "#10b981", fontWeight: 800, fontSize: 16 }}>Rs.{order.totalAmount || order.total}</span>
                  </div>
                </div>
                {nextStatus[order.status] && (
                  <div style={{ padding: "12px 18px", borderTop: "1px solid #334155", display: "flex", flexDirection: "column", gap: 8 }}>
                    <button onClick={() => updateStatus(order._id, nextStatus[order.status])} style={{ background: STATUS_CONFIG[nextStatus[order.status]].color, color: "#fff", border: "none", borderRadius: 10, padding: "10px", fontWeight: 700, fontSize: 14, cursor: "pointer" }}>
                      Mark as {STATUS_CONFIG[nextStatus[order.status]].label}
                    </button>
                    {order.status === "pending" && (
                      <button onClick={() => updateStatus(order._id, "cancelled")} style={{ background: "transparent", color: "#ef4444", border: "1px solid #ef4444", borderRadius: 10, padding: "8px", fontWeight: 600, fontSize: 13, cursor: "pointer" }}>
                        Cancel Order
                      </button>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
