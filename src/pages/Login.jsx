import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, User, ArrowRight } from 'lucide-react';

const Login = () => {
  const navigate = useNavigate();
  const { login, signup } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setTimeout(() => {
      let success = false;
      if (isLogin) success = login(email, password);
      else {
        if(password.length < 6) { setIsLoading(false); return alert("Password must be 6+ chars!"); }
        success = signup(name, email, password);
      }
      setIsLoading(false);
      if (success) navigate('/'); 
    }, 800);
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 relative pt-24 pb-10">
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md bg-slate-900/80 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500 to-cyan-500"></div>
        <h2 className="text-3xl font-black text-center mb-2 text-white">{isLogin ? 'Welcome Back 👋' : 'Create Account 🚀'}</h2>
        <p className="text-slate-400 text-center mb-8 font-medium">{isLogin ? 'Login to access your coupons' : 'Join India\'s #1 coupon marketplace'}</p>
        
        <form className="space-y-4" onSubmit={handleSubmit}>
          {!isLogin && (
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-1">Full Name</label>
              <div className="relative"><User className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" /><input type="text" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Enter your name" className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" /></div>
            </div>
          )}
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-1">Email</label>
            <div className="relative"><Mail className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" /><input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter email" className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" /></div>
          </div>
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-1">Password</label>
            <div className="relative"><Lock className="absolute left-3 top-3.5 text-slate-500 w-5 h-5" /><input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter password" className="w-full bg-slate-800 border border-white/10 rounded-xl pl-10 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors" /></div>
          </div>
          <button disabled={isLoading} type="submit" className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-black py-4 rounded-xl transition-all shadow-[0_0_20px_rgba(147,51,234,0.4)] disabled:opacity-50 flex justify-center items-center gap-2 mt-4 uppercase tracking-wider">
            {isLoading ? "Processing..." : isLogin ? "Login" : "Sign Up"} <ArrowRight size={18}/>
          </button>
        </form>
        <div className="mt-8 text-center text-sm text-slate-400 font-medium">
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <span onClick={() => { setIsLogin(!isLogin); setName(''); setEmail(''); setPassword(''); }} className="text-cyan-400 font-bold hover:text-cyan-300 cursor-pointer transition-colors">{isLogin ? "Sign Up" : "Login"}</span>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;