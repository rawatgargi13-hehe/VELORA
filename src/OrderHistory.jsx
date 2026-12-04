import { ArrowLeft, Package, ShoppingBag } from "lucide-react";
import "./OrderHistory.css";

export default function OrderHistory({ orders, onBack }) {
  return (
    <div className="history-page">
      <button className="history-back" onClick={onBack}>
        <ArrowLeft size={17} /> BACK TO SHOPPING
      </button>

      <div className="history-heading">
        <p>VELORA / YOUR ACCOUNT</p>
        <h1>My Orders</h1>
        <span>Keep track of your purchases.</span>
      </div>

      <div className="history-list">
        {orders.length === 0 ? (
          <div className="history-empty">
            <ShoppingBag size={45} />
            <h2>No orders yet</h2>
            <p>Your placed orders will appear here.</p>
          </div>
        ) : (
          orders.map((order) => (
            <div className="history-card" key={order.id}>
              <div className="history-card-heading">
                <Package size={22} />
                <div>
                  <strong>Order #{order.id}</strong>
                  <small>{order.date}</small>
                </div>
                <span className="history-status">Confirmed</span>
              </div>

              {order.items.map((item, index) => (
                <div className="history-product" key={index}>
                  <span>{item.name} × {item.quantity}</span>
                  <strong>
                    ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>
              ))}

              <div className="history-total">
                <span>Total</span>
                <strong>
                  ₹{order.total.toLocaleString("en-IN")}
                </strong>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}