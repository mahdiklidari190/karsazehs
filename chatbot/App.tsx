import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Landing } from './pages/Landing';
import { Auth } from './pages/Auth';
import { CandidateDashboard } from './pages/CandidateDashboard';
import { CompanyDashboard } from './pages/CompanyDashboard';
import { MentorChat } from './pages/MentorChat';
import { User, UserRole } from './types';
import { getCurrentUser, initDB } from './services/dbService';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [user, setUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    initDB();
    const currentUser = getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      setCurrentPage('dashboard');
    }
  }, []);

  const handleAuthSuccess = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentPage('dashboard');
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentPage('landing');
  };

  const renderContent = () => {
    switch (currentPage) {
      case 'landing':
        return <Landing onRegister={() => { setAuthMode('register'); setCurrentPage('register'); }} />;
      
      case 'login':
      case 'register':
        return (
          <Auth 
            mode={currentPage === 'login' ? 'login' : 'register'}
            onSuccess={handleAuthSuccess}
            onSwitchMode={(mode) => setCurrentPage(mode)}
          />
        );

      case 'dashboard':
        if (!user) return <div className="text-center mt-20 text-white">لطفا وارد شوید</div>;
        if (user.role === UserRole.COMPANY) {
          return <CompanyDashboard user={user} />;
        }
        return <CandidateDashboard 
          user={user} 
          onRefreshUser={setUser} 
          onNavigateToMentor={() => setCurrentPage('mentor')} 
        />;

      case 'mentor':
        if (!user || user.role === UserRole.COMPANY) return <div className="text-center mt-20 text-white">دسترسی محدود است.</div>;
        return <MentorChat user={user} />;
        
      default:
        return <Landing onRegister={() => setCurrentPage('register')} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#121212] text-white flex flex-col font-sans selection:bg-[#D4AF37] selection:text-black">
      <Navbar 
        user={user} 
        onLogout={handleLogout} 
        onNavigate={(page) => setCurrentPage(page === 'register' ? 'register' : page)} 
      />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <footer className="border-t border-white/5 bg-[#0a0a0a] text-gray-500 py-8 text-center text-sm">
        <p>© ۱۴۰۳ پلتفرم کارساز - نهایت کیفیت در استخدام</p>
      </footer>
    </div>
  );
};

export default App;