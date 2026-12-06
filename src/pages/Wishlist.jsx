import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';
import { Heart, ArrowLeft, ShoppingCart, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Wishlist = () => {
  const navigate = useNavigate();
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <div className="min-h-screen text-white pt-32 px-4 md:px-6 pb-20 relative">
      <div className="max-w-6xl mx-auto">
        <button onClick={() => navigate('/')} className="flex items-center gap-2 text-slate-300 hover:text-white mb-8 transition-colors bg-white/5 px-4 py-2 rounded-full w-fit">
          <ArrowLeft className="w-4 h-4" /> Back to Home
        </button>

        <h1 className="text-3xl md:text-5xl font-black mb-10 flex items-center gap-4 text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-500 drop-shadow-[0_0_15px_rgba(239,68,68,0.3)]">
          My Wishlist <Heart className="text-red-500 fill-red-500 w-10 h-10 animate-pulse" />
        </h1>

        {wishlist.length === 0 ? (
          <div className="text-center py-20 bg-slate-800/40 rounded-3xl border border-white/10 backdrop-blur-md">
            <Heart className="w-20 h-20 mx-auto text-slate-600 mb-4" />
            <h2 className="text-2xl font-bold text-slate-300 mb-2">Your Wishlist is Empty!</h2>
            <p className="text-slate-500 mb-6">Save your favorite coupons here to buy them later.</p>
            <button onClick={() => navigate('/')} className="px-6 py-2 bg-pink-600 text-white rounded-full font-bold hover:bg-pink-500 transition-colors">
              Explore Coupons
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {wishlist.map((coupon, index) => (
              <motion.div key={coupon.id} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: index * 0.1 }} className="bg-slate-800/60 border border-white/10 rounded-2xl p-6 flex flex-col justify-between backdrop-blur-lg shadow-xl relative overflow-hidden group">
                <div className="relative z-10">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-2xl font-black text-white">{coupon.brand}</h3>
                    <button onClick={() => toggleWishlist(coupon)} className="p-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-full transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                  <p className="text-slate-400 text-sm mb-4 font-medium capitalize">Category: {coupon.category}</p>
                </div>
                
                <div className="mt-6 relative z-10 border-t border-white/10 pt-4 flex items-center justify-between">
                  <span className="text-3xl font-black text-white">{coupon.price}</span>
                  <button onClick={() => { addToCart(coupon); toast.success("Added to Cart!"); }} className="px-6 py-2 bg-gradient-to-r from-cyan-600 to-purple-600 text-white rounded-full font-bold transition-all flex items-center gap-2">
                    <ShoppingCart size={16}/> Add to Cart
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Wishlist;