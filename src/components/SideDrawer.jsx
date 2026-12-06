import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, User, Ticket, ShoppingCart, Heart, LogOut, Home, Info, HelpCircle } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const SideDrawer = ({ isOpen, onClose }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Home', icon: Home, link: '/' },
    { name: 'My Coupons', icon: Ticket, link: '/my-coupons' },
    { name: 'My Cart', icon: ShoppingCart, link: '/cart' },
    { name: 'Wishlist', icon: Heart, link: '/wishlist' },
    { name: 'Profile', icon: User, link: user?.role === 'admin' ? '/admin' : '/profile' },
    { name: 'About Us', icon: Info, link: '/#about' },
    { name: 'Services', icon: HelpCircle, link: '/#services' },
  ];

  const handleLogout = () => {
    logout();
    onClose();
    navigate('/');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]" />
          <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-white/10 z-[120] flex flex-col">
            
            <div className="p-6 flex justify-between items-center border-b border-white/10">
              <h2 className="text-xl font-black text-white">Menu</h2>
              <button onClick={onClose} className="p-2 bg-white/5 rounded-full text-slate-300 hover:text-white hover:bg-white/10"><X size={20} /></button>
            </div>
            
            {user && (
              <div className="p-6 border-b border-white/10 bg-slate-800/50">
                <p className="text-sm text-slate-400 font-bold uppercase">Logged in as</p>
                <p className="text-lg font-black text-cyan-400 capitalize">{user.name}</p>
              </div>
            )}

            <div className="flex-1 overflow-y-auto py-4">
              {menuItems.map((item, idx) => (
                <Link key={idx} to={item.link} onClick={onClose} className="flex items-center justify-between px-6 py-4 text-slate-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-purple-400" />
                    <span className="font-bold">{item.name}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-500" />
                </Link>
              ))}
            </div>
            
            <div className="p-6 border-t border-white/10">
              {user ? (
                <button onClick={handleLogout} className="w-full py-3 bg-red-500/10 text-red-400 font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-red-500/20 transition-colors">
                  <LogOut size={18} /> Logout
                </button>
              ) : (
                <Link to="/login" onClick={onClose} className="w-full py-3 bg-purple-600 text-white font-bold rounded-xl flex items-center justify-center gap-2 hover:bg-purple-500 transition-colors">
                  <User size={18} /> Login / Signup
                </Link>
              )}
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideDrawer;