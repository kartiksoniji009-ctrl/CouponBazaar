import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ShoppingBag, Sparkles, Footprints, Laptop, ShieldCheck, CreditCard, Ticket, Send, ChevronRight, Star, Quote, Globe, Share2, MessageCircle, Link as LinkIcon, Zap, Users, Award, TrendingUp, ChevronDown, CheckCircle2, Play, Smartphone } from 'lucide-react';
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
    fetch('/api/coupons')
      .then(res => res.json())
      .then(data => setFeaturedCoupons(data.slice(0, 3)))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide((prev) => (prev + 1) % slides.length), 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const categories = [
    { id: 'fashion', name: 'Fashion', icon: ShoppingBag, gradient: "from-pink-500 to-rose-500", desc: "Clothing & Apparel" },
    { id: 'beauty', name: 'Beauty', icon: Sparkles, gradient: "from-purple-500 to-indigo-500", desc: "Makeup & Skincare" },
    { id: 'footwear', name: 'Footwear', icon: Footprints, gradient: "from-orange-500 to-amber-500", desc: "Shoes & Sneakers" },
    { id: 'electronics', name: 'Electronics', icon: Laptop, gradient: "from-cyan-500 to-blue-500", desc: "Gadgets & Devices" },
  ];

  const trendingBrands = ["Amazon", "Myntra", "Flipkart", "Ajio", "Nike", "Nykaa", "Croma", "Zomato", "Swiggy", "Tata CLiQ"];

  const faqs = [
    { q: "How do I use a coupon?", a: "Purchase a coupon from our website, copy the unique code provided, and paste it during checkout on the brand's official website." },
    { q: "Are these coupons genuine?", a: "Yes! Every coupon is verified by our team and comes with a 100% money-back guarantee if it doesn't work." },
    { q: "Can I sell my unused coupons?", a: "Absolutely. Just go to the 'Sell Coupon' page, fill in the details, and we will list it for other buyers." },
    { q: "What if a coupon is expired?", a: "If you purchase a coupon and it's expired, you get an instant refund in your wallet." }
  ];

  const floatAnimation = {
    y: [0, -10, 0],
    transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
  };

  return (
    <div className="min-h-screen text-white font-sans overflow-x-hidden relative pt-28 md:pt-36 pb-20 md:pb-0">
      <main className="max-w-7xl mx-auto flex flex-col items-center px-4 md:px-6">
        
        {/* 1. Carousel Banner */}
        <div className={`w-full h-72 md:h-[420px] rounded-3xl overflow-hidden relative mb-16 shadow-[0_0_50px_rgba(147,51,234,0.2)] border-2 ${slides[currentSlide].border} group backdrop-blur-md bg-black/40`}>
          <AnimatePresence mode="wait">
            <motion.div key={currentSlide} initial={{ opacity: 0, scale: 1.05, filter: "blur(10px)" }} animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }} exit={{ opacity: 0, filter: "blur(10px)" }} transition={{ duration: 0.6 }} className={`absolute inset-0 flex flex-col items-center justify-center text-center p-6`}>
              <div className={`absolute top-0 left-0 w-full h-full bg-gradient-to-br ${slides[currentSlide].glow} opacity-60`}></div>
              <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.2 }} className="flex items-center gap-2 mb-4 bg-white/10 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md">
                <Zap className="text-yellow-400 w-4 h-4 animate-pulse" />
                <span className="text-xs font-bold tracking-widest uppercase text-white">Limited Time Offer</span>
              </motion.div>
              <motion.h1 initial={{ y: 30, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ type: "spring", stiffness: 100 }} className={`text-4xl md:text-7xl font-black mb-2 md:mb-4 tracking-tighter relative z-10 ${slides[currentSlide].text} drop-shadow-[0_0_20px_currentColor]`}>
                {slides[currentSlide].title}
              </motion.h1>
              <motion.p initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.3 }} className="text-lg md:text-2xl font-bold mb-8 text-slate-200 relative z-10 tracking-wide">
                {slides[currentSlide].subtitle}
              </motion.p>
              <motion.button whileHover={{ scale: 1.1, boxShadow: "0px 0px 30px rgba(255,255,255,0.6)" }} whileTap={{ scale: 0.95 }} initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4, type: "spring" }} onClick={() => navigate(slides[currentSlide].link)} className="px-8 py-3 bg-white text-black font-black text-lg rounded-full transition-all flex items-center gap-2 relative z-10 uppercase tracking-wider">
                {slides[currentSlide].btnText} <ChevronRight size={20} strokeWidth={4} />
              </motion.button>
            </motion.div>
          </AnimatePresence>
          <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3 z-20">
            {slides.map((_, i) => (
              <button key={i} onClick={() => setCurrentSlide(i)} className={`h-2 rounded-full transition-all duration-300 ${currentSlide === i ? 'bg-white w-8 shadow-[0_0_15px_white]' : 'bg-white/30 w-2'}`} />
            ))}
          </div>
        </div>

        {/* 2. Trending Brands Marquee */}
        <div className="w-full overflow-hidden bg-white/5 border border-white/10 rounded-full py-4 mb-20 relative flex items-center backdrop-blur-xl shadow-[0_0_20px_rgba(0,0,0,0.5)]">
          <div className="absolute left-0 w-16 h-full bg-gradient-to-r from-[#030303] to-transparent z-10"></div>
          <motion.div animate={{ x: [0, -1500] }} transition={{ repeat: Infinity, duration: 30, ease: "linear" }} className="flex whitespace-nowrap gap-12 font-black text-slate-400 text-lg md:text-xl uppercase tracking-[0.2em]">
            {trendingBrands.concat(trendingBrands).map((brand, i) => (
              <span key={i} className="hover:text-cyan-400 hover:scale-110 transition-all cursor-pointer flex items-center gap-2"><Star size={16} className="text-cyan-400"/> {brand}</span>
            ))}
          </motion.div>
          <div className="absolute right-0 w-16 h-full bg-gradient-to-l from-[#030303] to-transparent z-10"></div>
        </div>

        {/* 3. Categories */}
        <div className="w-full mb-24">
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-3xl md:text-5xl font-black text-white drop-shadow-lg">Top <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Categories</span></h3>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8">
            {categories.map((cat, index) => (
              <motion.div key={cat.id} animate={floatAnimation} transition={{ ...floatAnimation.transition, delay: index * 0.2 }} whileHover={{ scale: 1.08, rotate: index % 2 === 0 ? 2 : -2, boxShadow: "0px 0px 30px rgba(34,211,238,0.3)" }} onClick={() => navigate(`/category/${cat.id}`)} className="relative group cursor-pointer bg-slate-900/60 border border-white/10 rounded-3xl p-6 md:p-8 backdrop-blur-xl overflow-hidden flex flex-col items-center text-center transition-all shadow-2xl">
                <div className={`absolute inset-0 opacity-0 group-hover:opacity-30 transition-opacity duration-500 bg-gradient-to-br ${cat.gradient}`}></div>
                <div className={`w-16 h-16 md:w-20 md:h-20 rounded-2xl mb-4 flex items-center justify-center bg-gradient-to-br ${cat.gradient} shadow-[0_0_20px_rgba(0,0,0,0.5)] relative z-10 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300`}>
                  <cat.icon className="w-8 h-8 md:w-10 md:h-10 text-white drop-shadow-md" />
                </div>
                <h3 className="text-xl md:text-2xl font-black mb-1 relative z-10 text-white uppercase tracking-wider">{cat.name}</h3>
                <div className="mt-auto px-4 py-2 w-full rounded-xl bg-white/5 border border-white/10 text-xs md:text-sm font-bold group-hover:bg-white group-hover:text-black transition-colors relative z-10 text-white uppercase tracking-widest">Explore</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. FEATURED COUPONS (Dynamic) */}
        <div className="w-full mb-24">
          <div className="flex justify-between items-end mb-8">
            <h3 className="text-3xl md:text-5xl font-black text-white drop-shadow-lg">Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Coupons</span> 🔥</h3>
            <button onClick={() => navigate('/category/fashion')} className="text-cyan-400 font-bold hover:text-cyan-300 transition-colors flex items-center gap-1 text-sm md:text-base">View All <ChevronRight size={16}/></button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredCoupons.map((coupon, i) => (
              <motion.div key={coupon.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="bg-slate-800/80 border border-white/10 rounded-2xl p-5 flex items-center justify-between group hover:border-cyan-500/50 transition-colors cursor-pointer" onClick={() => navigate(`/category/${coupon.category}`)}>
                <div>
                  <h4 className="text-xl font-black text-white mb-1">{coupon.brand}</h4>
                  <p className="text-slate-400 text-sm mb-2 font-medium">Value: <span className="line-through">{coupon.value}</span></p>
                  <span className="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded font-bold border border-green-500/20">{coupon.category.toUpperCase()}</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-purple-400 group-hover:scale-110 transition-transform">{coupon.price}</p>
                  <p className="text-xs text-slate-400 mt-1 font-bold">Buy Now</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 5. OUR SERVICES (WAPAS ADD KIYA GAYA) */}
        <div id="services" className="w-full mb-24 scroll-mt-28">
          <h3 className="text-3xl md:text-5xl font-black text-center mb-12 text-white drop-shadow-lg">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Services</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-10 text-center">
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800/40 border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-[0_0_20px_rgba(59,130,246,0.2)]">
              <div className="w-20 h-20 mx-auto bg-blue-500/10 rounded-full flex items-center justify-center mb-6 text-blue-400"><Ticket size={40} /></div>
              <h4 className="text-2xl font-black mb-3 text-white">Buy Coupons</h4>
              <p className="text-slate-400 font-medium">Get amazing discount coupons from top brands at a fraction of the cost.</p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800/40 border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-[0_0_20px_rgba(147,51,234,0.2)]">
              <div className="w-20 h-20 mx-auto bg-purple-500/10 rounded-full flex items-center justify-center mb-6 text-purple-400"><CreditCard size={40} /></div>
              <h4 className="text-2xl font-black mb-3 text-white">Sell Coupons</h4>
              <p className="text-slate-400 font-medium">Don't let coupons go to waste. List them and earn cash easily.</p>
            </motion.div>
            <motion.div whileHover={{ y: -10 }} className="bg-slate-800/40 border border-white/10 p-8 rounded-3xl backdrop-blur-xl shadow-[0_0_20px_rgba(34,197,94,0.2)]">
              <div className="w-20 h-20 mx-auto bg-green-500/10 rounded-full flex items-center justify-center mb-6 text-green-400"><ShieldCheck size={40} /></div>
              <h4 className="text-2xl font-black mb-3 text-white">Exchange Coupons</h4>
              <p className="text-slate-400 font-medium">Swap your unused coupon for a different category easily.</p>
            </motion.div>
          </div>
        </div>

        {/* 6. Trust Stats */}
        <div className="w-full grid grid-cols-2 md:grid-cols-4 gap-4 mb-24">
          {[
            { icon: Users, val: "50K+", label: "Happy Users" },
            { icon: Ticket, val: "10K+", label: "Coupons Sold" },
            { icon: TrendingUp, val: "₹2Cr+", label: "Money Saved" },
            { icon: Award, val: "100%", label: "Verified Codes" },
          ].map((stat, i) => (
            <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl text-center backdrop-blur-md hover:bg-white/10 transition-colors">
              <stat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-400" />
              <h4 className="text-2xl md:text-3xl font-black text-white">{stat.val}</h4>
              <p className="text-xs md:text-sm text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 7. How It Works */}
        <div className="w-full mb-24 text-center">
          <h3 className="text-3xl md:text-5xl font-black text-white mb-12 drop-shadow-lg">How It <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400">Works</span></h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-1 bg-gradient-to-r from-purple-500/50 via-cyan-500/50 to-purple-500/50 -z-10"></div>
            {[
              { step: "1", title: "Choose a Coupon", desc: "Browse categories and pick the best deal.", icon: ShoppingBag },
              { step: "2", title: "Pay Securely", desc: "Make payment via our encrypted gateway.", icon: ShieldCheck },
              { step: "3", title: "Use & Save", desc: "Get the code instantly and save money!", icon: CheckCircle2 },
            ].map((item, i) => (
              <motion.div key={i} whileHover={{ y: -10 }} className="bg-slate-900/60 border border-white/10 p-8 rounded-3xl backdrop-blur-xl relative group">
                <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-600 to-cyan-600 rounded-full flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(147,51,234,0.5)] border-4 border-[#030303] relative z-10 group-hover:scale-110 transition-transform">
                  <item.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-white text-black rounded-full flex items-center justify-center font-black">{item.step}</div>
                </div>
                <h4 className="text-2xl font-black mb-3 text-white">{item.title}</h4>
                <p className="text-slate-400 font-medium">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 8. ABOUT US (WAPAS ADD KIYA GAYA) */}
        <div id="about" className="w-full mb-24 scroll-mt-28 bg-slate-800/40 border border-white/10 p-8 md:p-12 rounded-3xl backdrop-blur-xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-5xl font-black mb-6 text-white">About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">CouponBazaar</span></h2>
              <p className="text-slate-300 leading-relaxed mb-4 font-medium text-lg">
                Our mission is simple: to empower you to shop smarter and save more. Whether you're hunting for the latest fashion discounts, beauty product offers, or electronics deals, CouponBazaar is the place to find genuine coupons.
              </p>
              <p className="text-slate-400 leading-relaxed font-medium">
                We are committed to providing a secure, user-friendly, and reliable marketplace where users can easily explore, buy, and sell coupons with confidence.
              </p>
            </div>
            <div className="bg-slate-900/80 p-8 rounded-2xl border border-white/10 shadow-2xl">
              <h3 className="text-2xl font-bold mb-6 text-white">Why Choose Us?</h3>
              <ul className="space-y-4 text-slate-300 font-medium">
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-6 h-6" /> 100% Verified Coupons</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-6 h-6" /> Secure Payment Gateway</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-6 h-6" /> Instant Delivery via QR</li>
                <li className="flex items-center gap-3"><CheckCircle2 className="text-cyan-400 w-6 h-6" /> 24/7 AI Customer Support</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 9. FAQ */}
        <div className="w-full max-w-3xl mx-auto mb-24">
          <h3 className="text-3xl md:text-5xl font-black text-center text-white mb-12 drop-shadow-lg">Frequently Asked <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Questions</span></h3>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden backdrop-blur-md">
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)} className="w-full flex justify-between items-center p-6 text-left hover:bg-white/5 transition-colors">
                  <span className="font-bold text-lg text-white">{faq.q}</span>
                  <ChevronDown className={`w-5 h-5 text-cyan-400 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="px-6 pb-6 text-slate-400 font-medium border-t border-white/5 pt-4">
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

        {/* 10. Contact Form */}
        <div id="contact" className="w-full max-w-4xl mx-auto mb-24 scroll-mt-28">
          <motion.h3 initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} className="text-3xl md:text-5xl font-black text-center mb-10 text-white drop-shadow-md">Get In <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Touch</span></motion.h3>
          <motion.form initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} onSubmit={(e) => { e.preventDefault(); toast.success("Message sent successfully!"); }} className="bg-slate-900/60 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl grid grid-cols-1 md:grid-cols-2 gap-6">
            <div><label className="block text-sm font-bold text-slate-300 mb-2">Your Name</label><input type="text" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:outline-none transition-all" /></div>
            <div><label className="block text-sm font-bold text-slate-300 mb-2">Email</label><input type="email" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:outline-none transition-all" /></div>
            <div className="md:col-span-2"><label className="block text-sm font-bold text-slate-300 mb-2">Message</label><textarea required rows="4" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 focus:outline-none transition-all"></textarea></div>
            <div className="md:col-span-2">
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" className="w-full py-4 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-black rounded-xl transition-all shadow-[0_0_30px_rgba(147,51,234,0.5)] flex items-center justify-center gap-2 uppercase tracking-widest text-lg">
                <Send size={20}/> Send Message
              </motion.button>
            </div>
          </motion.form>
        </div>
      </main>

      {/* 11. Footer */}
      <footer className="w-full border-t border-white/10 bg-[#020202] pt-16 pb-24 md:pb-8 relative z-10">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-black text-white mb-4 flex items-center gap-2"><Ticket className="text-cyan-400"/> CouponBazaar</h2>
            <p className="text-slate-400 text-sm mb-6 font-medium leading-relaxed">India's #1 marketplace to buy, sell, and exchange unused coupons. Save money on every purchase with verified codes.</p>
            <h4 className="text-white font-bold mb-3 text-sm uppercase tracking-wider">Subscribe to Newsletter</h4>
            <div className="flex bg-white/5 border border-white/10 rounded-full p-1">
              <input type="email" placeholder="Enter email" className="bg-transparent w-full px-4 text-sm text-white focus:outline-none" />
              <button onClick={() => toast.success("Subscribed!")} className="bg-cyan-500 hover:bg-cyan-400 text-black px-4 py-2 rounded-full font-bold transition-colors"><Send size={16}/></button>
            </div>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-3 text-sm text-slate-400 font-medium">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> About Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Careers</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Contact Us</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> FAQ's</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-wider text-sm">Top Categories</h4>
            <ul className="space-y-3 text-sm text-slate-400 font-medium">
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Fashion Coupons</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Beauty Coupons</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Electronics Coupons</li>
              <li className="hover:text-cyan-400 cursor-pointer transition-colors w-fit flex items-center gap-2"><ChevronRight size={14}/> Footwear Coupons</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-black mb-6 uppercase tracking-wider text-sm">Get The App</h4>
            <div className="flex flex-col gap-3 mb-6">
              <button className="flex items-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 p-2 rounded-xl transition-colors w-fit pr-6">
                <Play className="w-6 h-6 text-white" /> 
                <div className="text-left"><p className="text-[10px] text-slate-400 uppercase">Get it on</p><p className="text-sm font-bold text-white">Google Play</p></div>
              </button>
              <button className="flex items-center gap-3 bg-white/5 border border-white/10 hover:bg-white/10 p-2 rounded-xl transition-colors w-fit pr-6">
                <Smartphone className="w-6 h-6 text-white" /> 
                <div className="text-left"><p className="text-[10px] text-slate-400 uppercase">Download on</p><p className="text-sm font-bold text-white">App Store</p></div>
              </button>
            </div>
            <div className="flex gap-3">
              {[Globe, Share2, MessageCircle, LinkIcon].map((Icon, i) => (
                <motion.div whileHover={{ y: -3 }} key={i} className="w-10 h-10 bg-white/5 border border-white/10 rounded-full flex items-center justify-center cursor-pointer hover:bg-cyan-500 transition-colors text-slate-400 hover:text-white">
                  <Icon size={18}/>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm font-medium">&copy; {new Date().getFullYear()} CouponBazaar. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-500 font-bold uppercase mr-2">100% Secure Payments</span>
            <div className="bg-white/10 px-3 py-1 rounded text-xs font-bold text-slate-300">VISA</div>
            <div className="bg-white/10 px-3 py-1 rounded text-xs font-bold text-slate-300">UPI</div>
            <div className="bg-white/10 px-3 py-1 rounded text-xs font-bold text-slate-300">Paytm</div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;