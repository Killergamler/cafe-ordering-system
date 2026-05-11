import React from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
export default function Cart() {
  const { cart, setQty, total, open, setOpen } = useCart();
  const navigate = useNavigate();
  if (!cart) return null;
  return (
    <>
      {open && <div className="cart-overlay" onClick={() => setOpen(false)} />}
      <div className={"cart-sidebar" + (open ? " open" : "")}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="cart-close" onClick={() => setOpen(false)}>X</button>
        </div>
        <div className="cart-body">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <div style={{fontSize:"3rem",marginBottom:"12px"}}>Cart</div>
              <p>Your cart is empty</p>
              <p style={{fontSize:".8rem",marginTop:"8px",color:"#999"}}>Add some delicious items!</p>
            </div>
          ) : (
            cart.map(item => (
              <div className="cart-item" key={item._id}>
                <img
                  className="cart-item-img"
                  src={item.image || "https://placehold.co/64x64?text=Item"}
                  alt={item.name}
                  onError={e => { e.target.src = "https://placehold.co/64x64?text=Item"; }}
                />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <p>Rs. {item.price * item.qty}</p>
                  <div className="qty-ctrl">
                    <button className="qty-btn" onClick={() => setQty(item._id, item.qty - 1)}>-</button>
                    <span className="qty-num">{item.qty}</span>
                    <button className="qty-btn" onClick={() => setQty(item._id, item.qty + 1)}>+</button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal"><span>Subtotal</span><span>Rs. {total}</span></div>
            <div className="cart-total-row"><span>Total</span><span>Rs. {total}</span></div>
            <button className="checkout-btn" onClick={() => { setOpen(false); navigate("/checkout"); }}>
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}
