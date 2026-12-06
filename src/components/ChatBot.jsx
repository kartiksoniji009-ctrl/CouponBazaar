import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot, User } from 'lucide-react';

const ChatBot = ({ isOpen, setIsOpen }) => {
  const [messages, setMessages] = useState([
    { id: 1, text: "Hi there! 👋 I am your CouponBazaar AI. How can I help you today?", isBot: true }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    try {
      const userMsg = input;
      setMessages((prev) => [...prev, { id: Date.now(), text: userMsg, isBot: false }]);
      setInput('');
      setIsTyping(true);

      setTimeout(() => {
        let botReply = "I'm still learning! Try asking about 'buy', 'sell', 'login', or 'my coupons'.";
        const query = userMsg.toLowerCase();

        if (query.match(/\b(hi|hello|hey)\b/)) botReply = "Hello! How can I assist you today?";
        else if (query.includes('buy')) botReply = "To buy a coupon, go to a category and click 'Buy Now'.";
        else if (query.includes('cart') || query.includes('my coupon')) botReply = "Click 'Add to My Coupons' on any card. You can find them in the 'My Coupons' menu.";
        else if (query.includes('sell')) botReply = "Got an unused coupon? Click 'Sell' in the top menu to list it.";
        else if (query.includes('login')) botReply = "Click 'Login' at the top right.";
        else if (query.includes('help')) botReply = "You can fill the 'Get In Touch' form on the home page or email us.";

        setMessages((prev) => [...prev, { id: Date.now(), text: botReply, isBot: true }]);
        setIsTyping(false);
      }, 1500);
    } catch (error) {
      console.error("Chatbot Error:", error);
      setIsTyping(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-24 right-4 md:right-6 z-[100] w-[90vw] md:w-[380px] bg-slate-800 rounded-2xl shadow-2xl border border-white/10 overflow-hidden flex flex-col"
            style={{ height: '500px' }}
          >
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 p-4 flex justify-between items-center text-white shadow-md">
              <div className="flex items-center gap-2 font-bold">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center"><Bot size={20} /></div>
                AI Assistant
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors"><X size={20} /></button>
            </div>

            <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-900/50">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex gap-3 ${msg.isBot ? 'justify-start' : 'justify-end'}`}>
                  {msg.isBot && <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center shrink-0"><Bot size={16} className="text-purple-400"/></div>}
                  <div className={`max-w-[75%] p-3 rounded-2xl text-sm ${msg.isBot ? 'bg-slate-700 text-white rounded-tl-sm' : 'bg-blue-600 text-white rounded-tr-sm'}`}>
                    {msg.text}
                  </div>
                  {!msg.isBot && <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center shrink-0"><User size={16} className="text-blue-400"/></div>}
                </div>
              ))}
              {isTyping && (
                <div className="flex gap-3 justify-start">
                  <div className="w-8 h-8 bg-purple-500/20 rounded-full flex items-center justify-center shrink-0"><Bot size={16} className="text-purple-400"/></div>
                  <div className="bg-slate-700 p-4 rounded-2xl rounded-tl-sm flex gap-1">
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></span>
                    <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            <form onSubmit={handleSend} className="p-3 bg-slate-800 border-t border-white/10 flex gap-2">
              <input
                type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Ask me anything..."
                className="flex-1 bg-slate-900 text-white px-4 py-3 rounded-xl focus:outline-none focus:ring-1 focus:ring-purple-500 text-sm"
              />
              <button type="submit" className="bg-purple-600 p-3 rounded-xl text-white hover:bg-purple-500 transition-colors shadow-lg"><Send size={18} /></button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {!isOpen && (
        <motion.button
          onClick={() => setIsOpen(true)} whileHover={{ scale: 1.1, rotate: 5 }} whileTap={{ scale: 0.9 }}
          className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[90] bg-gradient-to-r from-purple-600 to-blue-600 p-4 rounded-full shadow-[0_0_20px_rgba(147,51,234,0.6)] text-white"
        >
          <MessageCircle size={28} />
        </motion.button>
      )}
    </>
  );
};

export default ChatBot;