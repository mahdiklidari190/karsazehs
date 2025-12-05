import React, { useState, useRef } from 'react';
import { User, UserRole, SkillLevel, ResumeData } from '../types';
import { StorageService } from '../services/storage';

interface AuthProps {
  mode: 'login' | 'register';
  onAuthSuccess: (user: User) => void;
}

const Auth: React.FC<AuthProps> = ({ mode, onAuthSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    role: UserRole.CANDIDATE,
    skillLevel: SkillLevel.UNSKILLED,
    bio: ''
  });
  const [resume, setResume] = useState<ResumeData | undefined>(undefined);
  const [error, setError] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB Limit for MVP local storage safety
        setError('حجم فایل باید کمتر از ۲ مگابایت باشد.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        // Remove data URL prefix for Gemini (e.g., "data:application/pdf;base64,")
        const base64Data = base64String.split(',')[1];
        setResume({
          fileName: file.name,
          mimeType: file.type,
          data: base64Data
        });
        setError('');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (mode === 'login') {
      const user = StorageService.login(formData.email);
      if (user) {
        onAuthSuccess(user);
      } else {
        setError('کاربری با این ایمیل یافت نشد.');
      }
    } else {
      // Validate Resume for skilled users
      if (formData.role === UserRole.CANDIDATE && formData.skillLevel === SkillLevel.SKILLED && !resume) {
        setError('لطفاً رزومه خود را بارگذاری کنید.');
        return;
      }

      const newUser: User = {
        id: Date.now().toString(),
        name: formData.name,
        email: formData.email,
        role: formData.role,
        skillLevel: formData.role === UserRole.CANDIDATE ? formData.skillLevel : undefined,
        bio: formData.bio,
        resumeFile: resume
      };
      
      try {
        StorageService.saveUser(newUser);
        StorageService.login(newUser.email);
        onAuthSuccess(newUser);
      } catch (e) {
        setError('خطا در ذخیره سازی. ممکن است حجم رزومه زیاد باشد.');
      }
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg glass-card rounded-3xl p-8 md:p-12 animate-slide-up relative overflow-hidden">
        {/* Decorative Gold Glow */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary opacity-10 blur-3xl rounded-full -mr-10 -mt-10"></div>
        
        <div className="text-center mb-10 relative z-10">
          <h2 className="text-3xl font-bold text-white mb-2">
            {mode === 'login' ? 'ورود به حساب' : 'شروع مسیر حرفه‌ای'}
          </h2>
          <p className="text-textMuted text-sm">
            {mode === 'login' ? 'به پلتفرم خوش آمدید' : 'اطلاعات خود را وارد کنید'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
          {mode === 'register' && (
            <div>
              <input 
                required type="text" placeholder="نام و نام خانوادگی"
                className="w-full bg-surfaceLight border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-primary focus:outline-none transition-colors placeholder-textMuted/50"
                value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          )}

          <div>
            <input 
              required type="email" placeholder="ایمیل"
              className="w-full bg-surfaceLight border border-white/10 text-white rounded-xl px-4 py-3.5 focus:border-primary focus:outline-none transition-colors placeholder-textMuted/50 text-left"
              dir="ltr"
              value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          {mode === 'register' && (
            <div className="space-y-6 animate-fade-in pt-2">
              {/* Role Switch */}
              <div className="flex bg-surfaceLight p-1 rounded-xl">
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: UserRole.CANDIDATE})}
                  className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${formData.role === UserRole.CANDIDATE ? 'bg-white text-black shadow-lg' : 'text-textMuted hover:text-white'}`}
                >
                  کارجو
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({...formData, role: UserRole.COMPANY})}
                  className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${formData.role === UserRole.COMPANY ? 'bg-white text-black shadow-lg' : 'text-textMuted hover:text-white'}`}
                >
                  کارفرما
                </button>
              </div>

              {/* Skill Level for Candidates */}
              {formData.role === UserRole.CANDIDATE && (
                <div className="grid grid-cols-2 gap-4">
                  <div 
                    onClick={() => setFormData({...formData, skillLevel: SkillLevel.UNSKILLED})}
                    className={`cursor-pointer border rounded-xl p-4 text-center transition-all ${formData.skillLevel === SkillLevel.UNSKILLED ? 'border-primary bg-primary/10 text-white' : 'border-white/10 text-textMuted hover:border-white/30'}`}
                  >
                    <div className="text-xl mb-1">🎓</div>
                    <div className="text-xs font-bold">بدون مهارت</div>
                  </div>
                  <div 
                    onClick={() => setFormData({...formData, skillLevel: SkillLevel.SKILLED})}
                    className={`cursor-pointer border rounded-xl p-4 text-center transition-all ${formData.skillLevel === SkillLevel.SKILLED ? 'border-primary bg-primary/10 text-white' : 'border-white/10 text-textMuted hover:border-white/30'}`}
                  >
                    <div className="text-xl mb-1">💼</div>
                    <div className="text-xs font-bold">متخصص</div>
                  </div>
                </div>
              )}

              {/* Resume Upload for Skilled */}
              {formData.role === UserRole.CANDIDATE && formData.skillLevel === SkillLevel.SKILLED && (
                <div className="border border-dashed border-white/20 rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                  <input type="file" ref={fileInputRef} className="hidden" accept=".pdf,image/*" onChange={handleFileChange} />
                  <div className="text-3xl mb-2">📄</div>
                  <div className="text-sm text-white font-medium">{resume ? resume.fileName : 'آپلود رزومه (PDF/تصویر)'}</div>
                  <div className="text-xs text-textMuted mt-1">{resume ? 'برای تغییر کلیک کنید' : 'برای تحلیل هوشمند توسط هوش مصنوعی'}</div>
                </div>
              )}
            </div>
          )}

          {error && <div className="text-red-400 text-sm text-center bg-red-900/10 p-2 rounded-lg border border-red-900/20">{error}</div>}

          <button 
            type="submit" 
            className="w-full bg-primary text-black font-bold py-4 rounded-xl hover:bg-primaryDark transition-all hover:scale-[1.02] shadow-[0_0_15px_rgba(212,175,55,0.3)]"
          >
            {mode === 'login' ? 'ورود' : 'ثبت نام و ادامه'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Auth;