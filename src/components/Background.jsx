import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  // 30 Neon Particles
  const particles = Array.from({ length: 30 });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#030303]">
      
      {/* 1. Deep Glowing Orbs (Moving slowly) */}
      <motion.div 
        animate={{ x: [0, 100, 0, -100, 0], y: [0, -100, 100, 50, 0], scale: [1, 1.2, 0.9, 1.1, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 blur-[150px] rounded-full mix-blend-screen"
      />
      <motion.div 
        animate={{ x: [0, -100, 50, 0], y: [0, 100, -100, 0], scale: [1, 1.3, 0.8, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-600/20 blur-[150px] rounded-full mix-blend-screen"
      />

      {/* 2. Fast Moving Neon Lines (Particles) */}
      {particles.map((_, i) => {
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 5;
        const randomDuration = 2 + Math.random() * 4;
        const colors = ['bg-cyan-400', 'bg-purple-500', 'bg-pink-500', 'bg-blue-500', 'bg-green-400'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const randomWidth = Math.random() * 40 + 20;

        return (
          <motion.div
            key={i}
            initial={{ x: `${randomX}vw`, y: "-10vh", opacity: Math.random() * 0.5 + 0.3 }}
            animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
            transition={{ duration: randomDuration, repeat: Infinity, delay: randomDelay, ease: "linear" }}
            className={`absolute h-1 rounded-full ${randomColor} shadow-[0_0_10px_currentColor]`}
            style={{ width: `${randomWidth}px` }}
          />
        );
      })}

      {/* 3. Moving Tech Grid */}
      <motion.div 
        animate={{ backgroundPosition: ['0px 0px', '0px 1000px'] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: 'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
          backgroundSize: '50px 50px'
        }}
      ></motion.div>
    </div>
  );
};

export default Background;