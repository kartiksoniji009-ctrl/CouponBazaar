import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Ticket, HelpCircle, LogOut, User, Search, ShoppingCart, Menu, Zap, ShieldAlert, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext'; 
import { motion } from 'framer-motion';

const Navbar = ({ openChat, openDrawer }) => {
  const { user, logout } = useAuth();
  const { cart } = useCart();
  const { wishlist } = useWishlist(); 
  const navigate = useNavigate();
  const location = useLocation();

  // Home button click handler
  const handleHomeClick = (e) => {
    e.preventDefault();
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' }); // Direct top par scroll
  };

  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => { document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' }); }, 100);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed w-full top-0 z-50">
      {/* Announcement Bar */}
      <div className="bg-gradient-to-r from-purple-600 via-pink-500 to-cyan-500 text-white text-xs md:text-sm font-bold py-1.5 overflow-hidden relative flex items-center">
        <motion.div animate={{ x: [0, -1000] }} transition={{ repeat: Infinity, duration: 15, ease: "linear" }} className="flex whitespace-nowrap gap-8">
          <span className="flex items-center gap-2"><Zap size={14}/> Flat 50% OFF on your first purchase! Use Code: SAVE50</span>
          <span className="flex items-center gap-2"><Zap size={14}/> 100% Verified Coupons - Guaranteed Savings</span>
        </motion.div>
      </div>

      <nav className="bg-slate-900/90 backdrop-blur-xl border-b border-white/10 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 md:px-6 py-3 flex justify-between items-center gap-4">
          
          <div className="flex items-center gap-3">
            <button onClick={openDrawer} className="md:hidden text-white hover:text-purple-400 transition-colors"><Menu size={26} /></button>
            <Link to="/" className="flex items-center gap-2 group shrink-0" onClick={handleHomeClick}>
              <Ticket className="text-purple-500 w-7 h-7 md:w-8 md:h-8 group-hover:rotate-12 transition-transform" />
              <h1 className="text-xl md:text-2xl font-black tracking-tighter text-white">Coupon<span className="text-purple-500">Bazaar</span></h1>
            </Link>
          </div>
          
          <div className="hidden lg:flex flex-1 max-w-xs relative group">
            <input type="text" placeholder="Search brands..." className="w-full bg-slate-800/50 border border-white/10 rounded-full py-2 px-10 text-sm text-white focus:outline-none focus:border-purple-500 focus:bg-slate-800 transition-all font-medium" />
            <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4 group-focus-within:text-purple-400" />
          </div>

          <div className="hidden md:flex space-x-4 lg:space-x-6 text-sm font-bold text-slate-200 items-center">
            {/* Custom Home Button */}
            <button onClick={handleHomeClick} className="hover:text-purple-400 transition-colors uppercase tracking-wider">Home</button>
            
            <a href="#services" onClick={(e) => handleNavClick(e, 'services')} className="hover:text-purple-400 transition-colors cursor-pointer uppercase tracking-wider">Services</a>
            <a href="#about" onClick={(e) => handleNavClick(e, 'about')} className="hover:text-purple-400 transition-colors cursor-pointer uppercase tracking-wider">About Us</a>
            
            <Link to="/my-coupons" className="hover:text-cyan-400 transition-colors uppercase tracking-wider text-cyan-400">My Coupons</Link>
            <Link to="/sell" className="hover:text-purple-400 transition-colors uppercase tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-pink-400 to-cyan-400">Sell</Link>
            
            <button onClick={openChat} className="text-cyan-400 hover:text-cyan-300 transition-colors"><HelpCircle size={20} /></button>
            
            <Link to="/wishlist" className="text-slate-200 hover:text-red-400 transition-colors relative group">
              <Heart size={20} className="group-hover:scale-110 transition-transform" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-[0_0_10px_rgba(239,68,68,0.5)]">{wishlist.length}</span>
              )}
            </Link>

            <Link to="/cart" className="text-slate-200 hover:text-purple-400 transition-colors relative group">
              <ShoppingCart size={20} className="group-hover:scale-110 transition-transform" />
              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-gradient-to-r from-cyan-500 to-purple-500 text-white text-[10px] w-5 h-5 flex items-center justify-center rounded-full font-bold shadow-[0_0_10px_rgba(34,211,238,0.5)]">{cart.length}</span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-3 pl-4 border-l border-white/10">
                {user.role === 'admin' ? (
                  <Link to="/admin" className="flex items-center gap-1.5 text-red-400 hover:text-red-300 font-bold bg-red-500/10 px-3 py-1.5 rounded-full border border-red-500/20"><ShieldAlert size={16} /> Admin</Link>
                ) : (
                  <Link to="/profile" className="flex items-center gap-1.5 text-purple-400 font-bold hover:text-purple-300"><User size={16} /> {user.name}</Link>
                )}
                <button onClick={logout} className="text-red-400 hover:text-red-300 ml-2"><LogOut size={18} /></button>
              </div>
            ) : (
              <Link to="/login" className="px-5 py-1.5 bg-purple-600 hover:bg-purple-500 text-white rounded-full font-bold transition-all shadow-[0_0_10px_rgba(147,51,234,0.4)] uppercase tracking-wider">Login</Link>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;