import React from "react";
import { Link } from "react-router-dom";
const features = [
  { title:"Premium Roasts",  desc:"Single-origin beans roasted fresh every morning." },
  { title:"Artisan Bakes",   desc:"All pastries baked in-house daily with finest ingredients." },
  { title:"Instant Ordering",desc:"Place your order from your table in seconds." },
  { title:"Order Tracking",  desc:"Real-time updates so you know when your order is ready." },
];
export default function Home() {
  return (
    <div>
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="hero-badge">Est. 2024 - Premium Cafe</div>
          <h1>Where Every Sip Tells a <em>Story</em></h1>
          <p>Handcrafted beverages and freshly baked treats, order directly from your table.</p>
          <div className="hero-actions">
            <Link to="/menu" className="btn-primary">Explore Menu</Link>
            <Link to="/register" className="btn-outline">Join Us</Link>
          </div>
        </div>
      </section>
      <div className="stats-bar">
        {[["50+","Menu Items"],["1200+","Happy Guests"],["4.9","Rating"],["15 min","Avg Prep"]].map(([n,l])=>(
          <div className="stat-item" key={l}>
            <div className="num">{n}</div>
            <div className="lbl">{l}</div>
          </div>
        ))}
      </div>
      <section className="features-section">
        <div className="section-header">
          <div className="section-tag">Why Us</div>
          <h2>The Brew and Bites Experience</h2>
        </div>
        <div className="features-grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}