import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { logout } from '../services/dbService';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    onLogout();
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#121212]/80 backdrop-blur-md border-b border-white/5 transition-all duration-300">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        
        {/* Logo */}
        <div className="text-2xl font-black text-white cursor-pointer tracking-tighter hover:text-[#D4AF37] transition-colors" onClick={() => onNavigate('landing')}>
          کارساز<span className="text-[#D4AF37]">.</span>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex gap-8 items-center">
          {user ? (
            <>
              <span className="text-sm text-gray-400">سلام، {user.name}</span>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors"
              >
                داشبورد
              </button>
              {user.role !== UserRole.COMPANY && (
                <button 
                  onClick={() => onNavigate('mentor')}
                  className="text-sm font-medium text-white hover:text-[#D4AF37] transition-colors flex items-center gap-2"
                >
                  <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                  منتور هوشمند
                </button>
              )}
              <button 
                onClick={handleLogout}
                className="text-sm font-medium text-red-400 hover:text-red-300 transition-colors"
              >
                خروج
              </button>
            </>
          ) : (
            <>
              <button 
                onClick={() => onNavigate('login')}
                className="text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                ورود
              </button>
              <button 
                onClick={() => onNavigate('register')}
                className="bg-[#D4AF37] text-black px-6 py-2 rounded-full text-sm font-bold hover:bg-[#b5952f] transition-all transform hover:scale-105 shadow-[0_0_15px_rgba(212,175,55,0.2)]"
              >
                شروع کنید
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white focus:outline-none">
             <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
             </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#1E1E1E] border-t border-white/10 px-6 py-4 space-y-4">
           {user ? (
            <>
              <div className="text-sm text-gray-400 pb-2 border-b border-white/5">{user.name}</div>
              <button onClick={() => { onNavigate('dashboard'); setIsMobileMenuOpen(false); }} className="block w-full text-right text-white py-2">داشبورد</button>
              {user.role !== UserRole.COMPANY && (
                 <button onClick={() => { onNavigate('mentor'); setIsMobileMenuOpen(false); }} className="block w-full text-right text-[#D4AF37] py-2">منتور هوشمند</button>
              )}
              <button onClick={() => { handleLogout(); setIsMobileMenuOpen(false); }} className="block w-full text-right text-red-400 py-2">خروج</button>
            </>
          ) : (
            <>
              <button onClick={() => { onNavigate('login'); setIsMobileMenuOpen(false); }} className="block w-full text-right text-gray-300 py-2">ورود</button>
              <button onClick={() => { onNavigate('register'); setIsMobileMenuOpen(false); }} className="block w-full text-right text-[#D4AF37] font-bold py-2">ثبت نام</button>
            </>
          )}
        </div>
      )}
    </nav>
  );
};