import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <div className="min-h-screen pt-32 pb-20 px-6 max-w-4xl mx-auto relative z-10">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
        <h1 className="text-5xl font-extrabold mb-4">About Us</h1>
        <div className="w-24 h-1 bg-purple-500 mx-auto rounded-full"></div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <h2 className="text-3xl font-bold mb-4">Happy savings with CouponBazaar!</h2>
          <p className="text-gray-400 leading-relaxed mb-4">
            Our mission is simple: to empower you to shop smarter and save more. Whether you're hunting for the latest fashion discounts, beauty product offers, or electronics deals, CouponBazaar is the place to find genuine coupons that help you stretch your budget further.
          </p>
          <p className="text-gray-400 leading-relaxed">
            We are committed to providing a secure, user-friendly, and reliable marketplace where users can easily explore, buy, and sell coupons with confidence.
          </p>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} className="bg-white/5 border border-white/10 p-8 rounded-3xl">
          <h3 className="text-xl font-bold mb-4">Why Choose Us?</h3>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 text-gray-300"><span className="text-purple-500">✔</span> Verified Coupons</li>
            <li className="flex items-center gap-3 text-gray-300"><span className="text-purple-500">✔</span> Secure Transactions</li>
            <li className="flex items-center gap-3 text-gray-300"><span className="text-purple-500">✔</span> Wide Range of Categories</li>
            <li className="flex items-center gap-3 text-gray-300"><span className="text-purple-500">✔</span> Trusted by Thousands</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
};

export default About;