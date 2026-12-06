import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Sparkles, Footprints, Laptop, ShieldCheck, CreditCard, Ticket, Send, ChevronRight, Star, Zap, Users, Award, TrendingUp, ChevronDown, CheckCircle2 } from 'lucide-react';
import toast from 'react-hot-toast';

const Home = () => {
  const navigate = useNavigate();
  const [contactForm, setContactForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [currentSlide, setCurrentSlide] = useState(0);
  const [openFaq, setOpenFaq] = useState(null);
  const [featuredCoupons, setFeaturedCoupons] = useState([]);

  const slides = [
    { title: "FAB Fashion Finds", subtitle: "Flat 6% Cashback with Vouchers", btnText: "Shop Fashion", text: "text-pink-400", border: "border-pink-500/50", glow: "from-pink-500/30 to-transparent", link: "/category/fashion" },
    { title: "Latest Electronics", subtitle: "Save up to ₹5000 on Top Brands", btnText: "Explore Gadgets", text: "text-cyan-400", border: "border-cyan-500/50", glow: "from-cyan-500/30 to-transparent", link: "/category/electronics" },
    { title: "Beauty Bazaar", subtitle: "Glow up with exclusive offers", btnText: "View Beauty", text: "text-purple-400", border: "border-purple-500/50", glow: "from-purple-500/30 to-transparent", link: "/category/beauty" }
  ];

  useEffect(() => {
    const fallbackData = [
      { id: 1, brand: 'Myntra', value: '₹1000', price: '₹400', category: 'fashion' },
      { id: 2, brand: 'Amazon', value: '₹500', price: '₹200', category: 'electronics' },
      { id: 3, brand: 'Nike', value: '₹3000', price: '₹1200', category: 'footwear' },
      { id: 4, brand: 'Nykaa', value: '₹800', price: '₹199', category: 'beauty' },
    ];

    fetch('/api/coupons')
      .then(res => res.json())
      .then(data => {
        if (data && data.length > 0) {
          const shuffled = data.sort(() => 0.5 - Math.random());
          setFeaturedCoupons(shuffled.slice(0, 4));
        } else {
          setFeaturedCoupons(fallbackData);
        }
      })
      .catch(err => {
        setFeaturedCoupons(fallbackData);
      });
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: ShoppingBag, gradient: "from-pink-500 to-rose-500" },
    { id: 'beauty', name: 'Beauty', icon: Sparkles, gradient: "from-purple-500 to-indigo-500" },
    { id: 'footwear', name: 'Footwear', icon: Footprints, gradient: "from-orange-500 to-amber-500" },
    { id: 'electronics', name: 'Electronics', icon: Laptop, gradient: "from-cyan-500 to-blue-500" },
  ];

  const trendingBrands = ["Amazon", "Myntra", "Flipkart", "Ajio", "Nike", "Nykaa", "Croma", "Zomato", "Swiggy", "Tata CLiQ"];

  const faqs = [
    { q: "How do I use a coupon?", a: "Purchase a coupon from our website, copy the unique code provided, and paste it during checkout on the brand's official website." },
    { q: "Are these coupons genuine?", a: "Yes! Every coupon is verified by our team and comes with a 100% money-back guarantee if it doesn't work." },
    { q: "Can I sell my unused coupons?", a: "Absolutely. Just go to the 'Sell Coupon' page, fill in the details, and we will list it for other buyers." },
  ];

  return (
    <div className="min-h-screen text-white font-sans overflow-x-hidden relative pt-28 md:pt-36 pb-20 md:pb-0">
      <main className="max-w-7xl mx-auto flex flex-col items-center px-4 md:px-6">
        
        {/* 1. Carousel Banner */}
        <div className={`w-full h-64 md:h-[420px] rounded-3xl overflow-hidden relative mb-12 shadow-[0_0_30px_rgba(147,51,234,0.15)] border-2 ${slides[currentSlide].border} group bg-black/40`}>
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} initial={{ opacity: 0, scale: 1.1 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className={`absolute inset-0 flex flex-col items-center justify-center text-center p-4 md:p-6`}>
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${slides[currentSlide].glow} opacity-60`}></div>
              
              <motion.h1 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.1 }} className={`text-3xl md:text-7xl font-black mb-2 md:mb-4 tracking-tighter relative z-10 ${slides[currentSlide].text} drop-shadow-[0_0_15px_currentColor]`}>
                {slides[currentSlide].title}
              </motion.h1>
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="text-sm md:text-2xl font-bold mb-6 md:mb-8 text-slate-200 relative z-10 tracking-wide">
                {slides[currentSlide].subtitle}
              </motion.p>
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => navigate(slides[currentSlide].link)} className="px-6 py-2 md:px-8 md:py-3 bg-white text-black font-black text-sm md:text-lg rounded-full hover:scale-105 transition-transform flex items-center gap-2 relative z-10 uppercase tracking-wider shadow-lg">
                {slides[currentSlide].btnText} <ChevronRight size={16} strokeWidth={4} />
              </motion.button>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* 2. Trending Brands Marquee */}
        <div className="w-full overflow-hidden bg-white/5 border border-white/10 rounded-full py-3 md:py-4 mb-12 md:mb-20 relative flex items-center">
          <div className="absolute left-0 w-12 md:w-16 h-full bg-gradient-to-r from-[#030303] to-transparent z-10"></div>
          <motion.div animate={{ x: [0, -1500] }} transition={{ repeat: Infinity, duration: 25, ease: "linear" }} className="flex whitespace-nowrap gap-8 md:gap-12 font-black text-slate-400 text-sm md:text-xl uppercase tracking-[0.2em]">
            {trendingBrands.concat(trendingBrands).map((brand, i) => (
              <span key={i} className="flex items-center gap-2"><Star size={12} className="text-cyan-400"/> {brand}</span>
            ))}
          </motion.div>
          <div className="absolute right-0 w-12 md:w-16 h-full bg-gradient-to-l from-[#030303] to-transparent z-10"></div>
        </div>

        {/* 3. Featured Coupons */}
        <div className="w-full mb-16 md:mb-24">
          <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-2xl md:text-5xl font-black text-white drop-shadow-lg mb-6 md:mb-8">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Coupons</span> 🔥</motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
            {featuredCoupons.map((coupon, i) => (
              <motion.div 
                key={coupon.id} 
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(`/category/${coupon.category}`)} 
                className="bg-slate-800/80 border border-white/10 rounded-2xl p-4 md:p-5 flex items-center justify-between hover:border-cyan-500/50 transition-colors cursor-pointer"
              >
                <div>
                  <h4 className="text-lg md:text-xl font-black text-white mb-1">{coupon.brand}</h4>
                  <p className="text-slate-400 text-xs md:text-sm mb-2 font-medium">Value: <span className="line-through">{coupon.value}</span></p>
                  <span className="bg-green-500/20 text-green-400 text-[10px] md:text-xs px-2 py-1 rounded font-bold border border-green-500/20 uppercase">{coupon.category}</span>
                </div>
                <div className="text-right">
                  <p className="text-xl md:text-2xl font-black text-purple-400">{coupon.price}</p>
                  <p className="text-[10px] md:text-xs text-slate-400 mt-1 font-bold">Buy Now</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Categories */}
        <div className="w-full mb-16 md:mb-24">
          <motion.h3 initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="text-2xl md:text-5xl font-black text-white drop-shadow-lg mb-6 md:mb-8">Top <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Categories</span></motion.h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((cat, index) => (
              <motion.div 
                key={cat.id} 
                initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * 0.1 }}
                whileTap={{ scale: 0.9, rotate: index % 2 === 0 ? 2 : -2 }} 
                onClick={() => navigate(`/category/${cat.id}`)} 
                className="relative group cursor-pointer bg-slate-900/60 border border-white/10 rounded-2xl md:rounded-3xl p-4 md:p-8 hover:bg-slate-800 transition-colors flex flex-col items-center text-center shadow-lg"
              >
                <div className={`w-12 h-12 md:w-20 md:h-20 rounded-xl md:rounded-2xl mb-3 md:mb-4 flex items-center justify-center bg-gradient-to-br ${cat.gradient} shadow-md`}>
                  <cat.icon className="w-6 h-6 md:w-10 md:h-10 text-white" />
                </div>
                <h3 className="text-sm md:text-2xl font-black mb-1 text-white uppercase tracking-wider">{cat.name}</h3>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. OUR SERVICES */}
        <div id="services" className="w-full mb-16 md:mb-24 scroll-mt-28">
          <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-5xl font-black text-center mb-8 md:mb-12 text-white drop-shadow-lg">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Services</span></motion.h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 text-center">
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="bg-slate-800/40 border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-slate-800 transition-colors">
              <div className="w-16 h-16 mx-auto bg-blue-500/10 rounded-full flex items-center justify-center mb-4 text-blue-400"><Ticket size={32} /></div>
              <h4 className="text-xl md:text-2xl font-black mb-2 text-white">Buy Coupons</h4>
              <p className="text-slate-400 text-sm md:text-base font-medium">Get amazing discount coupons from top brands at a fraction of the cost.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="bg-slate-800/40 border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-slate-800 transition-colors">
              <div className="w-16 h-16 mx-auto bg-purple-500/10 rounded-full flex items-center justify-center mb-4 text-purple-400"><CreditCard size={32} /></div>
              <h4 className="text-xl md:text-2xl font-black mb-2 text-white">Sell Coupons</h4>
              <p className="text-slate-400 text-sm md:text-base font-medium">Don't let coupons go to waste. List them and earn cash easily.</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="bg-slate-800/40 border border-white/10 p-6 md:p-8 rounded-3xl hover:bg-slate-800 transition-colors">
              <div className="w-16 h-16 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-4 text-green-400"><ShieldCheck size={32} /></div>
              <h4 className="text-xl md:text-2xl font-black mb-2 text-white">Exchange Coupons</h4>
              <p className="text-slate-400 text-sm md:text-base font-medium">Swap your unused coupon for a different category easily.</p>
            </motion.div>
          </div>
        </div>

        {/* 6. ABOUT US */}
        <div id="about" className="w-full mb-16 md:mb-24 scroll-mt-28 bg-slate-800/40 border border-white/10 p-6 md:p-12 rounded-3xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <h2 className="text-2xl md:text-5xl font-black mb-4 md:mb-6 text-white">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">CouponBazaar</span></h2>
              <p className="text-slate-300 leading-relaxed mb-4 font-medium text-sm md:text-lg">
                Our mission is simple: to empower you to shop smarter and save more. Whether you're hunting for the latest fashion discounts, beauty product offers, or electronics deals, CouponBazaar is the place to find genuine coupons.
              </p>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="bg-slate-900/80 p-6 md:p-8 rounded-2xl border border-white/10 shadow-2xl">
              <h3 className="text-lg md:text-2xl font-bold mb-4 md:mb-6 text-white">Why Choose Us?</h3>
              <ul className="space-y-3 md:space-y-4 text-slate-300 font-medium text-sm md:text-base">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-5 h-5 md:w-6 md:h-6" /> 100% Verified Coupons</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-5 h-5 md:w-6 md:h-6" /> Secure Payment Gateway</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-5 h-5 md:w-6 md:h-6" /> Instant Delivery via QR</li>
              </ul>
            </motion.div>
          </div>
        </div>

        {/* 7. FAQ */}
        <div className="w-full max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-5xl font-black text-center text-white mb-8 md:mb-12 drop-shadow-lg">Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Questions</span></motion.h3>
          <div className="space-y-3 md:space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl md:rounded-2xl overflow-hidden">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center p-4 md:p-6 text-left hover:bg-white/5 transition-colors">
                  <span className="font-bold text-sm md:text-lg text-white">{faq.q}</span>
                  <ChevronDown className={`w-4 h-4 md:w-5 md:h-5 text-cyan-400 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {openFaq === i && (
                  <motion.div initial={{ height: 0 }} animate={{ height: "auto" }} className="px-4 md:px-6 pb-4 md:pb-6 text-slate-400 text-xs md:text-base font-medium border-t border-white/5 pt-3 md:pt-4">
                    {faq.a}
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* 8. Contact Form */}
        <div id="contact" className="w-full max-w-4xl mx-auto mb-16 md:mb-24 scroll-mt-28">
          <motion.h3 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-2xl md:text-5xl font-black text-center mb-6 md:mb-10 text-white drop-shadow-md">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span></motion.h3>
          <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={(e) => { e.preventDefault(); toast.success("Message sent!"); }} className="bg-slate-900/60 border border-white/10 p-5 md:p-8 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <div><label className="block text-xs md:text-sm font-bold text-slate-300 mb-1">Your Name</label><input type="text" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 md:py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>
            <div><label className="block text-xs md:text-sm font-bold text-slate-300 mb-1">Email</label><input type="email" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 md:py-3 text-white focus:border-cyan-500 focus:outline-none" /></div>
            <div className="md:col-span-2"><label className="block text-xs md:text-sm font-bold text-slate-300 mb-1">Message</label><textarea required rows="3" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-2 md:py-3 text-white focus:border-cyan-500 focus:outline-none"></textarea></div>
            <div className="md:col-span-2"><motion.button whileTap={{ scale: 0.95 }} type="submit" className="w-full py-3 md:py-4 bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-black rounded-xl transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-sm md:text-lg"><Send size={16} /> Send Message</motion.button></div>
          </motion.form>
        </div>
      </main>

      {/* 9. Footer */}
      <footer className="w-full border-t border-white/10 bg-[#020202] pt-10 md:pt-16 pb-24 md:pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-4 md:px-6 text-center">
          <h2 className="text-2xl font-black text-white mb-4 flex items-center justify-center gap-2"><Ticket className="text-cyan-400"/> CouponBazaar</h2>
          <p className="text-slate-400 text-sm mb-6 max-w-sm mx-auto">India's #1 marketplace to buy, sell, and exchange unused coupons.</p>
          <p className="text-slate-500 text-xs md:text-sm font-medium">&copy; {new Date().getFullYear()} CouponBazaar. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;