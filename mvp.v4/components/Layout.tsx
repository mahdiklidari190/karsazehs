import React from 'react';
import { User, UserRole } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User | null;
  onLogout: () => void;
  currentPage: string;
  setCurrentPage: (page: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout, currentPage, setCurrentPage }) => {
  return (
    <div className="min-h-screen flex flex-col bg-background font-sans text-textMain selection:bg-primary selection:text-black">
      {/* Sticky Glass Header */}
      <header className="fixed w-full top-0 z-50 glass transition-all duration-300 h-20">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          
          {/* Logo */}
          <div 
            className="flex items-center cursor-pointer group" 
            onClick={() => setCurrentPage('home')}
          >
            <div className="w-10 h-10 border border-primary/30 rounded-lg flex items-center justify-center text-primary font-bold text-xl relative overflow-hidden group-hover:border-primary transition-colors">
              <div className="absolute inset-0 bg-primary/10 transform scale-0 group-hover:scale-100 transition-transform duration-500 rounded-lg"></div>
              <span className="relative z-10">K</span>
            </div>
            <span className="mr-3 text-2xl font-bold tracking-tight text-white group-hover:text-primary transition-colors">کارساز</span>
          </div>
          
          {/* Navigation */}
          <nav className="flex items-center gap-6">
            {!user && (
              <>
                <button onClick={() => setCurrentPage('login')} className="text-textMuted hover:text-white font-medium text-sm transition-colors">ورود</button>
                <button 
                  onClick={() => setCurrentPage('register')} 
                  className="bg-white text-black px-6 py-2.5 rounded-full text-sm font-bold hover:bg-primary hover:text-black transition-all duration-300"
                >
                  ثبت نام
                </button>
              </>
            )}

            {user && (
              <div className="flex items-center gap-4">
                <span className="hidden md:inline-block text-xs text-textMuted ml-2 border-l border-white/10 pl-4">{user.name}</span>
                
                {user.role === UserRole.CANDIDATE && (
                  <>
                     <button onClick={() => setCurrentPage('dashboard')} className={`text-sm font-medium transition-colors ${currentPage === 'dashboard' ? 'text-primary' : 'text-textMuted hover:text-white'}`}>داشبورد</button>
                     <button onClick={() => setCurrentPage('training')} className={`text-sm font-medium transition-colors ${currentPage === 'training' ? 'text-primary' : 'text-textMuted hover:text-white'}`}>آموزش</button>
                     <button onClick={() => setCurrentPage('mentor_chat')} className={`text-sm font-medium transition-colors ${currentPage === 'mentor_chat' ? 'text-primary' : 'text-textMuted hover:text-white'}`}>منتور چت</button>
                  </>
                )}
                
                
                {user.role === UserRole.COMPANY && (
                   <button onClick={() => setCurrentPage('company_dashboard')} className={`text-sm font-medium transition-colors ${currentPage === 'company_dashboard' ? 'text-primary' : 'text-textMuted hover:text-white'}`}>پنل کارفرما</button>
                )}

                <button onClick={onLogout} className="text-textMuted hover:text-red-500 transition-colors mr-2">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9" />
                  </svg>
                </button>
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow w-full pt-20">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-surface border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-textMuted text-sm">
            © ۱۴۰۳ پلتفرم هوشمند کارساز. تمامی حقوق محفوظ است.
          </div>
          <div className="flex gap-6 text-textMuted text-sm">
            <a href="#" className="hover:text-primary transition-colors">قوانین</a>
            <a href="#" className="hover:text-primary transition-colors">حریم خصوصی</a>
            <a href="#" className="hover:text-primary transition-colors">تماس</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
