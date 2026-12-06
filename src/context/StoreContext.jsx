import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_PRODUCTS, INITIAL_POSTS, INITIAL_ORDERS } from '../data/storeData';

const StoreContext = createContext(null);

const STORAGE_KEYS = {
  PRODUCTS: 'tdt_products_v2',
  POSTS: 'tdt_posts_v2',
  ORDERS: 'tdt_orders_v2',
  CART: 'tdt_cart_v2',
  LANG: 'tdt_lang_v2',
  ADMIN_AUTH: 'tdt_admin_auth_v2',
};

function loadState(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }) {
  const [lang, setLang] = useState(() => loadState(STORAGE_KEYS.LANG, 'en'));
  const [products, setProducts] = useState(() => loadState(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS));
  const [posts, setPosts] = useState(() => loadState(STORAGE_KEYS.POSTS, INITIAL_POSTS));
  const [orders, setOrders] = useState(() => loadState(STORAGE_KEYS.ORDERS, INITIAL_ORDERS));
  const [cart, setCart] = useState(() => loadState(STORAGE_KEYS.CART, []));
  const [isAdmin, setIsAdmin] = useState(() => loadState(STORAGE_KEYS.ADMIN_AUTH, false));

  useEffect(() => { localStorage.setItem(STORAGE_KEYS.LANG, JSON.stringify(lang)); }, [lang]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.POSTS, JSON.stringify(posts)); }, [posts]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders)); }, [orders]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart)); }, [cart]);
  useEffect(() => { localStorage.setItem(STORAGE_KEYS.ADMIN_AUTH, JSON.stringify(isAdmin)); }, [isAdmin]);

  const addToCart = (item) => {
    setCart((prev) => [...prev, { ...item, cartItemId: `${item.productId}-${Date.now()}` }]);
  };

  const removeFromCart = (cartItemId) => {
    setCart((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const clearCart = () => setCart([]);

  const placeOrder = (orderPayload) => {
    const newOrder = {
      id: `TDT-2026-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'Pending Verification',
      ...orderPayload,
    };
    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const togglePostLike = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  const incrementPostView = (postId) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === postId ? { ...p, views: p.views + 1 } : p))
    );
  };

  const addPostComment = (postId, author, text) => {
    if (!author.trim() || !text.trim()) return;
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  author: author.trim(),
                  date: new Date().toISOString().slice(0, 10),
                  text: text.trim(),
                },
              ],
            }
          : p
      )
    );
  };

  const resetDemoData = () => {
    setProducts(INITIAL_PRODUCTS);
    setPosts(INITIAL_POSTS);
    setOrders(INITIAL_ORDERS);
    setCart([]);
  };

  return (
    <StoreContext.Provider
      value={{
        lang,
        setLang,
        products,
        setProducts,
        posts,
        setPosts,
        orders,
        setOrders,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        placeOrder,
        togglePostLike,
        incrementPostView,
        addPostComment,
        isAdmin,
        setIsAdmin,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export const useStore = () => useContext(StoreContext);
