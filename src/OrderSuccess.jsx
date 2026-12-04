import { CheckCircle, ShoppingBag, ArrowRight } from "lucide-react";
import "./OrderSuccess.css";

export default function OrderSuccess({ onContinueShopping }) {
  return (
    <div className="success-page">
      <div className="success-card">
        <CheckCircle size={65} className="success-icon" />

        <p className="success-brand">VELORA</p>

        <h1>Order Confirmed!</h1>

        <p className="success-message">
          Thank you for shopping with us.
          Your order has been placed successfully.
        </p>

        <div className="success-divider"></div>

        <p className="success-thanks">
          ✦ We hope you love your purchase.
        </p>

        <button onClick={onContinueShopping}>
          CONTINUE SHOPPING
          <ArrowRight size={17} />
        </button>
      </div>
    </div>
  );
}