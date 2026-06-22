import React, { createContext, useContext, useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';

const GlobalContext = createContext();

// Mock Products
const MOCK_PRODUCTS = [
  { id: 1, name: 'Strawberry Cupcake', category: 'Cupcakes', price: 4.5, image: 'https://images.unsplash.com/photo-1599785209707-a456fc1337bb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Classic vanilla cupcake with strawberry buttercream.' },
  { id: 2, name: 'Chocolate Truffle Cake', category: 'Cakes', price: 45.0, image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Rich chocolate cake layered with dark chocolate ganache.' },
  { id: 3, name: 'Assorted Macarons', category: 'Macarons', price: 12.0, image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Box of 6 assorted French macarons.' },
  { id: 4, name: 'Glazed Donut', category: 'Donuts', price: 3.0, image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Classic yeast donut with vanilla glaze.' },
  { id: 5, name: 'Chocolate Chip Cookies', category: 'Cookies', price: 8.0, image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Pack of 6 chewy chocolate chip cookies.' },
  { id: 6, name: 'Lemon Meringue Tart', category: 'Tarts', price: 6.5, image: 'https://images.unsplash.com/photo-1519869325930-281384150729?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', description: 'Tangy lemon curd topped with toasted meringue.' },
];

export const GlobalProvider = ({ children }) => {
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [isAdmin, setIsAdmin] = useState(false);

  // Cart Functions
  const addToCart = (product, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId, quantity) => {
    setCart(prev => prev.map(item => 
      item.product.id === productId ? { ...item, quantity: Math.max(1, quantity) } : item
    ));
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const getCartTotal = () => cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);

  // Order Functions
  const placeOrder = (customerDetails, pickupTime) => {
    const orderId = `JSB-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder = {
      id: orderId,
      customer: customerDetails,
      items: [...cart],
      total: getCartTotal(),
      status: 'Pending', // Pending, Preparing, Ready For Pickup, Collected
      pickupTime,
      createdAt: new Date().toISOString()
    };
    setOrders(prev => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const updateOrderStatus = (orderId, status) => {
    setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
  };

  // Auth
  const loginAdmin = (username, password) => {
    if (username === 'admin' && password === 'password') {
      setIsAdmin(true);
      return true;
    }
    return false;
  };

  const logoutAdmin = () => setIsAdmin(false);

  return (
    <GlobalContext.Provider value={{
      products, setProducts,
      cart, addToCart, updateCartQuantity, removeFromCart, clearCart, getCartTotal,
      orders, placeOrder, updateOrderStatus,
      isAdmin, loginAdmin, logoutAdmin
    }}>
      {children}
    </GlobalContext.Provider>
  );
};

export const useGlobalContext = () => useContext(GlobalContext);
