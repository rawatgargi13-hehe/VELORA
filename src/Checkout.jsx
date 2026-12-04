
import { useState } from "react";
import {
  ArrowLeft,
  MapPin,
  CreditCard,
  ShoppingBag,
  CheckCircle
} from "lucide-react";
import "./Checkout.css";

export default function Checkout({ cart, onBack, onPlaceOrder }) {
  const [address, setAddress] = useState({
    name: "",
    phone: "",
    email: "",
    street: "",
    city: "",
    pincode: ""
  });

  const [payment, setPayment] = useState("COD");

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const handleChange = (e) => {
    setAddress({
      ...address,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your shopping bag is empty.");
      return;
    }

    onPlaceOrder({
      address,
      payment,
      items: cart,
      total
    });
  };

  return (
    <div className="checkout-page">
      <button className="checkout-back" onClick={onBack}>
        <ArrowLeft size={17} /> BACK TO SHOPPING
      </button>

      <div className="checkout-heading">
        <p>VELORA / YOUR ORDER</p>
        <h1>Checkout</h1>
        <span>Just a few details before your order is complete.</span>
      </div>

      <form className="checkout-layout" onSubmit={handleSubmit}>
        <div className="checkout-form">

          <section className="checkout-section">
            <h2><MapPin size={19} /> Delivery Details</h2>

            <div className="checkout-fields">
              <input name="name" placeholder="Full Name"
                value={address.name} onChange={handleChange} required />

              <input name="phone" placeholder="Phone Number"
                type="tel" pattern="[0-9]{10}"
                value={address.phone} onChange={handleChange} required />

              <input name="email" placeholder="Email Address"
                type="email" value={address.email}
                onChange={handleChange} required />

              <input name="street" placeholder="House No. / Street Address"
                value={address.street} onChange={handleChange} required />

              <input name="city" placeholder="City"
                value={address.city} onChange={handleChange} required />

              <input name="pincode" placeholder="6-digit PIN Code"
                inputMode="numeric" pattern="[0-9]{6}"
                value={address.pincode} onChange={handleChange} required />
            </div>
          </section>

          <section className="checkout-section">
            <h2><CreditCard size={19} /> Payment Method</h2>

            <label className="payment-option">
              <input type="radio" name="payment" value="COD"
                checked={payment === "COD"}
                onChange={(e) => setPayment(e.target.value)} />
              <span>
                <strong>Cash on Delivery</strong>
                <small>Pay when your order arrives</small>
              </span>
            </label>

            <label className="payment-option">
              <input type="radio" name="payment" value="ONLINE"
                checked={payment === "ONLINE"}
                onChange={(e) => setPayment(e.target.value)} />
              <span>
                <strong>Online Payment</strong>
                <small>Payment gateway integration will be added later</small>
              </span>
            </label>
          </section>
        </div>

        <aside className="checkout-summary">
          <h2><ShoppingBag size={19} /> Order Summary</h2>

          {cart.map((item) => (
            <div className="checkout-item" key={item.cartId}>
              <div>
                <strong>{item.name}</strong>
                <small>Quantity: {item.quantity}</small>
              </div>
              <span>
                ₹{(item.price * item.quantity).toLocaleString("en-IN")}
              </span>
            </div>
          ))}

          <div className="checkout-total">
            <span>Total Amount</span>
            <strong>₹{total.toLocaleString("en-IN")}</strong>
          </div>

          <button type="submit" className="place-order-btn"
            disabled={cart.length === 0}>
            PLACE ORDER <CheckCircle size={17} />
          </button>

          <p className="checkout-note">
            ✦ Thank you for choosing VELORA.
          </p>
        </aside>
      </form>
    </div>
  );
}
