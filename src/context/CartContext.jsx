import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const { user } = useAuth(); 
  const [cart, setCart] = useState([]);

  useEffect(() => {
    if (user) {
      const savedCart = JSON.parse(localStorage.getItem(`cart_${user.email}`)) || [];
      setCart(savedCart);
    } else {
      setCart([]); 
    }
  }, [user]);

  useEffect(() => {
    if (user) localStorage.setItem(`cart_${user.email}`, JSON.stringify(cart));
  }, [cart, user]);

  const addToCart = (coupon) => {
    if (!user) return alert("Please login first!");
    if (!cart.find(item => item.id === coupon.id)) {
      setCart([...cart, coupon]);
    } else {
      alert("Already in Cart!");
    }
  };

  const removeFromCart = (id) => setCart(cart.filter(item => item.id !== id));
  const clearCart = () => setCart([]);
  const cartTotal = cart.reduce((total, item) => total + parseInt(item.price.replace('₹', '')), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, clearCart, cartTotal }}>
      {children}
    </CartContext.Provider>
  );
};