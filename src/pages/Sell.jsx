import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Loader2, CheckCircle, Landmark, CreditCard, User, PlusCircle, ArrowRight, Smartphone } from 'lucide-react';
import toast from 'react-hot-toast';

const Sell = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [recentSales, setRecentSales] = useState([]);
  
  const [payoutMethod, setPayoutMethod] = useState('bank'); // 'bank' or 'upi'
  const audioRef = useRef(null); // Sound ke liye Ref

  const [formData, setFormData] = useState({
    brand: '', value: '', price: '', category: 'fashion', expiry: '',
    sellerName: '', accountNumber: '', ifscCode: '', upiId: ''
  });

  // Sound Preload: Page load hote hi "Paisa Hi Paisa Hoga" wali sound load ho jayegi
  useEffect(() => {
    // 👇 Ye hai Akshay Kumar wali "Paisa Hi Paisa Hoga" sound ka direct link 👇
    audioRef.current = new Audio('https://storage.instantsbutton.com/paisa-hi-paisa-hogaya.mp3');
    audioRef.current.preload = 'auto'; 
    audioRef.current.load(); 
  }, []);

  const playSuccessSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0; 
      audioRef.current.volume = 0.8; 
      audioRef.current.play().catch(e => console.log("Sound blocked:", e));
    }
  };

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    const sales = JSON.parse(localStorage.getItem(`mySales_${user.email}`)) || [];
    setRecentSales(sales.reverse());
  }, [user, navigate, isSuccess]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === 'ifscCode') {
      setFormData({ ...formData, [name]: value.toUpperCase() });
    } else if (name === 'accountNumber') {
      setFormData({ ...formData, [name]: value.replace(/\D/g, '').slice(0, 14) }); 
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.sellerName.trim()) {
      return toast.error("Account Holder Name is required!");
    }

    if (payoutMethod === 'bank') {
      if (formData.accountNumber.length !== 14) {
        return toast.error("Account Number exactly 14 digits ka hona chahiye!");
      }
      if (formData.ifscCode.length !== 11) {
        return toast.error("IFSC Code exactly 11 characters ka hona chahiye!");
      }
    } else {
      if (!formData.upiId.includes('@')) {
        return toast.error("Please enter a valid UPI ID!");
      }
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/coupons/sell', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brand: formData.brand, 
          value: `₹${formData.value}`, 
          price: `₹${formData.price}`, 
          category: formData.category, 
          expiry: formData.expiry
        })
      });

      if (response.ok) {
        const newSale = {
          id: Date.now(),
          brand: formData.brand,
          price: `₹${formData.price}`,
          category: formData.category,
          expiry: formData.expiry,
          status: 'Pending',
          payoutMethod: payoutMethod,
          payoutDetails: payoutMethod === 'bank' ? `Acc: ...${formData.accountNumber.slice(-4)}` : formData.upiId,
          date: new Date().toLocaleDateString()
        };
        
        const existingSales = JSON.parse(localStorage.getItem(`mySales_${user.email}`)) || [];
        existingSales.push(newSale);
        localStorage.setItem(`mySales_${user.email}`, JSON.stringify(existingSales));

        setIsSuccess(true);
        toast.success("Coupon Listed Successfully!");
        
        // 🔥 YAHAN 'PAISA HI PAISA HOGA' WALI SOUND BAJEGI 🔥
        playSuccessSound(); 

      } else {
        toast.error("Server error while listing coupon.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Network error! Make sure backend is running.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setFormData({ brand: '', value: '', price: '', category: 'fashion', expiry: '', sellerName: '', accountNumber: '', ifscCode: '', upiId: '' });
    setIsSuccess(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-32 pb-20 relative">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-4xl bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
        
        {isSuccess ? (
          <div className="text-center py-10">
            <CheckCircle className="w-20 h-20 text-green-400 mx-auto mb-4 animate-bounce" />
            <h2 className="text-3xl font-black text-white mb-2">Coupon Listed!</h2>
            <p className="text-slate-400 font-medium mb-8">Your coupon is now live on the marketplace.</p>

            <div className="bg-slate-800/60 border border-white/10 rounded-2xl overflow-hidden mb-8 text-left max-w-2xl mx-auto">
              <div className="p-4 border-b border-white/10 flex justify-between items-center bg-slate-900/50">
                <h3 className="text-lg font-bold text-white">My Recent Sales</h3>
                <button onClick={() => navigate('/profile')} className="text-cyan-400 text-sm font-bold flex items-center gap-1 hover:text-cyan-300">View All <ArrowRight size={14}/></button>
              </div>
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-900/50 text-slate-400 text-xs uppercase tracking-wider">
                    <th className="p-3 font-bold">Brand</th>
                    <th className="p-3 font-bold">Price</th>
                    <th className="p-3 font-bold">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentSales.slice(0, 3).map((sale) => (
                    <tr key={sale.id} className="border-b border-white/5">
                      <td className="p-3 font-bold text-white">{sale.brand}</td>
                      <td className="p-3 text-cyan-400 font-bold">{sale.price}</td>
                      <td className="p-3">
                        {sale.status === 'Credited' ? (
                          <span className="text-green-400 text-xs font-bold flex items-center gap-1"><CheckCircle size={12}/> Credited</span>
                        ) : (
                          <span className="text-orange-400 text-xs font-bold">Pending</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <button onClick={resetForm} className="px-8 py-3 bg-gradient-to-r from-purple-600 to-cyan-600 hover:from-purple-500 hover:to-cyan-500 text-white font-black rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)] flex items-center justify-center gap-2 mx-auto">
              <PlusCircle size={20} /> Sell Another Coupon
            </button>
          </div>
        ) : (
          <>
            <h2 className="text-3xl font-black mb-2 bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">Sell Your Coupon</h2>
            <p className="text-slate-400 mb-8 font-medium">Fill coupon details and choose how you want to get paid.</p>
            
            <form className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6" onSubmit={handleSubmit}>
              
              {/* COUPON DETAILS */}
              <div className="md:col-span-2 border-b border-white/10 pb-2 mb-2"><h3 className="text-lg font-bold text-white flex items-center gap-2"><CreditCard className="text-cyan-400" size={20}/> Coupon Details</h3></div>
              
              <div><label className="block text-sm font-bold text-slate-300 mb-1">Brand</label><input type="text" name="brand" required value={formData.brand} onChange={handleChange} placeholder="e.g. Myntra" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>
              <div><label className="block text-sm font-bold text-slate-300 mb-1">Category</label><select name="category" value={formData.category} onChange={handleChange} className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none"><option value="fashion">Fashion</option><option value="beauty">Beauty</option><option value="footwear">Footwear</option><option value="electronics">Electronics</option></select></div>
              <div><label className="block text-sm font-bold text-slate-300 mb-1">Value (₹)</label><input type="number" name="value" required value={formData.value} onChange={handleChange} placeholder="e.g. 1000" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>
              <div><label className="block text-sm font-bold text-slate-300 mb-1">Selling Price (₹)</label><input type="number" name="price" required value={formData.price} onChange={handleChange} placeholder="e.g. 400" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>
              <div className="md:col-span-2"><label className="block text-sm font-bold text-slate-300 mb-1">Expiry Date</label><input type="date" name="expiry" required value={formData.expiry} onChange={handleChange} className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>

              {/* PAYOUT DETAILS */}
              <div className="md:col-span-2 border-b border-white/10 pb-2 mt-6 mb-2"><h3 className="text-lg font-bold text-white flex items-center gap-2"><Landmark className="text-green-400" size={20}/> Payout Details</h3></div>
              
              <div className="md:col-span-2">
                <label className="block text-sm font-bold text-slate-300 mb-1">Account Holder Name (Required)</label>
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" />
                  <input type="text" name="sellerName" required value={formData.sellerName} onChange={handleChange} placeholder="Name as per bank" className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:border-green-500 focus:outline-none" />
                </div>
              </div>

              {/* Bank / UPI Toggle */}
              <div className="md:col-span-2 flex bg-slate-800/50 p-1.5 rounded-xl border border-white/10 w-full max-w-md mx-auto mb-4">
                <button type="button" onClick={() => setPayoutMethod('bank')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${payoutMethod === 'bank' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>
                  <Landmark size={16}/> Bank Account
                </button>
                <button type="button" onClick={() => setPayoutMethod('upi')} className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all flex items-center justify-center gap-2 ${payoutMethod === 'upi' ? 'bg-slate-700 text-white shadow-sm' : 'text-slate-400 hover:text-slate-200'}`}>
                  <Smartphone size={16}/> UPI ID
                </button>
              </div>

              {/* Bank Fields */}
              {payoutMethod === 'bank' && (
                <>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-1">Account Number (14 Digits)</label>
                    <input type="text" name="accountNumber" maxLength="14" required value={formData.accountNumber} onChange={handleChange} placeholder="Enter 14-digit Acc No." className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none font-mono tracking-wider" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-300 mb-1">IFSC Code (11 Chars)</label>
                    <input type="text" name="ifscCode" maxLength="11" required value={formData.ifscCode} onChange={handleChange} placeholder="e.g. BARB0CHAUKA" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none uppercase font-mono tracking-wider" />
                  </div>
                </>
              )}

              {/* UPI Fields */}
              {payoutMethod === 'upi' && (
                <div className="md:col-span-2">
                  <label className="block text-sm font-bold text-slate-300 mb-1">UPI ID</label>
                  <input type="text" name="upiId" required value={formData.upiId} onChange={handleChange} placeholder="e.g. 9876543210@ybl" className="w-full bg-slate-800 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-green-500 focus:outline-none font-mono" />
                </div>
              )}

              <div className="md:col-span-2 mt-6">
                <button type="submit" disabled={isSubmitting} className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)] disabled:opacity-50 flex justify-center items-center gap-2 uppercase tracking-wider text-lg">
                  {isSubmitting ? <><Loader2 className="animate-spin" size={20}/> Listing...</> : "Submit & List Coupon"}
                </button>
              </div>
            </form>
          </>
        )}
      </motion.div>
    </div>
  );
};

export default Sell;