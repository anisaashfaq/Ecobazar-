import { createContext, useState, useEffect } from 'react';

export const CartContext = createContext();

// helper to compute storage key for cart based on user
const cartKeyFor = (user) => (user && user.id ? `cart_user_${user.id}` : 'cart_guest');

export function CartProvider({ children }) {
  // load user first
  const [user, setUser] = useState(() => {
    try {
      const saved = sessionStorage.getItem('user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      return null;
    }
  });

  // cart is stored per-user (or guest). initialize from the right key
  const [cart, setCart] = useState(() => {
    try {
  const key = cartKeyFor(JSON.parse(sessionStorage.getItem('user')) || null);
  const saved = sessionStorage.getItem(key);
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // whenever user changes, load that user's cart (or guest cart)
  useEffect(() => {
    try {
      const key = cartKeyFor(user);
  const saved = sessionStorage.getItem(key);
      setCart(saved ? JSON.parse(saved) : []);
    } catch (e) {
      setCart([]);
    }
  }, [user]);

  // whenever cart or user changes, persist the cart under the user's key
  useEffect(() => {
    try {
  const key = cartKeyFor(user);
  sessionStorage.setItem(key, JSON.stringify(cart));
    } catch (e) {
      // ignore write errors
    }
  }, [cart, user]);

  // helper to parse price values like "$20.00" or "20" into number
  const parsePrice = (p) => {
    if (p == null) return 0;
    if (typeof p === 'number') return p;
    try {
      const cleaned = String(p).replace(/[^0-9.-]+/g, '');
      const n = parseFloat(cleaned);
      return isNaN(n) ? 0 : n;
    } catch (e) {
      return 0;
    }
  };

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existing = prevCart.find((item) => item.id === product.id);
      if (existing) {
        return prevCart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prevCart, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const loginUser = (userData) => {
    setUser(userData);
  sessionStorage.setItem('user', JSON.stringify(userData));
    // load user's cart (if any) immediately
    try {
  const key = cartKeyFor(userData);
  const saved = sessionStorage.getItem(key);
      setCart(saved ? JSON.parse(saved) : []);
    } catch (e) {
      setCart([]);
    }
  };

  const logoutUser = () => {
    setUser(null);
  sessionStorage.removeItem('user');
    // switch to guest cart on logout
    try {
  const guestSaved = sessionStorage.getItem('cart_guest');
  setCart(guestSaved ? JSON.parse(guestSaved) : []);
    } catch (e) {
      setCart([]);
    }
  };

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + parsePrice(item.price) * item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cart,
        user,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        loginUser,
        logoutUser,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
