import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Shield, Wallet, Ticket, ArrowRight, IndianRupee, Gift, Landmark, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myCoupons, setMyCoupons] = useState([]);
  const [mySales, setMySales] = useState([]);

  useEffect(() => {
    if (!user) return navigate('/login');
    
    setMyCoupons(JSON.parse(localStorage.getItem(`myCoupons_${user.email}`)) || []);
    setMySales(JSON.parse(localStorage.getItem(`mySales_${user.email}`)) || []);
  }, [user, navigate]);

  const handleSimulatePayout = (id) => {
    const updatedSales = mySales.map(s => s.id === id ? { ...s, status: 'Credited' } : s);
    setMySales(updatedSales);
    localStorage.setItem(`mySales_${user.email}`, JSON.stringify(updatedSales));
    toast.success("Payment Credited to Bank! (Demo)");
  };

  const totalSaved = myCoupons.length * 500;
  const walletBalance = myCoupons.length * 50;

  return (
    <div className="min-h-screen pt-32 pb-20 px-4 md:px-6 relative">
      <div className="max-w-5xl mx-auto">
        {/* User Info Card */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-800/60 border border-white/10 rounded-3xl p-8 backdrop-blur-xl shadow-2xl mb-8 flex flex-col md:flex-row items-center gap-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl"></div>
          <div className="w-32 h-32 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(147,51,234,0.5)] z-10"><User size={60} className="text-white" /></div>
          
          <div className="text-center md:text-left flex-1 z-10">
            <h1 className="text-3xl font-black text-white capitalize mb-2">{user?.name}</h1>
            <p className="text-slate-400 flex items-center justify-center md:justify-start gap-2 mb-2"><Mail size={16}/> {user?.email}</p>
            <span className="inline-flex items-center gap-1 bg-cyan-500/20 text-cyan-400 px-3 py-1 rounded-full text-xs font-bold border border-cyan-500/30 uppercase"><Shield size={14}/> {user?.role} Account</span>
          </div>

          <div className="flex gap-4 z-10">
            <div className="bg-slate-900/50 p-4 rounded-2xl border border-white/5 text-center">
              <p className="text-slate-400 text-xs mb-1 font-bold uppercase tracking-wider">Total Saved</p>
              <p className="text-3xl font-black text-green-400">₹{totalSaved}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-600 to-cyan-600 p-4 rounded-2xl shadow-[0_0_20px_rgba(147,51,234,0.4)] text-center border border-white/10 relative overflow-hidden">
              <Gift className="absolute -right-2 -bottom-2 w-12 h-12 text-white/20" />
              <p className="text-white/80 text-xs mb-1 font-bold uppercase tracking-wider flex items-center justify-center gap-1"><Wallet size={12}/> Wallet</p>
              <p className="text-3xl font-black text-white">₹{walletBalance}</p>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          <div className="bg-slate-800/40 border border-white/10 rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:bg-slate-800/80 transition-colors" onClick={() => navigate('/my-coupons')}>
            <div className="flex items-center gap-4"><div className="p-3 bg-purple-500/20 rounded-xl text-purple-400"><Ticket size={24}/></div><div><h3 className="text-xl font-bold text-white">My Coupons</h3><p className="text-slate-400 text-sm">{myCoupons.length} purchased</p></div></div><ArrowRight className="text-slate-500" />
          </div>
          <div className="bg-slate-800/40 border border-white/10 rounded-2xl p-6 flex items-center justify-between cursor-pointer hover:bg-slate-800/80 transition-colors" onClick={() => navigate('/cart')}>
            <div className="flex items-center gap-4"><div className="p-3 bg-cyan-500/20 rounded-xl text-cyan-400"><IndianRupee size={24}/></div><div><h3 className="text-xl font-bold text-white">My Cart</h3><p className="text-slate-400 text-sm">View items in cart</p></div></div><ArrowRight className="text-slate-500" />
          </div>
        </div>

        {/* MY SALES & PAYOUTS SECTION */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-800/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          <h2 className="text-2xl font-black text-white mb-6 flex items-center gap-2"><Landmark className="text-green-400"/> My Sales & Payouts</h2>
          
          {mySales.length === 0 ? (
            <div className="text-center py-10 bg-slate-900/50 rounded-2xl border border-white/5">
              <p className="text-slate-400 font-medium">You haven't sold any coupons yet.</p>
              <button onClick={() => navigate('/sell')} className="mt-4 px-6 py-2 bg-cyan-600 text-white rounded-full font-bold hover:bg-cyan-500 transition-colors">Sell Now</button>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/80 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="p-4 font-bold rounded-tl-xl">Brand</th>
                    <th className="p-4 font-bold">Price</th>
                    <th className="p-4 font-bold">Date</th>
                    <th className="p-4 font-bold">Status</th>
                    <th className="p-4 font-bold rounded-tr-xl">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {mySales.map((sale) => (
                    <tr key={sale.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-4 font-bold text-white">{sale.brand}</td>
                      <td className="p-4 text-cyan-400 font-bold">{sale.price}</td>
                      <td className="p-4 text-slate-400 text-sm">{sale.date}</td>
                      <td className="p-4">
                        {sale.status === 'Credited' ? (
                          <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30 flex items-center gap-1 w-fit"><CheckCircle2 size={12}/> Credited</span>
                        ) : (
                          <span className="bg-orange-500/20 text-orange-400 px-3 py-1 rounded-full text-xs font-bold border border-orange-500/30 w-fit">Pending</span>
                        )}
                      </td>
                      <td className="p-4">
                        {sale.status === 'Pending' && (
                          <button onClick={() => handleSimulatePayout(sale.id)} className="px-4 py-1.5 bg-green-500 hover:bg-green-400 text-black text-xs font-bold rounded-lg transition-colors">
                            Receive Money
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
};
export default Profile;