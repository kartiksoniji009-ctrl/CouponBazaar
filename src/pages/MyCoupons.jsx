import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, CheckCircle, Ticket, ShieldCheck, X, QrCode } from 'lucide-react';
import { QRCodeCanvas } from 'qrcode.react';

const MyCoupons = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [myCoupons, setMyCoupons] = useState([]);
  const [qrModal, setQrModal] = useState(null);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    // User ke email wale coupons fetch karein
    const savedCoupons = JSON.parse(localStorage.getItem(`myCoupons_${user.email}`)) || [];
    setMyCoupons(savedCoupons);
  }, [user, navigate]);

  const handleRedeem = (id) => {
    const updatedCoupons = myCoupons.map(coupon => 
      coupon.id === id ? { ...coupon, isRedeemed: true } : coupon
    );
    setMyCoupons(updatedCoupons);
    localStorage.setItem(`myCoupons_${user.email}`, JSON.stringify(updatedCoupons));
    setQrModal(null);
    alert("Coupon Redeemed Successfully! You can use it now.");
  };

  return (
    <div className="min-h-screen text-white pt-32 px-4 md:px-6 pb-20 relative">
      <div className="max-w-5xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors bg-white/5 px-4 py-2 rounded-full w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <h1 className="text-3xl md:text-5xl font-black mb-10 bg-gradient-to-r from-purple-400 via-cyan-400 to-blue-500 bg-clip-text text-transparent">
          My Purchased Coupons
        </h1>

        {myCoupons.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/10 backdrop-blur-md">
            <Ticket className="w-20 h-20 mx-auto text-slate-600 mb-4" />
            <h2 className="text-2xl font-bold text-slate-300 mb-2">No Coupons Yet!</h2>
            <p className="text-slate-500 mb-6">Looks like you haven't bought any coupons from this account.</p>
            <button onClick={() => navigate('/')} className="px-6 py-2 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-500 transition-colors">
              Explore Coupons
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {myCoupons.map((coupon, index) => (
              <motion.div key={coupon.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} className={`bg-slate-800/80 border ${coupon.isRedeemed ? 'border-slate-600 opacity-70' : 'border-purple-500/50'} rounded-2xl p-6 relative overflow-hidden`}>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{coupon.brand}</h3>
                    <p className="text-sm text-slate-400 capitalize">{coupon.category} Coupon</p>
                  </div>
                  {coupon.isRedeemed ? (
                    <span className="bg-slate-700 text-slate-300 px-3 py-1 rounded-full text-xs font-bold border border-slate-600">Used</span>
                  ) : (
                    <span className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-xs font-bold border border-green-500/30">Active</span>
                  )}
                </div>

                <div className="bg-slate-900/50 p-4 rounded-xl border border-dashed border-slate-600 mb-6 flex justify-between items-center">
                  <div>
                    <p className="text-xs text-slate-400 mb-1">Coupon Code</p>
                    <p className="text-lg font-mono font-bold text-cyan-400 tracking-wider">
                      {coupon.isRedeemed ? 'XXXX-XXXX' : `SAVE-${coupon.brand.toUpperCase().substring(0, 3)}-${coupon.id.toString().slice(-4)}`}
                    </p>
                  </div>
                  <ShieldCheck className="text-green-500 w-8 h-8" />
                </div>

                <div className="flex justify-between items-center">
                  <span className="text-sm text-slate-400">Expires: {coupon.expiry}</span>
                  <button onClick={() => setQrModal(coupon)} disabled={coupon.isRedeemed} className={`px-6 py-2 rounded-full font-bold transition-all flex items-center gap-2 ${coupon.isRedeemed ? 'bg-slate-700 text-slate-500 cursor-not-allowed' : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]'}`}>
                    {coupon.isRedeemed ? 'Used' : <><QrCode size={18}/> Show QR</>}
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* QR Code Modal */}
      <AnimatePresence>
        {qrModal && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm px-4">
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-slate-800 border border-white/20 p-8 rounded-3xl max-w-sm w-full relative text-center shadow-2xl">
              <button onClick={() => setQrModal(null)} className="absolute top-4 right-4 text-gray-400 hover:text-white bg-white/5 p-2 rounded-full"><X size={18}/></button>
              
              <h2 className="text-2xl font-black text-white mb-2">{qrModal.brand} Coupon</h2>
              <p className="text-slate-400 text-sm mb-6">Scan this QR at checkout</p>
              
              <div className="bg-white p-4 rounded-xl inline-block mx-auto mb-6">
                <QRCodeCanvas value={`COUPON-${qrModal.brand}-${qrModal.id}`} size={200} bgColor={"#ffffff"} fgColor={"#000000"} level={"H"}/>
              </div>
              
              <div className="bg-slate-900/50 p-3 rounded-lg mb-6">
                <p className="text-xs text-slate-400 mb-1">Or use code</p>
                <p className="text-lg font-mono font-bold text-cyan-400">SAVE-{qrModal.brand.toUpperCase().substring(0,3)}-{qrModal.id.toString().slice(-4)}</p>
              </div>

              <button onClick={() => handleRedeem(qrModal.id)} className="w-full py-3 bg-gradient-to-r from-green-500 to-emerald-500 text-black font-black rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                Mark as Used
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MyCoupons;