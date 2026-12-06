import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight, FileQuestion, PhoneCall, Gift, Tag, Percent, CalendarDays } from 'lucide-react';
import { Link } from 'react-router-dom';

const SideDrawer = ({ isOpen, onClose }) => {
  const menuItems = [
    { name: 'Home', icon: Tag, link: '/' },
    { name: 'Enquiry', icon: PhoneCall, link: '/#contact' },
    { name: 'Discounts & Offers', icon: Percent, link: '/#services' },
    { name: 'Occasions', icon: CalendarDays, link: '/#services' },
    { name: 'Corporate Gifting', icon: Gift, link: '/#services' },
    { name: 'FAQ\'s', icon: FileQuestion, link: '/#about' },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110]" />
          <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 left-0 h-full w-72 bg-slate-900 border-r border-white/10 z-[120] flex flex-col">
            <div className="p-6 flex justify-between items-center border-b border-white/10">
              <h2 className="text-xl font-bold text-white">Menu</h2>
              <button onClick={onClose} className="p-2 bg-white/5 rounded-full text-slate-300 hover:text-white hover:bg-white/10 transition-colors"><X size={20} /></button>
            </div>
            
            <div className="flex-1 overflow-y-auto py-4">
              {menuItems.map((item, idx) => (
                <Link key={idx} to={item.link} onClick={onClose} className="flex items-center justify-between px-6 py-4 text-slate-300 hover:text-white hover:bg-white/5 transition-colors border-b border-white/5">
                  <div className="flex items-center gap-3">
                    <item.icon size={18} className="text-purple-400" />
                    <span className="font-medium">{item.name}</span>
                  </div>
                  <ChevronRight size={16} className="text-slate-500" />
                </Link>
              ))}
            </div>
            <div className="p-6 text-center border-t border-white/10">
               <p className="text-xs text-slate-500">© 2024 CouponBazaar</p>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default SideDrawer;