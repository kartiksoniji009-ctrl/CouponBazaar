import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Home, Grid, Tag, User, ShoppingCart } from 'lucide-react';

const MobileNav = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Offers par click karne se Home page ke services section par jayega
  const handleOffersClick = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Categories', icon: Grid, path: '/category/fashion' },
    { name: 'Offers', icon: Tag, action: handleOffersClick }, // Action based
    { name: 'Sell', icon: ShoppingCart, path: '/sell' },
    { name: 'Profile', icon: User, path: '/login' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 w-full bg-slate-900/95 backdrop-blur-lg border-t border-white/10 z-[100] pb-safe shadow-[0_-5px_20px_rgba(0,0,0,0.5)]">
      <div className="flex justify-around items-center h-16 px-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;

          if (item.action) {
            return (
              <button key={item.name} onClick={item.action} className="flex flex-col items-center justify-center w-full h-full space-y-1 text-slate-400 hover:text-white transition-colors">
                <item.icon size={22} />
                <span className="text-[10px] font-bold">{item.name}</span>
              </button>
            );
          }

          return (
            <Link key={item.name} to={item.path} className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-colors ${isActive ? 'text-cyan-400' : 'text-slate-400 hover:text-white'}`}>
              <div className={`p-1.5 rounded-xl ${isActive ? 'bg-cyan-500/10' : ''}`}>
                <item.icon size={22} className={isActive ? 'animate-bounce' : ''} />
              </div>
              <span className="text-[10px] font-bold">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;