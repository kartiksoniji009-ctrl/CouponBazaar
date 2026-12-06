import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowUpDown, ShoppingCart, Star, TrendingUp, Search, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { useAuth } from '../context/AuthContext';
import PaymentModal from '../components/PaymentModal';
import confetti from 'canvas-confetti';
import toast from 'react-hot-toast';

const Category = () => {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { wishlist, toggleWishlist } = useWishlist();
  const { user } = useAuth();
  
  const [coupons, setCoupons] = useState([]); 
  const [filteredCoupons, setFilteredCoupons] = useState([]);
  const [loading, setLoading] = useState(true); 
  const [selectedCoupon, setSelectedCoupon] = useState(null); 
  
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('default'); 

  useEffect(() => {
    setLoading(true);
    fetch('/api/coupons')
      .then(res => res.json())
      .then(data => {
        const filtered = data.filter(c => c.category.toLowerCase() === categoryName.toLowerCase());
        setCoupons(filtered);
        setFilteredCoupons(filtered);
        setLoading(false);
      })
      .catch(err => { console.error("Error:", err); setLoading(false); });
  }, [categoryName]);

  useEffect(() => {
    let result = [...coupons];
    if (searchQuery) result = result.filter(c => c.brand.toLowerCase().includes(searchQuery.toLowerCase()));
    if (sortOrder === 'low') result.sort((a, b) => parseInt(a.price.replace('₹', '')) - parseInt(b.price.replace('₹', '')));
    else if (sortOrder === 'high') result.sort((a, b) => parseInt(b.price.replace('₹', '')) - parseInt(a.price.replace('₹', '')));
    setFilteredCoupons(result);
  }, [searchQuery, sortOrder, coupons]);

  const handlePaymentSuccess = () => {
    const existingCoupons = JSON.parse(localStorage.getItem(`myCoupons_${user.email}`)) || [];
    if (!existingCoupons.find(c => c.id === selectedCoupon.id)) {
      existingCoupons.push({ ...selectedCoupon, category: categoryName, isRedeemed: false });
      localStorage.setItem(`myCoupons_${user.email}`, JSON.stringify(existingCoupons));
    }
    setSelectedCoupon(null);
    confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 }, colors: ['#a855f7', '#06b6d4', '#ec4899', '#f59e0b'] });
    toast.success("Payment Successful! Coupon added.");
    navigate('/my-coupons');
  };

  return (
    <div className="min-h-screen text-white pt-28 md:pt-32 px-4 md:px-6 pb-20 relative">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white mb-6 transition-colors bg-white/5 px-4 py-2 rounded-full w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <h1 className="text-3xl md:text-5xl font-black capitalize bg-gradient-to-r from-cyan-400 to-purple-500 bg-clip-text text-transparent">{categoryName} Coupons</h1>
          
          <div className="flex flex-col md:flex-row gap-3 w-full md:w-auto">
            <div className="relative w-full md:w-64">
              <input type="text" placeholder="Search brand..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="w-full bg-slate-800/80 border border-white/10 px-4 py-2 pl-10 rounded-lg text-sm focus:outline-none focus:border-cyan-500 text-white" />
              <Search className="absolute left-3 top-2.5 text-slate-400 w-4 h-4" />
            </div>
            <div className="relative w-full md:w-auto">
              <select value={sortOrder} onChange={(e) => setSortOrder(e.target.value)} className="w-full bg-slate-800/80 border border-white/10 px-4 py-2 pl-10 rounded-lg text-sm focus:outline-none focus:border-cyan-500 text-white appearance-none cursor-pointer">
                <option value="default">Sort by Price</option><option value="low">Price: Low to High</option><option value="high">Price: High to Low</option>
              </select>
              <ArrowUpDown className="absolute left-3 top-2.5 text-slate-400 w-4 h-4 pointer-events-none" />
            </div>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             {[1, 2, 3].map((skeleton) => (
              <div key={skeleton} className="bg-slate-800/40 border border-white/5 rounded-2xl p-6 h-[280px] animate-pulse flex flex-col justify-between">
                <div><div className="w-24 h-8 bg-slate-700 rounded-md mb-4"></div><div className="w-32 h-4 bg-slate-700 rounded-md mb-2"></div></div>
                <div className="mt-6 border-t border-white/5 pt-4"><div className="w-full h-10 bg-slate-700 rounded-xl"></div></div>
              </div>
            ))}
          </div>
        ) : filteredCoupons.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/40 rounded-3xl border border-white/10"><h2 className="text-2xl font-bold text-slate-300 mb-2">No Coupons Found!</h2><p className="text-slate-500">Try searching for a different brand.</p></div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredCoupons.map((coupon, index) => {
              const isWishlisted = wishlist.find(w => w.id === coupon.id);
              return (
              <motion.div 
                key={coupon.id} 
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: index * 0.1 }} 
                whileTap={{ scale: 0.98 }}
                className="bg-slate-800/60 border border-white/10 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-lg hover:border-cyan-500/50 transition-colors shadow-xl relative overflow-hidden group"
              >
                <div className="absolute top-0 right-0 bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-lg flex items-center gap-1 shadow-lg z-20"><TrendingUp size={12}/> Trending</div>
                
                <button onClick={() => { toggleWishlist(coupon); if(user) toast.success(isWishlisted ? "Removed" : "Added to Wishlist"); }} className={`absolute top-4 right-4 z-30 p-2 rounded-full transition-colors ${isWishlisted ? 'bg-red-500/20 text-red-500' : 'bg-white/5 text-slate-400 hover:text-red-400'}`}>
                   <Heart size={18} fill={isWishlisted ? "currentColor" : "none"} />
                </button>

                <div className="relative z-10 mt-4">
                  <h3 className="text-2xl font-black text-white mb-2">{coupon.brand}</h3>
                  <div className="flex items-center gap-3 mb-4"><div className="flex items-center gap-1 text-yellow-400 text-xs font-bold bg-white/5 px-2 py-1 rounded"><Star size={12} fill="currentColor" /> 4.8</div><div className="text-xs font-bold text-green-400 bg-green-500/10 px-2 py-1 rounded">95% Success</div></div>
                  <p className="text-slate-400 text-sm mb-1 font-medium">Value: <span className="line-through">{coupon.value}</span></p>
                  <p className="text-slate-400 text-sm mb-4 font-medium">Expiry: {coupon.expiry}</p>
                </div>
                
                <div className="mt-6 relative z-10 border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-3xl font-black text-white">{coupon.price}</span>
                    <motion.button whileTap={{ scale: 0.9 }} onClick={() => { if(!user) { toast.error("Login first!"); navigate('/login'); } else { setSelectedCoupon(coupon); } }} className="px-6 py-2 bg-gradient-to-r from-purple-600 to-cyan-600 text-white rounded-full font-bold transition-all shadow-[0_0_15px_rgba(147,51,234,0.4)]">Buy Now</motion.button>
                  </div>
                  <motion.button whileTap={{ scale: 0.95 }} onClick={() => { addToCart(coupon); toast.success("Added to Cart!"); }} className="w-full py-2 bg-cyan-500/10 border border-cyan-500/30 hover:bg-cyan-500/20 text-cyan-400 rounded-xl font-bold transition-colors flex items-center justify-center gap-2 text-sm uppercase tracking-wider"><ShoppingCart size={16}/> Add to Cart</motion.button>
                </div>
              </motion.div>
            )})}
          </div>
        )}
      </div>

      <PaymentModal 
        isOpen={!!selectedCoupon} 
        onClose={() => setSelectedCoupon(null)} 
        amount={selectedCoupon?.price.replace('₹', '')} 
        brandName={selectedCoupon?.brand}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
};

export default Category;