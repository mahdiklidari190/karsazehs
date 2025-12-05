import React, { useState } from 'react';
import { UserRole, User } from '../types';
import { loginUser, registerUser } from '../services/dbService';

interface AuthProps {
  mode: 'login' | 'register';
  onSuccess: (user: User) => void;
  onSwitchMode: (mode: 'login' | 'register') => void;
}

export const Auth: React.FC<AuthProps> = ({ mode, onSuccess, onSwitchMode }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [role, setRole] = useState<UserRole>(UserRole.CANDIDATE_NO_SKILL);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    try {
      if (mode === 'login') {
        const user = loginUser(email);
        if (user) {
          onSuccess(user);
        } else {
          setError('کاربری با این ایمیل یافت نشد. لطفا ثبت نام کنید.');
        }
      } else {
        if (!name) { setError('نام الزامی است'); return; }
        const newUser: User = {
          id: '',
          name,
          email,
          role,
        };
        const created = registerUser(newUser);
        onSuccess(created);
      }
    } catch (err: any) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="bg-[#1E1E1E] p-8 md:p-12 border border-white/5 w-full max-w-md shadow-2xl relative overflow-hidden group">
        
        {/* Decorative gold line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#1E1E1E] via-[#D4AF37] to-[#1E1E1E] opacity-50"></div>

        <h2 className="text-3xl font-bold mb-8 text-center text-white tracking-tight">
          {mode === 'login' ? 'ورود به حساب کاربری' : 'عضویت در کارساز'}
        </h2>
        
        {error && <div className="bg-red-900/20 border border-red-500/50 text-red-400 p-3 rounded mb-6 text-sm text-center">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === 'register' && (
            <>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">نام و نام خانوادگی</label>
                <input
                  type="text"
                  required
                  className="w-full bg-[#121212] border border-gray-800 text-white px-4 py-3 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors"
                  value={name}
                  onChange={e => setName(e.target.value)}
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">نوع کاربری</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full bg-[#121212] border border-gray-800 text-white px-4 py-3 focus:border-[#D4AF37] outline-none"
                >
                  <option value={UserRole.CANDIDATE_NO_SKILL}>کارآموز (بدون مهارت/تئوری)</option>
                  <option value={UserRole.CANDIDATE_SKILLED}>کارجو ماهر (آماده به کار)</option>
                  <option value={UserRole.COMPANY}>کارفرما / شرکت</option>
                </select>
              </div>
            </>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">ایمیل</label>
            <input
              type="email"
              required
              className="w-full bg-[#121212] border border-gray-800 text-white px-4 py-3 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-400 mb-2">رمز عبور</label>
            <input
              type="password"
              required
              className="w-full bg-[#121212] border border-gray-800 text-white px-4 py-3 focus:border-[#D4AF37] focus:ring-1 focus:ring-[#D4AF37] outline-none transition-colors"
              value={password}
              onChange={e => setPassword(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#D4AF37] text-[#121212] py-3 font-bold text-lg hover:bg-[#c49f32] transition-colors shadow-lg mt-4"
          >
            {mode === 'login' ? 'ورود به پنل' : 'تکمیل ثبت نام'}
          </button>
        </form>

        <div className="mt-8 text-center text-sm text-gray-500">
          {mode === 'login' ? (
            <>
              حساب کاربری ندارید؟{' '}
              <button onClick={() => onSwitchMode('register')} className="text-[#D4AF37] font-bold hover:underline ml-1">
                ثبت نام کنید
              </button>
            </>
          ) : (
            <>
              قبلا ثبت نام کرده‌اید؟{' '}
              <button onClick={() => onSwitchMode('login')} className="text-[#D4AF37] font-bold hover:underline ml-1">
                وارد شوید
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};