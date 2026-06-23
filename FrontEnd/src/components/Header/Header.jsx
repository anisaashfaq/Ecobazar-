import React, { useContext, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { CartContext } from '../../context/CartContext';
import './Header.css';

export default function Header() {
  const { cart, user, logoutUser, cartCount, cartTotal, updateQuantity, removeFromCart, clearCart } = useContext(CartContext);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [checkoutState, setCheckoutState] = useState('idle'); // idle | loading | success | error
  const [checkoutOrderId, setCheckoutOrderId] = useState(null);
  const navigate = useNavigate();
  const baseURL = 'http://localhost:3000';

  const handleLogout = (e) => {
    e.preventDefault();
    logoutUser();
    alert('Logged out successfully.');
    navigate('/login');
  };

  const handleCheckout = async () => {
    if (!user) {
      setIsCartOpen(false);
      navigate('/login');
      return;
    }
    setCheckoutState('loading');
    try {
      const parsePrice = (p) => {
        if (p == null) return 0;
        if (typeof p === 'number') return p;
        const cleaned = String(p).replace(/[^0-9.-]+/g, '');
        const n = parseFloat(cleaned);
        return isNaN(n) ? 0 : n;
      };
      const response = await fetch('http://localhost:3000/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userId: user.id,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: parsePrice(item.price),
            quantity: item.quantity,
          })),
          total: cartTotal,
        }),
      });
      const data = await response.json();
      if (data.status) {
        clearCart();
        setCheckoutOrderId(data.orderId);
        setCheckoutState('success');
        // Notify other parts of the app that product stocks changed
        try {
          if (data.updatedStocks) {
            window.dispatchEvent(new CustomEvent('productsUpdated', { detail: data.updatedStocks }));
          } else {
            window.dispatchEvent(new CustomEvent('productsUpdated'));
          }
        } catch (e) {
          console.warn('Unable to dispatch productsUpdated event', e);
        }
      } else {
        setCheckoutState('error');
      }
    } catch (err) {
      console.error('Checkout error:', err);
      setCheckoutState('error');
    }
  };

  const handleCloseCart = () => {
    setIsCartOpen(false);
    setCheckoutState('idle');
    setCheckoutOrderId(null);
  };

  const handleShopClick = (e) => {
    e.preventDefault();
    if (window.location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById('popular-products');
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 300);
    } else {
      const el = document.getElementById('popular-products');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <section className="Navbar">
        {/* Top Bar */}
        <div className="top-bar py-2">
          <div className="container d-flex justify-content-between align-items-center">
            <div className="location text-muted">
              <span className="me-2">
                <i className="bi bi-geo-alt text-success"></i>
              </span>
              <span>Store Location: Lahore</span>
            </div>

            <div className="d-flex align-items-center gap-3">
              <div className="auth-links small text-muted">
                {user ? (
                  <span className="d-flex align-items-center gap-2">
                    <i className="bi bi-person-circle text-success"></i>
                    <span>Welcome, <strong>{user.firstname}</strong>!</span>
                    <span className="text-secondary">|</span>
                    <a href="#" onClick={handleLogout} className="text-danger fw-semibold text-decoration-none">Logout</a>
                  </span>
                ) : (
                  <>
                    <Link to="/login" className="text-decoration-none text-muted me-1">Sign In</Link>
                    <span>/</span>
                    <Link to="/register" className="text-decoration-none text-muted ms-1">Sign Up</Link>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <hr className="my-0 text-muted" />

        {/* Middle Navbar */}
        <div className="middle-bar py-3 bg-white">
          <div className="container d-flex justify-content-between align-items-center">
            {/* Logo */}
            <div className="logo d-flex align-items-center gap-2" style={{ cursor: 'pointer' }} onClick={() => navigate('/')}>
              <img src="/images/Shopery/logo.jpg" alt="Logo" className="img-fluid" style={{ height: '2.2rem', borderRadius: '4px' }} />
              <h4 className="mb-0 fw-bold text-success font-monospace">Ecobazar</h4>
            </div>



            {/* Icons */}
            <div className="icons d-flex align-items-center gap-4">
              <div className="cart d-flex align-items-center gap-2" style={{ cursor: 'pointer' }} onClick={() => setIsCartOpen(true)}>
                <div className="position-relative">
                  <i className="bi bi-bag fs-4 text-dark"></i>
                  {cartCount > 0 && (
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-circle bg-success text-white px-2 py-1" style={{ fontSize: '0.65rem' }}>
                      {cartCount}
                    </span>
                  )}
                </div>
                <div>
                  <small className="text-muted d-block" style={{ fontSize: '0.75rem', lineHeight: '1' }}>Shopping cart:</small>
                  <strong className="text-dark" style={{ fontSize: '0.9rem' }}>${cartTotal.toFixed(2)}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Navbar */}
      <nav className="navbar navbar-expand-lg bottom-bar bg-dark py-2">
        <div className="container">
          <button className="navbar-toggler border-0 text-white" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
            <i className="bi bi-list fs-3"></i>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto align-items-center gap-3">
              <li className="nav-item">
                <Link className="nav-link text-white hover-text-white fw-medium py-1 px-2" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link text-white hover-text-white fw-medium py-1 px-2" href="#popular-products" onClick={handleShopClick}>Shop</a>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white hover-text-white fw-medium py-1 px-2" to="/about">About Us</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-white hover-text-white fw-medium py-1 px-2" to="/contact">Contact Us</Link>
              </li>
              {user && (
                <li className="nav-item">
                  <Link className="nav-link text-white hover-text-white fw-medium py-1 px-2" to="/orders">
                    <i className="bi bi-clock-history me-1"></i>My Orders
                  </Link>
                </li>
              )}
              {user && user.password === 'admin123' && (
                <li className="nav-item ms-3">
                  <Link className="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 text-decoration-none rounded-pill fw-semibold" to="/admin">Admin Panel</Link>
                </li>
              )}
            </ul>


          </div>
        </div>
      </nav>

      {/* --- CART SLIDE-OUT DRAWER --- */}
      {isCartOpen && (
        <>
          <div className="cart-drawer-backdrop" onClick={handleCloseCart}></div>
          <div className="cart-drawer p-4 shadow-lg bg-white d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center pb-3 border-bottom mb-3">
              <h5 className="fw-bold mb-0 text-dark">
                {checkoutState === 'success' ? '✅ Order Confirmed' : <>Shopping Cart <span className="badge bg-success rounded-pill px-2.5 ms-1">{cartCount}</span></>}
              </h5>
              <button type="button" className="btn-close" onClick={handleCloseCart}></button>
            </div>

            {/* ---- SUCCESS STATE ---- */}
            {checkoutState === 'success' ? (
              <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-center py-4 px-2">
                <div className="checkout-success-icon mb-3">
                  <i className="bi bi-bag-check-fill text-success" style={{ fontSize: '4rem' }}></i>
                </div>
                <h5 className="fw-bold text-dark mb-2">Thank you for your order!</h5>
                <p className="text-muted small mb-1">Order #{checkoutOrderId} has been placed successfully.</p>
                <p className="text-muted small mb-4">We'll have your fresh items ready soon.</p>
                <button
                  className="btn btn-success rounded-pill px-4 mb-2 fw-semibold"
                  onClick={() => { handleCloseCart(); navigate('/orders'); }}
                >
                  <i className="bi bi-clock-history me-2"></i>View My Orders
                </button>
                <button className="btn btn-outline-secondary rounded-pill px-4" onClick={handleCloseCart}>
                  Continue Shopping
                </button>
              </div>
            ) : cart.length === 0 ? (
              /* ---- EMPTY CART ---- */
              <div className="flex-grow-1 d-flex flex-column align-items-center justify-content-center text-muted text-center py-5">
                <i className="bi bi-cart-x fs-1 mb-3 text-secondary"></i>
                <h6 className="fw-semibold text-dark">Your cart is empty</h6>
                <p className="small px-4">Add some fresh organic items from our shop to get started!</p>
                <button className="btn btn-success rounded-pill px-4 mt-2" onClick={(e) => { handleCloseCart(); handleShopClick(e); }}>
                  Shop Now
                </button>
              </div>
            ) : (
              /* ---- ITEMS LIST ---- */
              <>
                <div className="flex-grow-1 overflow-y-auto pe-1">
                  {cart.map((item) => {
                    const imgUrl = item.image && item.image.startsWith('http')
                      ? item.image
                      : `${baseURL}${item.image || '/uploads/Products/apple.png'}`;
                    return (
                      <div key={item.id} className="cart-item-card d-flex gap-3 align-items-center p-3 border rounded-3 mb-3 shadow-sm position-relative">
                        <img src={imgUrl} alt={item.name} className="cart-item-thumb rounded" />
                        <div className="flex-grow-1 min-w-0">
                          <h6 className="fw-semibold text-dark mb-1 text-truncate">{item.name}</h6>
                          <div className="small text-muted mb-2">${parseFloat(item.price).toFixed(2)}</div>
                          <div className="d-flex justify-content-between align-items-center">
                            <div className="cart-item-quantity d-flex align-items-center border rounded">
                              <button className="btn btn-sm py-0 px-2.5 border-end text-muted" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                              <span className="px-3 fw-medium text-dark small">{item.quantity}</span>
                              <button className="btn btn-sm py-0 px-2.5 border-start text-muted" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                            </div>
                            <span className="fw-bold text-success text-end">${(parseFloat(item.price) * item.quantity).toFixed(2)}</span>
                          </div>
                        </div>
                        <button className="btn btn-sm btn-outline-danger border-0 rounded-circle position-absolute top-0 end-0 m-2" onClick={() => removeFromCart(item.id)} title="Remove item">
                          <i className="bi bi-x-lg" style={{ fontSize: '0.75rem' }}></i>
                        </button>
                      </div>
                    );
                  })}
                </div>

                <div className="pt-3 border-top mt-auto">
                  {checkoutState === 'error' && (
                    <div className="alert alert-danger py-2 px-3 small mb-3 rounded-3">
                      <i className="bi bi-exclamation-circle me-1"></i>
                      Failed to place order. Please try again.
                    </div>
                  )}
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <span className="text-muted fw-medium">Subtotal:</span>
                    <span className="fs-5 fw-bold text-success">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button
                    className="btn btn-success w-100 py-2 rounded-pill text-white fw-semibold mb-2 shadow-sm d-flex align-items-center justify-content-center gap-2"
                    onClick={handleCheckout}
                    disabled={checkoutState === 'loading'}
                  >
                    {checkoutState === 'loading' ? (
                      <><span className="spinner-border spinner-border-sm"></span> Placing Order...</>
                    ) : (
                      <><i className="bi bi-bag-check"></i> Proceed To Checkout</>
                    )}
                  </button>
                  <button className="btn btn-outline-secondary w-100 py-2 rounded-pill fw-semibold" onClick={handleCloseCart}>
                    Continue Shopping
                  </button>
                </div>
              </>
            )}
          </div>
        </>
      )}
    </>
  );
}
