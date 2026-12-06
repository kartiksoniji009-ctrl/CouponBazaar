import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ShieldAlert, Users, Ticket, TrendingUp, Trash2, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Admin = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (user?.role !== 'admin') {
      toast.error("Access Denied! Admins only.");
      navigate('/');
      return;
    }

    fetch('/api/coupons')
      .then(res => res.json())
      .then(data => {
        setCoupons(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [user, navigate]);

  const handleDelete = async (id) => {
    if(!window.confirm("Are you sure you want to delete this coupon?")) return;
    
    try {
      const res = await fetch(`/api/coupons/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setCoupons(coupons.filter(c => c.id !== id));
        toast.success("Coupon deleted successfully!");
      } else {
        toast.error("Failed to delete coupon");
      }
    } catch (error) {
      toast.error("Server error!");
    }
  };

  return (
    <div className="min-h-screen pt-28 md:pt-32 pb-20 px-4 md:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <motion.h1 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-3xl md:text-5xl font-black mb-8 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-purple-500 flex items-center gap-3">
          <ShieldAlert size={36} className="text-red-400"/> Admin Dashboard
        </motion.h1>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 mb-8 md:mb-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-white/10 p-4 md:p-6 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="p-2 md:p-3 bg-cyan-500/20 text-cyan-400 rounded-xl"><Users size={20} className="md:w-6 md:h-6"/></div>
              <h3 className="text-slate-400 font-bold uppercase text-xs md:text-sm">Total Users</h3>
            </div>
            <p className="text-2xl md:text-4xl font-black text-white">1,248</p>
          </motion.div>
          
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-slate-800/60 border border-white/10 p-4 md:p-6 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="p-2 md:p-3 bg-purple-500/20 text-purple-400 rounded-xl"><Ticket size={20} className="md:w-6 md:h-6"/></div>
              <h3 className="text-slate-400 font-bold uppercase text-xs md:text-sm">Active Coupons</h3>
            </div>
            <p className="text-2xl md:text-4xl font-black text-white">{coupons.length}</p>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-800/60 border border-white/10 p-4 md:p-6 rounded-2xl backdrop-blur-xl">
            <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
              <div className="p-2 md:p-3 bg-green-500/20 text-green-400 rounded-xl"><TrendingUp size={20} className="md:w-6 md:h-6"/></div>
              <h3 className="text-slate-400 font-bold uppercase text-xs md:text-sm">Total Revenue</h3>
            </div>
            <p className="text-2xl md:text-4xl font-black text-white">₹45,200</p>
          </motion.div>
        </div>

        {/* Manage Coupons Section */}
        <div className="bg-slate-800/40 border border-white/10 rounded-3xl p-4 md:p-8 backdrop-blur-xl shadow-2xl">
          <h2 className="text-xl md:text-2xl font-bold text-white mb-6">Manage Coupons</h2>
          
          {loading ? (
             <div className="py-20 text-center"><Loader2 className="w-10 h-10 animate-spin mx-auto text-cyan-400"/></div>
          ) : coupons.length === 0 ? (
             <div className="py-20 text-center text-slate-400 font-medium bg-slate-900/50 rounded-2xl">No coupons available right now.</div>
          ) : (
            <>
              {/* DESKTOP TABLE VIEW (Hidden on Mobile) */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-900/60 text-slate-400 text-sm uppercase tracking-wider">
                      <th className="p-4 font-bold">Brand</th>
                      <th className="p-4 font-bold">Category</th>
                      <th className="p-4 font-bold">Price</th>
                      <th className="p-4 font-bold">Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    <AnimatePresence>
                      {coupons.map((coupon) => (
                        <motion.tr key={coupon.id} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, x: -20 }} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                          <td className="p-4 font-bold text-white">{coupon.brand}</td>
                          <td className="p-4 text-slate-300 capitalize">{coupon.category}</td>
                          <td className="p-4 text-cyan-400 font-bold">{coupon.price}</td>
                          <td className="p-4">
                            <button onClick={() => handleDelete(coupon.id)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg transition-colors">
                              <Trash2 size={18} />
                            </button>
                          </td>
                        </motion.tr>
                      ))}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              {/* MOBILE CARD VIEW (Hidden on Desktop) */}
              <div className="md:hidden grid grid-cols-1 sm:grid-cols-2 gap-4">
                <AnimatePresence>
                  {coupons.map((coupon) => (
                    <motion.div 
                      key={coupon.id} 
                      layout
                      initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }}
                      className="bg-slate-900/80 border border-white/10 p-5 rounded-2xl flex flex-col gap-4 relative group"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="text-xl font-black text-white">{coupon.brand}</h3>
                          <span className="text-[10px] font-bold text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded uppercase tracking-wider mt-1 inline-block">{coupon.category}</span>
                        </div>
                        <button onClick={() => handleDelete(coupon.id)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-colors">
                          <Trash2 size={18} />
                        </button>
                      </div>
                      
                      <div className="flex justify-between items-center border-t border-white/5 pt-3">
                        <span className="text-xs text-slate-400 font-bold uppercase">Price</span>
                        <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">{coupon.price}</span>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Admin;