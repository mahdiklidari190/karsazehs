import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Auth from './components/Auth';
import Dashboard from './pages/Dashboard';
import Psychometric from './pages/Psychometric';
import Landing from './pages/Landing';
import CompanyPanel from './pages/CompanyPanel';
import { StorageService } from './services/storage';
import { User, UserRole } from './types';
import { MOCK_COURSES } from './constants';
import { MentorChat } from './pages/MentorChat';

const App = () => {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const currentUser = StorageService.getCurrentUser();
    if (currentUser) {
      setUser(currentUser);
      if (currentPage === 'home') {
        setCurrentPage(currentUser.role === UserRole.COMPANY ? 'company_dashboard' : 'dashboard');
      }
    }
  }, []);

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    setCurrentPage(loggedInUser.role === UserRole.COMPANY ? 'company_dashboard' : 'dashboard');
  };

  const handleLogout = () => {
    StorageService.logout();
    setUser(null);
    setCurrentPage('home');
  };

  const renderContent = () => {
    if (currentPage === 'home') {
      return <Landing onRegister={() => setCurrentPage('register')} />;
    }

    if (currentPage === 'login' || currentPage === 'register') {
      return <Auth mode={currentPage as 'login' | 'register'} onAuthSuccess={handleLogin} />;
    }

    if (!user) {
      // Protected routes redirect
      return <Auth mode="login" onAuthSuccess={handleLogin} />;
    }

    // Protected Routes
    switch (currentPage) {
      case 'dashboard':
        return (
          <Dashboard
            user={user}
            onStartTest={() => setCurrentPage('psychometric')}
            onGoTraining={() => setCurrentPage('training')}
          />
        );

      case 'psychometric':
        return (
          <Psychometric
            user={user}
            onComplete={() => {
              // Refresh user data from storage
              const updated = StorageService.getCurrentUser();
              if (updated) setUser(updated);
              setCurrentPage('dashboard');
            }}
          />
        );
      case 'mentor_chat':
        return <MentorChat user={user} />;


      case 'company_dashboard':
        return user.role === UserRole.COMPANY ? <CompanyPanel user={user} /> : <div>دسترسی غیرمجاز</div>;

      case 'training':
        return (
          // بخش آموزش
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">دوره‌های آموزشی اختصاصی شما</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {MOCK_COURSES.map(course => (

                <div key={course.id} className="bg-black p-6 rounded-xl shadow-md hover:shadow-lg transition">
                  <div className="top-0 right-0 w-32 h-32 bg-primary opacity-10 blur-3xl rounded-full -mr-10 -mt-10"></div>
                  <span className="text-xs font-bold text-primary bg-blue-50 px-2 py-1 rounded mb-2 inline-block">{course.type}</span>
                  <h3 className="font-bold text-lg mb-2">{course.title}</h3>
                  <p className="text-gray-500 text-sm mb-4">مدت زمان: {course.duration}</p>
                  <button className="w-full border border-primary text-primary rounded py-2 hover:bg-primary hover:text-white transition">شروع دوره</button>
                </div>
              ))}
            </div>
            <div className="mt-8 bg-green-50 p-4 rounded-lg border border-green-200">
              <h4 className="font-bold text-green-800">آزمون نهایی</h4>
              <p className="text-sm text-green-700 mt-1">پس از گذراندن دوره‌ها، آزمون مهارت برگزار می‌شود و در صورت قبولی، پروفایل شما برای کارفرمایان ارسال می‌گردد.</p>
            </div>
          </div>
        );

      default:
        return <div>404 Not Found</div>;
    }
  };

  return (
    <Layout
      user={user}
      onLogout={handleLogout}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;