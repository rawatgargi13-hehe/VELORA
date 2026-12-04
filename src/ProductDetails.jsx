
import { useState } from "react";
import { ArrowLeft, Heart, Minus, Plus, ShoppingBag } from "lucide-react";
import "./ProductDetails.css";

export default function ProductDetails({ product, onBack, onAddToCart, isWishlisted, onWishlist }) {
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState("M");

  if (!product) return null;

  const sizes = ["XS", "S", "M", "L", "XL"];

  return (
    <div className="details-page">
      <button className="details-back" onClick={onBack}>
        <ArrowLeft size={17} /> BACK TO SHOPPING
      </button>

      <div className="details-layout">
        <div className="details-image">
          <img src={product.image} alt={product.name} />
        </div>

        <div className="details-info">
          <p className="details-category">{product.category}</p>

          <h1>{product.name}</h1>

          <p className="details-price">
            ₹{product.price.toLocaleString("en-IN")}
          </p>

          <div className="details-divider" />

          <p className="details-description">
            Thoughtfully selected by VELORA, this piece brings together
            timeless style, everyday comfort and effortless elegance.
            A beautiful addition to your collection.
          </p>

          {["Women", "Men", "Shoes"].includes(product.category) && (
            <div className="details-size">
              <p>SELECT SIZE</p>
              <div className="size-options">
                {sizes.map((size) => (
                  <button
                    key={size}
                    className={selectedSize === size ? "size-selected" : ""}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="details-quantity">
            <p>QUANTITY</p>
            <div className="quantity-box">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                <Minus size={15} />
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>
                <Plus size={15} />
              </button>
            </div>
          </div>

          <div className="details-actions">
            <button
              className="details-add"
              onClick={() => onAddToCart(product, quantity, selectedSize)}
            >
              <ShoppingBag size={17} />
              ADD TO BAG
            </button>

            <button
              className={`details-heart ${isWishlisted ? "liked" : ""}`}
              onClick={() => onWishlist(product.id)}
              aria-label="Toggle wishlist"
            >
              <Heart size={19} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
          </div>

          <div className="details-delivery">
            <p>✦ Carefully curated by VELORA</p>
            <p>✦ Complimentary shipping above ₹1,999</p>
          </div>
        </div>
      </div>
    </div>
  );
}
