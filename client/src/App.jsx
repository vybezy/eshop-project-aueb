import { useEffect, useState } from 'react';
import { Link, Route, Routes } from 'react-router';

import AdminProducts from './pages/AdminProducts';
import Cart from './pages/Cart';
import Catalog from './pages/Catalog';
import Login from './pages/Login';
import Register from './pages/Register';
import Checkout from './pages/Checkout';
import Orders from './pages/Orders';

const CART_STORAGE_KEY = 'eshop_cart';

function loadInitialCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [cart, setCart] = useState(loadInitialCart);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage quota errors
    }
  }, [cart]);

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((item) => item.productId === product._id);
      const maxStock =
        typeof product.stock === 'number' ? Number(product.stock) : Infinity;

      if (existing) {
        if (existing.quantity >= maxStock) return prev;
        return prev.map((item) =>
          item.productId === product._id
            ? { ...item, quantity: item.quantity + 1, stock: product.stock }
            : item
        );
      }

      if (maxStock <= 0) return prev;
      return [
        ...prev,
        {
          productId: product._id,
          name: product.name,
          price: Number(product.price),
          stock: product.stock,
          quantity: 1,
        },
      ];
    });
  }

  function handleUpdateQty(productId, newQty) {
    if (newQty <= 0) {
      handleRemoveItem(productId);
      return;
    }

    setCart((prev) =>
      prev.map((item) => {
        if (item.productId !== productId) return item;
        const maxStock =
          typeof item.stock === 'number' ? Number(item.stock) : Infinity;
        return { ...item, quantity: Math.min(newQty, maxStock) };
      })
    );
  }

  function handleRemoveItem(productId) {
    setCart((prev) => prev.filter((item) => item.productId !== productId));
  }

  function handleClearCart() {
    setCart([]);
  }

  const cartCount = cart.reduce((sum, item) => sum + Number(item.quantity), 0);

  return (
    <>
      <nav
        style={{
          display: 'flex',
          gap: 16,
          padding: '12px 16px',
          borderBottom: '1px solid #e5e7eb',
          background: '#f9fafb',
          flexWrap: 'wrap',
        }}
      >
        <Link to="/">Κατάλογος</Link>
        <Link to="/cart">Καλάθι ({cartCount})</Link>
        <Link to="/login">Σύνδεση</Link>
        <Link to="/register">Εγγραφή</Link>
        <Link to="/adminproducts">Admin</Link>
        <Link to="/orders">Οι Παραγγελίες μου</Link>
      </nav>

      {/* different pages (path = page url / element = what it shows) */}
      <Routes>
        <Route path="/" element={<Catalog onAddToCart={handleAddToCart} />} />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onUpdateQty={handleUpdateQty}
              onRemoveItem={handleRemoveItem}
              onClearCart={handleClearCart}
            />
          }
        />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/adminproducts" element={<AdminProducts />} />
        <Route path="/checkout" element={<Checkout cart={cart} onClearCart={handleClearCart} />}/>
        <Route path="/orders" element={<Orders />} />
      </Routes>
    </>
  );
}