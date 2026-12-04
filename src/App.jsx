
import { useMemo, useState } from "react";
import {
  Search, Heart, ShoppingBag, LogOut, ArrowRight,
  X, Plus, Minus, Trash2
} from "lucide-react";
import ProductDetails from "./ProductDetails";
import Checkout from "./Checkout";
import OrderSuccess from "./OrderSuccess";
import OrderHistory from "./OrderHistory";
import "./App.css";

const API_URL = "https://velora-backend-0mq3.onrender.com";

const imageUrl = (id, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;

const categories = [
  {
    name: "Women",
    description: "Elegant everyday fashion",
    products: [
      ["The Signature Dress", "photo-1539109136881-3be0616acf4b", 2199],
      ["Romantic Floral Dress", "photo-1496747611176-843222e1e57c", 1299],
      ["The Sunshine Co-ord Set", "photo-1515886657613-9f3515b0c78f", 1299],
      ["Scarlet Street Hoodie", "photo-1485230895905-ec40ba36b9bc", 899],
      ["The Weekend Look", "photo-1529139574466-a303027c1d8b", 1599],
      ["Classic Summer Style", "photo-1509631179647-0177331693ae", 1200],
      ["The Red Statement Coat", "photo-1483985988355-763728e1935b", 1499],
      ["Casual Cotton Tee", "photo-1503342217505-b0a15ec3261c", 429],
    ]
  },
  {
    name: "Men",
    description: "Modern essentials for him",
    products: [
      ["Classic Tailored Suit", "photo-1617137968427-85924c800a22", 2499],
      ["Everyday White Shirt", "photo-1521572163474-6864f9cf17ab", 799],
      ["Urban Streetwear", "photo-1618354691373-d851c5c3a990", 899],
      ["The Smart Blazer", "photo-1519085360753-af0119f7cbe7", 1499],
      ["The Classic Black Hoodie", "photo-1618354691229-88d47f285158", 1199],
      ["Everyday Denim Jacket", "photo-1516257984-b1b4d707412e", 999],
    ]
  },
  {
    name: "Accessories",
    description: "The finishing touches",
    products: [
      ["The Scarlet Bag", "photo-1584917865442-de89df76afd3", 1299],
      ["Golden Duo", "photo-1611652022419-a9419f74343d", 599],
      ["Golden Glow Hoops", "photo-1617038220319-276d3cfab638", 299],
      ["Minimal Gold Bracelet", "photo-1611591437281-460bfbe1220a", 999],
      ["The Noir Bag", "photo-1611923134239-b9be5816e23c", 1499],
      ["Everyday Jewellery", "photo-1606760227091-3dd870d97f1d", 999],
    ]
  },
  {
    name: "Makeup",
    description: "Beauty in every detail",
    products: [
      ["The Makeup Edit", "photo-1522335789203-aabd1fc54bc9", 1299],
      ["The Glam Box", "photo-1512496015851-a90fb38ba796", 999],
      ["Blush & Glow Palette", "photo-1516975080664-ed2fc6a32937", 899],
      ["Eyeshadow palette", "photo-1596704017254-9b121068fb31", 699],
      ["The Beauty Essentials", "photo-1596462502278-27bfdc403348", 1099],
    ]
  },
  {
    name: "Shoes",
    description: "Step into your style",
    products: [
      ["The Classic Heels", "photo-1543163521-1bf539c55dd2", 1199],
      ["Everyday Sneakers", "photo-1542291026-7eec264c27ff", 2099],
      ["The Mocha Edit ", "photo-1549298916-b41d501d3772", 1299],
      ["Minimal White Sneakers ", "photo-1460353581641-37baddab0fa2", 1399],
      ["Retro High Sneakers", "photo-1512374382149-233c42b6a83b", 2199],
      ["Modern Everyday Shoes", "photo-1600185365483-26d7a4cc7519", 1899]
    ]
  },
  {
    name: "Perfume",
    description: "A scent to remember",
    products: [
      ["The Signature Scent", "photo-1541643600914-78b084683601", 2499],
      ["Golden Hour Fragrance", "photo-1594035910387-fea47794261f", 2999],
      ["The Luxe Perfume", "photo-1592945403244-b3fbafd7f539", 3499],
      ["Soft Floral Notes", "photo-1615634260167-c8cdede054de", 2199],
      ["The Fragrance Edit", "photo-1595425970377-c9703cf48b6d", 1999],
      ["Velvet Oud", "photo-1616949755610-8c9bbc08f138", 1899]
    ]
  }
];

const products = categories.flatMap((category) =>
  category.products.map(([name, image, price], index) => ({
    id: `${category.name}-${index}`,
    name,
    category: category.name,
    price,
    image: imageUrl(image)
  }))
);

function ProductImage({ src, alt, category }) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="velora-image-fallback"
        role="img"
        aria-label={`${category} image unavailable`}
      >
        <span>VELORA</span>
        <small>{category}</small>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [wishlist, setWishlist] = useState([]);
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false);
  const [showWishlist, setShowWishlist] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [orders, setOrders] = useState([]);
  const [showHistory, setShowHistory] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const [isLogin, setIsLogin] = useState(true);
  const [authName, setAuthName] = useState("");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const user = JSON.parse(
    sessionStorage.getItem("veloraUser") || "null"
  );

  // Fetch saved orders for the logged-in user.
  const fetchOrders = async () => {
    const token = sessionStorage.getItem("veloraToken");
    if (!token) return;

    try {
      const response = await fetch(`${API_URL}/api/orders`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to load orders.");
      }

      setOrders(
        data.map((order) => ({
          id: order._id,
          date: new Date(order.createdAt).toLocaleDateString("en-IN"),
          items: order.items,
          total: order.total,
          address: order.address,
          payment: order.payment,
        }))
      );
    } catch (error) {
      console.error("Order history error:", error);
    }
  };

  // Login and signup.
  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError("");

    if (!authEmail || !authPassword || (!isLogin && !authName)) {
      setAuthError("Please fill in all required fields.");
      return;
    }

    setAuthLoading(true);

    try {
      const endpoint = isLogin ? "login" : "signup";

      const response = await fetch(
        `${API_URL}/api/auth/${endpoint}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(
            isLogin
              ? { email: authEmail, password: authPassword }
              : {
                  name: authName,
                  email: authEmail,
                  password: authPassword,
                }
          ),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Authentication failed.");
      }

      sessionStorage.setItem("veloraToken", data.token);
      sessionStorage.setItem("veloraUser", JSON.stringify(data.user));

      window.location.reload();
    } catch (error) {
      setAuthError(error.message);
    } finally {
      setAuthLoading(false);
    }
  };

  // Search, category and wishlist filters.
  const visibleProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        activeCategory === "All" ||
        product.category === activeCategory;

      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesWishlist =
        !showWishlist || wishlist.includes(product.id);

      return matchesCategory && matchesSearch && matchesWishlist;
    });
  }, [activeCategory, search, wishlist, showWishlist]);

  const toggleWishlist = (id) => {
    setWishlist((old) =>
      old.includes(id)
        ? old.filter((item) => item !== id)
        : [...old, id]
    );
  };

  // Add products from either the product card or details page.
  const addProductToCart = (product, quantity = 1, size = "") => {
    const cartId = `${product.id}-${size || "standard"}`;

    setCart((old) => {
      const existing = old.find((item) => item.cartId === cartId);

      if (existing) {
        return old.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [
        ...old,
        {
          ...product,
          cartId,
          size,
          quantity
        }
      ];
    });

    setSelectedProduct(null);
  };

  const changeQuantity = (cartId, amount) => {
    setCart((old) =>
      old
        .map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + amount }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const logout = () => {
    sessionStorage.removeItem("veloraToken");
    sessionStorage.removeItem("veloraUser");
    window.location.reload();
  };

  // Save an order to the backend.
  const handlePlaceOrder = async (order) => {
    if (order.payment === "ONLINE") {
      alert("Online payment is not connected yet. Please select Cash on Delivery.");
      return;
    }

    const token = sessionStorage.getItem("veloraToken");

    if (!token) {
      alert("Please log in before placing your order.");
      return;
    }

    try {
      const formattedAddress = [
        order.address.name,
        order.address.phone,
        order.address.email,
        order.address.street,
        order.address.city,
        order.address.pincode
      ].join(", ");

      const response = await fetch(`${API_URL}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify({
          items: order.items.map((item) => ({
            productId: String(item.id || item.cartId),
            name: item.name,
            price: item.price,
            quantity: item.quantity
          })),
          total: order.total,
          address: formattedAddress,
          payment: order.payment
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to save order.");
      }

      const newOrder = {
        id: data.order._id,
        date: new Date(data.order.createdAt).toLocaleDateString("en-IN"),
        items: order.items,
        total: order.total,
        address: formattedAddress,
        payment: order.payment
      };

      setOrders((previousOrders) => [newOrder, ...previousOrders]);

      setCart([]);
      setShowCheckout(false);
      setShowCart(false);
      setShowSuccess(true);

    } catch (error) {
      alert(error.message || "Something went wrong while placing your order.");
    }
  };

  const selectCategory = (name) => {
    setSelectedProduct(null);
    setActiveCategory(name);
    setShowWishlist(false);

    document.getElementById("products")?.scrollIntoView({
      behavior: "smooth"
    });
  };

  // Login screen.
  if (!user) {
    return (
      <main className="main-layout">
        <section className="campaign">
          <img
            className="campaign-image"
            src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1400&q=90"
            alt="Fashion collection"
          />

          <div className="image-overlay"></div>

          <div className="campaign-copy">
            <p>VELORA — STYLE BEYOND BOUNDARIES</p>
            <h1>Dress like you mean it.</h1>
            <span>Discover your own definition of style.</span>
          </div>
        </section>

        <section className="login-area">
          <div className="login-card">
            <h2>VELORA</h2>
            <p className="auth-subtitle">
              Your world of style begins here.
            </p>

            <div className="auth-tabs">
              <button
                type="button"
                className={isLogin ? "active" : ""}
                onClick={() => {
                  setIsLogin(true);
                  setAuthError("");
                }}
              >
                LOGIN
              </button>

              <button
                type="button"
                className={!isLogin ? "active" : ""}
                onClick={() => {
                  setIsLogin(false);
                  setAuthError("");
                }}
              >
                SIGN UP
              </button>
            </div>

            <form onSubmit={handleAuthSubmit}>
              {!isLogin && (
                <input
                  type="text"
                  placeholder="Full Name"
                  value={authName}
                  onChange={(e) => setAuthName(e.target.value)}
                />
              )}

              <input
                type="email"
                placeholder="Email Address"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
              />

              <div className="password-field">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Password"
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "HIDE" : "SHOW"}
                </button>
              </div>

              {authError && (
                <p className="auth-error">{authError}</p>
              )}

              <button
                type="submit"
                className="auth-submit"
                disabled={authLoading}
              >
                {authLoading
                  ? "PLEASE WAIT..."
                  : isLogin
                  ? "SIGN IN"
                  : "CREATE ACCOUNT"}
              </button>
            </form>

            <p className="auth-footer">
              By continuing, you agree to our Terms & Privacy Policy.
            </p>
          </div>
        </section>
      </main>
    );
  }

  // Order history.
  if (showHistory) {
    return (
      <OrderHistory
        orders={orders}
        onBack={() => setShowHistory(false)}
      />
    );
  }

  // Order confirmation.
  if (showSuccess) {
    return (
      <OrderSuccess
        onContinueShopping={() => {
          setShowSuccess(false);
          setActiveCategory("All");
          setSelectedProduct(null);
        }}
      />
    );
  }

  // Checkout.
  if (showCheckout) {
    return (
      <Checkout
        cart={cart}
        onBack={() => setShowCheckout(false)}
        onPlaceOrder={handlePlaceOrder}
      />
    );
  }

  return (
    <div className="shop-page">
      <div className="announcement">
        COMPLIMENTARY SHIPPING ON ORDERS ABOVE ₹1,999
      </div>

      <nav className="shop-navbar">
        <a
          className="shop-logo"
          href="#"
          onClick={() => setSelectedProduct(null)}
        >
          VELORA<span>.</span>
        </a>

        <div className="shop-nav-links">
          <button onClick={() => {
            setSelectedProduct(null);
            setActiveCategory("All");
            setShowWishlist(false);
          }}>
            HOME
          </button>

          {categories.map((category) => (
            <button
              key={category.name}
              onClick={() => selectCategory(category.name)}
            >
              {category.name.toUpperCase()}
            </button>
          ))}
        </div>

        <div className="shop-actions">
          <span className="hello-user">
            Hello, {user?.name || "Guest"}
          </span>

          <button
            className={`icon-action ${showWishlist ? "active" : ""}`}
            onClick={() => {
              setSelectedProduct(null);
              setShowWishlist(!showWishlist);
              setShowCart(false);

              document.getElementById("products")?.scrollIntoView({
                behavior: "smooth"
              });
            }}
            aria-label="Wishlist"
          >
            <Heart size={19} />
            {wishlist.length > 0 && (
              <span className="count-dot">{wishlist.length}</span>
            )}
          </button>

          <button
            className="icon-action"
            onClick={() => setShowCart(true)}
            aria-label="Cart"
          >
            <ShoppingBag size={19} />
            {cart.length > 0 && (
              <span className="count-dot">
                {cart.reduce((sum, item) => sum + item.quantity, 0)}
              </span>
            )}
          </button>

          <button
            className="logout-action"
            onClick={async () => {
              await fetchOrders();
              setShowHistory(true);
            }}
          >
            <span>My Orders</span>
          </button>

          <button className="logout-action" onClick={logout}>
            <LogOut size={15} />
            <span>Logout</span>
          </button>
        </div>
      </nav>

      {selectedProduct ? (
        <ProductDetails
          product={selectedProduct}
          onBack={() => setSelectedProduct(null)}
          onAddToCart={addProductToCart}
          isWishlisted={wishlist.includes(selectedProduct.id)}
          onWishlist={toggleWishlist}
        />
      ) : (
        <main>
          <section className="welcome-hero">
            <div className="hero-copy">
              <p className="hero-eyebrow">THE VELORA EXPERIENCE</p>

              <h1>
                Discover your <em>own</em> kind of beautiful.
              </h1>

              <p>
                A thoughtfully curated world of fashion, beauty and
                everyday essentials. Find pieces that feel like you.
              </p>

              <button
                className="hero-button"
                onClick={() =>
                  document.getElementById("categories")?.scrollIntoView({
                    behavior: "smooth"
                  })
                }
              >
                EXPLORE COLLECTION <ArrowRight size={16} />
              </button>
            </div>

            <div className="hero-photo">
              <ProductImage
                src={imageUrl("photo-1483985988355-763728e1935b", 1400)}
                alt="Fashion collection"
                category="Fashion"
              />

              <div className="hero-photo-caption">
                STYLE BEYOND BOUNDARIES
              </div>
            </div>
          </section>

          <section className="category-showcase" id="categories">
            <div className="section-heading">
              <div>
                <p className="section-eyebrow">CURATED FOR YOU</p>
                <h2>Explore our <em>collections</em></h2>
              </div>

              <p className="section-side-note">
                A little something for every mood.
              </p>
            </div>

            <div className="category-grid">
              {categories.map((category, index) => (
                <button
                  className="category-card"
                  key={category.name}
                  onClick={() => selectCategory(category.name)}
                >
                  <div className="category-image-wrap">
                    <ProductImage
                      src={imageUrl(category.products[0][1])}
                      alt={category.name}
                      category={category.name}
                    />

                    <span className="category-number">
                      0{index + 1}
                    </span>

                    <span className="category-arrow">
                      <ArrowRight size={18} />
                    </span>
                  </div>

                  <div className="category-card-info">
                    <div>
                      <h3>{category.name}</h3>
                      <p>{category.description}</p>
                    </div>

                    <span className="category-price">EXPLORE</span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          <section className="products-section" id="products">
            <div className="section-heading product-heading">
              <div>
                <p className="section-eyebrow">
                  {showWishlist ? "YOUR SAVED PIECES" : "THE VELORA EDIT"}
                </p>

                <h2>
                  {showWishlist ? "Your wishlist" : "Find your next "}
                  {!showWishlist && <em>favourite</em>}
                </h2>
              </div>

              <div className="product-tools">
                <div className="search-box">
                  <Search size={17} />

                  <input
                    placeholder="Search collections..."
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                  />
                </div>
              </div>
            </div>

            <div className="filter-row">
              <button
                className={`filter-pill ${activeCategory === "All" ? "selected" : ""}`}
                onClick={() => setActiveCategory("All")}
              >
                All
              </button>

              {categories.map((category) => (
                <button
                  key={category.name}
                  className={`filter-pill ${activeCategory === category.name ? "selected" : ""}`}
                  onClick={() => setActiveCategory(category.name)}
                >
                  {category.name}
                </button>
              ))}

              {showWishlist && (
                <button
                  className="clear-wishlist"
                  onClick={() => setShowWishlist(false)}
                >
                  Back to all products
                </button>
              )}
            </div>

            <div className="product-grid">
              {visibleProducts.map((product) => (
                <article
                  className="product-card"
                  key={product.id}
                  onClick={() => setSelectedProduct(product)}
                  style={{ cursor: "pointer" }}
                >
                  <div className="product-image-wrap">
                    <ProductImage
                      src={product.image}
                      alt={product.name}
                      category={product.category}
                    />

                    <button
                      className={`wishlist-button ${wishlist.includes(product.id) ? "liked" : ""}`}
                      onClick={(event) => {
                        event.stopPropagation();
                        toggleWishlist(product.id);
                      }}
                      aria-label="Add to wishlist"
                    >
                      <Heart
                        size={18}
                        fill={
                          wishlist.includes(product.id)
                            ? "currentColor"
                            : "none"
                        }
                      />
                    </button>

                    <button
                      className="quick-add"
                      onClick={(event) => {
                        event.stopPropagation();
                        addProductToCart(product);
                      }}
                    >
                      ADD TO BAG <Plus size={15} />
                    </button>
                  </div>

                  <div className="product-info">
                    <span>{product.category}</span>
                    <h3>{product.name}</h3>
                    <strong>
                      ₹{product.price.toLocaleString("en-IN")}
                    </strong>
                  </div>
                </article>
              ))}
            </div>

            {visibleProducts.length === 0 && (
              <div className="empty-products">
                <Heart size={28} />
                <h3>Nothing here just yet</h3>

                <p>
                  Try another search or explore all our collections.
                </p>

                <button onClick={() => {
                  setSearch("");
                  setShowWishlist(false);
                  setActiveCategory("All");
                }}>
                  VIEW ALL PRODUCTS
                </button>
              </div>
            )}
          </section>

          <section className="brand-note">
            <p>THE ART OF EVERYDAY STYLE</p>
            <h2>Be your own kind of <em>beautiful.</em></h2>
            <span>VELORA — STYLE BEYOND BOUNDARIES</span>
          </section>
        </main>
      )}

      <footer className="shop-footer">
        <a
          className="shop-logo"
          href="#"
          onClick={() => setSelectedProduct(null)}
        >
          VELORA<span>.</span>
        </a>

        <p>FASHION · BEAUTY · LIFESTYLE</p>
        <span>© 2026 VELORA. ALL RIGHTS RESERVED.</span>
      </footer>

      {showCart && (
        <div
          className="drawer-backdrop"
          onClick={() => setShowCart(false)}
        >
          <aside
            className="cart-drawer"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="drawer-header">
              <div>
                <p>YOUR SELECTION</p>
                <h2>Shopping bag</h2>
              </div>

              <button
                onClick={() => setShowCart(false)}
                aria-label="Close cart"
              >
                <X size={21} />
              </button>
            </div>

            {cart.length === 0 ? (
              <div className="empty-cart">
                <ShoppingBag size={35} />
                <h3>Your bag is waiting</h3>

                <p>
                  Discover something lovely from our collections.
                </p>

                <button onClick={() => setShowCart(false)}>
                  CONTINUE SHOPPING
                </button>
              </div>
            ) : (
              <>
                <div className="cart-items">
                  {cart.map((item) => (
                    <div className="cart-item" key={item.cartId}>
                      <ProductImage
                        src={item.image}
                        alt={item.name}
                        category={item.category}
                      />

                      <div className="cart-item-details">
                        <span>{item.category}</span>
                        <h3>{item.name}</h3>

                        {item.size && (
                          <small>Size: {item.size}</small>
                        )}

                        <strong>
                          ₹{item.price.toLocaleString("en-IN")}
                        </strong>

                        <div className="quantity-control">
                          <button
                            onClick={() => changeQuantity(item.cartId, -1)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={13} />
                          </button>

                          <span>{item.quantity}</span>

                          <button
                            onClick={() => changeQuantity(item.cartId, 1)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={13} />
                          </button>

                          <button
                            className="remove-item"
                            onClick={() =>
                              changeQuantity(item.cartId, -item.quantity)
                            }
                            aria-label="Remove item"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="cart-summary">
                  <div>
                    <span>Subtotal</span>
                    <strong>
                      ₹{total.toLocaleString("en-IN")}
                    </strong>
                  </div>

                  <p>
                    Shipping and taxes are calculated at checkout.
                  </p>

                  <button
                    onClick={() => {
                      setShowCart(false);
                      setShowCheckout(true);
                    }}
                  >
                    CHECKOUT <ArrowRight size={16} />
                  </button>
                </div>
              </>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}

