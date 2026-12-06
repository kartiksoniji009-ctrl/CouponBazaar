import React from 'react';
import { motion } from 'framer-motion';
import { Ticket } from 'lucide-react';

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[200] bg-[#030303] flex flex-col items-center justify-center overflow-hidden">
      {/* Background Pulses */}
      <motion.div animate={{ scale: [1, 2, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, repeat: Infinity }} className="absolute w-64 h-64 bg-purple-600/30 rounded-full blur-[80px]" />
      <motion.div animate={{ scale: [1, 1.5, 1], opacity: [0.3, 0, 0.3] }} transition={{ duration: 2, delay: 0.5, repeat: Infinity }} className="absolute w-64 h-64 bg-cyan-600/30 rounded-full blur-[80px]" />

      <div className="relative flex items-center justify-center w-40 h-40">
        {/* Multiple Spinning Rings */}
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="absolute inset-0 border-[3px] border-transparent border-t-purple-500 border-r-cyan-400 rounded-full" />
        <motion.div animate={{ rotate: -360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} className="absolute inset-2 border-[3px] border-transparent border-b-blue-500 border-l-pink-500 rounded-full" />
        <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 4, ease: "linear" }} className="absolute inset-4 border-[3px] border-transparent border-t-green-400 border-l-yellow-400 rounded-full" />
        
        {/* Center Logo */}
        <motion.div animate={{ scale: [1, 1.15, 1], rotate: [0, 10, -10, 0] }} transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }} className="w-16 h-16 bg-gradient-to-br from-purple-600 to-cyan-500 rounded-2xl flex items-center justify-center shadow-[0_0_40px_rgba(147,51,234,0.8)] z-10">
          <Ticket className="w-8 h-8 text-white" />
        </motion.div>
      </div>

      <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }} className="mt-10 text-3xl font-black text-white tracking-[0.2em] uppercase drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]">
        Coupon<span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Bazaar</span>
      </motion.h1>

      <div className="flex gap-2 mt-6">
        {[0, 1, 2, 3, 4].map(i => (
          <motion.div key={i} animate={{ y: [0, -15, 0], opacity: [0.5, 1, 0.5] }} transition={{ repeat: Infinity, duration: 0.8, delay: i * 0.15 }} className="w-2.5 h-2.5 bg-cyan-400 rounded-full shadow-[0_0_10px_cyan]" />
        ))}
      </div>
    </div>
  );
};

export default LoadingScreen;