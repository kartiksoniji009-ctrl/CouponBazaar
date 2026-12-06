import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Grid, Tag, User, ShoppingCart } from 'lucide-react';

const MobileNav = () => {
  const location = useLocation();
  
  const navItems = [
    { name: 'Home', icon: Home, path: '/' },
    { name: 'Categories', icon: Grid, path: '/category/fashion' },
    { name: 'Offers', icon: Tag, path: '/#services' },
    { name: 'Sell', icon: ShoppingCart, path: '/sell' },
    { name: 'Profile', icon: User, path: '/login' },
  ];

  return (
    <div className="md:hidden fixed bottom-0 w-full bg-slate-900/90 backdrop-blur-lg border-t border-white/10 z-[100] pb-safe">
      <div className="flex justify-around items-center h-16">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link key={item.name} to={item.path} className={`flex flex-col items-center justify-center w-full h-full space-y-1 ${isActive ? 'text-purple-400' : 'text-slate-400 hover:text-white'}`}>
              <item.icon size={20} className={isActive ? 'animate-bounce' : ''} />
              <span className="text-[10px] font-medium">{item.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default MobileNav;