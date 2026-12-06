import React from 'react';
import { motion } from 'framer-motion';

const Background = () => {
  // Particles ki sankhya kam kar di hai taaki phone par lag na kare
  const particles = Array.from({ length: 12 });

  return (
    <div className="fixed inset-0 z-0 overflow-hidden bg-[#030303]">
      {/* Deep Glowing Orbs */}
      <motion.div 
        animate={{ x: [0, 50, 0, -50, 0], y: [0, -50, 50, 20, 0], scale: [1, 1.1, 0.9, 1] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-purple-600/15 blur-[120px] rounded-full mix-blend-screen"
      />
      <motion.div 
        animate={{ x: [0, -50, 20, 0], y: [0, 50, -50, 0], scale: [1, 1.2, 0.8, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-[-10%] right-[-10%] w-[60vw] h-[60vw] bg-cyan-600/15 blur-[120px] rounded-full mix-blend-screen"
      />

      {/* Fast Moving Neon Lines */}
      {particles.map((_, i) => {
        const randomX = Math.random() * 100;
        const randomDelay = Math.random() * 5;
        const randomDuration = 4 + Math.random() * 5;
        const colors = ['bg-cyan-400', 'bg-purple-500', 'bg-pink-500'];
        const randomColor = colors[Math.floor(Math.random() * colors.length)];

        return (
          <motion.div
            key={i}
            initial={{ x: `${randomX}vw`, y: "-10vh", opacity: Math.random() * 0.5 + 0.3 }}
            animate={{ y: "110vh", opacity: [0, 1, 1, 0] }}
            transition={{ duration: randomDuration, repeat: Infinity, delay: randomDelay, ease: "linear" }}
            className={`absolute h-1 rounded-full ${randomColor} shadow-[0_0_10px_currentColor] w-8`}
          />
        );
      })}
    </div>
  );
};

export default Background;