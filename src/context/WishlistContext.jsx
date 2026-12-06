import React, { createContext, useState, useEffect, useContext } from 'react';
import { useAuth } from './AuthContext';

const WishlistContext = createContext();
export const useWishlist = () => useContext(WishlistContext);

export const WishlistProvider = ({ children }) => {
  const { user } = useAuth();
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    if (user) {
      const saved = JSON.parse(localStorage.getItem(`wishlist_${user.email}`)) || [];
      setWishlist(saved);
    } else {
      setWishlist([]);
    }
  }, [user]);

  useEffect(() => {
    if (user) localStorage.setItem(`wishlist_${user.email}`, JSON.stringify(wishlist));
  }, [wishlist, user]);

  const toggleWishlist = (coupon) => {
    if (!user) return alert("Please login to use Wishlist!");
    setWishlist((prev) => {
      const exists = prev.find(item => item.id === coupon.id);
      if (exists) return prev.filter(item => item.id !== coupon.id);
      return [...prev, coupon];
    });
  };

  return (
    <WishlistContext.Provider value={{ wishlist, toggleWishlist }}>
      {children}
    </WishlistContext.Provider>
  );
};