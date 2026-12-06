import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext'; // Naya Import
import { Toaster } from 'react-hot-toast'; 
import Background from './components/Background';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Category from './pages/Category';
import Login from './pages/Login';
import Sell from './pages/Sell';
import MyCoupons from './pages/MyCoupons';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Admin from './pages/Admin';
import NotFound from './pages/NotFound';
import Wishlist from './pages/Wishlist'; // Naya Page
import LoadingScreen from './components/LoadingScreen';
import ChatBot from './components/ChatBot';
import SideDrawer from './components/SideDrawer';
import MobileNav from './components/MobileNav';
import ScrollToTop from './components/ScrollToTop';
import AutoScrollToTop from './components/AutoScrollToTop';

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isChatOpen, setIsChatOpen] = useState(false); 
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  if (isLoading) return <LoadingScreen />;

  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider> {/* Wrap with WishlistProvider */}
          <Router>
            <AutoScrollToTop />
            <Toaster position="top-center" toastOptions={{ style: { background: '#1e293b', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' } }} />
            <Background />
            
            <div className="relative z-10 pb-16 md:pb-0"> 
              <Navbar openChat={() => setIsChatOpen(true)} openDrawer={() => setIsDrawerOpen(true)} />
              
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/category/:categoryName" element={<Category />} />
                <Route path="/login" element={<Login />} />
                <Route path="/sell" element={<Sell />} />
                <Route path="/my-coupons" element={<MyCoupons />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/profile" element={<Profile />} />
                <Route path="/admin" element={<Admin />} />
                <Route path="/wishlist" element={<Wishlist />} /> {/* Naya Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
              
              <ChatBot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
              <SideDrawer isOpen={isDrawerOpen} onClose={() => setIsDrawerOpen(false)} />
              <MobileNav />
              <ScrollToTop />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;