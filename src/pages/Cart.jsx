import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { Trash2, ArrowLeft, ShieldCheck, CreditCard } from 'lucide-react';
import toast from 'react-hot-toast';
import confetti from 'canvas-confetti';
import PaymentModal from '../components/PaymentModal'; // Naya Import

const Cart = () => {
  const navigate = useNavigate();
  const { cart, removeFromCart, clearCart, cartTotal } = useCart();
  const { user } = useAuth();
  const [showPayment, setShowPayment] = useState(false); // Modal State

  const handleCheckoutClick = () => {
    if (!user) {
      toast.error("Please login to checkout!");
      navigate('/login');
      return;
    }
    if (cart.length === 0) return;
    setShowPayment(true); // Open Modal
  };

  const handlePaymentSuccess = () => {
    const existingCoupons = JSON.parse(localStorage.getItem(`myCoupons_${user.email}`)) || [];
    const newCoupons = cart.map(item => ({ ...item, isRedeemed: false, category: item.category || 'Purchased' }));
    const combined = [...existingCoupons];
    newCoupons.forEach(newItem => { if (!combined.find(c => c.id === newItem.id)) combined.push(newItem); });

    localStorage.setItem(`myCoupons_${user.email}`, JSON.stringify(combined));
    clearCart();
    setShowPayment(false);

    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#a855f7', '#06b6d4', '#ec4899', '#f59e0b'] });
    toast.success("Payment Successful! Coupons added.");
    navigate('/my-coupons');
  };

  return (
    <div className="min-h-screen text-white pt-24 md:pt-32 px-4 md:px-6 pb-20 relative">
      <div className="max-w-4xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors bg-white/5 px-4 py-2 rounded-full w-fit"><ArrowLeft className="w-4 h-4" /> Back to Home</button>
        <h1 className="text-4xl md:text-5xl font-black mb-10 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Your Cart</h1>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/40 rounded-3xl border border-white/10 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-slate-300 mb-6">Your Cart is Empty!</h2>
            <button onClick={() => navigate('/')} className="px-8 py-3 bg-purple-600 text-white rounded-full font-bold hover:bg-purple-500 transition-colors">Explore Coupons</button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-4">
              {cart.map((item) => (
                <motion.div key={item.id} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="bg-slate-800/60 border border-white/10 p-5 rounded-2xl flex justify-between items-center backdrop-blur-md">
                  <div><h3 className="text-xl font-bold text-white">{item.brand}</h3><p className="text-sm text-slate-400">Value: <span className="line-through">{item.value}</span></p></div>
                  <div className="flex items-center gap-6"><span className="text-xl font-black text-cyan-400">{item.price}</span><button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-300 bg-red-400/10 p-2 rounded-full transition-colors"><Trash2 size={18} /></button></div>
                </motion.div>
              ))}
            </div>

            <div className="bg-slate-800/80 border border-white/10 p-6 rounded-3xl backdrop-blur-xl h-fit sticky top-28 shadow-2xl">
              <h3 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Order Summary</h3>
              <div className="flex justify-between mb-4 text-slate-300"><span>Items ({cart.length})</span><span>₹{cartTotal}</span></div>
              <div className="flex justify-between mb-4 text-slate-300"><span>Platform Fee</span><span className="text-green-400">Free</span></div>
              <div className="flex justify-between mb-8 text-white font-black text-xl border-t border-white/10 pt-4"><span>Total</span><span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">₹{cartTotal}</span></div>
              <button onClick={handleCheckoutClick} className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-black rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2 text-lg"><CreditCard size={20} /> Checkout Securely</button>
              <p className="text-center text-xs text-slate-400 mt-4 flex items-center justify-center gap-1"><ShieldCheck size={14}/> 100% Secure Payment</p>
            </div>
          </div>
        )}
      </div>

      {/* NAYA PAYMENT MODAL */}
      <PaymentModal 
        isOpen={showPayment} 
        onClose={() => setShowPayment(false)} 
        amount={cartTotal} 
        brandName={`${cart.length} Coupons`}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default Cart;