import React, { useEffect, useState } from 'react';
import { User } from '../types';
import { analyzeResume } from '../services/geminiService';
import { StorageService } from '../services/storage';

interface Props {
  user: User;
  onStartTest: () => void;
  onGoTraining: () => void;
}

const Dashboard: React.FC<Props> = ({ user, onStartTest, onGoTraining }) => {
  const [analyzing, setAnalyzing] = useState(false);
  const [currentUser, setCurrentUser] = useState<User>(user);

  useEffect(() => {
    // If user has a resume but no career path, trigger analysis automatically
    if (currentUser.resumeFile && !currentUser.suggestedCareerPath && !analyzing) {
      const runAnalysis = async () => {
        setAnalyzing(true);
        const result = await analyzeResume(currentUser, currentUser.resumeFile!);
        const updatedUser = { ...currentUser, suggestedCareerPath: result };
        StorageService.saveUser(updatedUser);
        setCurrentUser(updatedUser);
        setAnalyzing(false);
      };
      runAnalysis();
    }
  }, []);

  const needsAction = !currentUser.suggestedCareerPath && !analyzing;

  if (analyzing) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-pulse">
        <div className="w-20 h-20 border-2 border-primary border-t-transparent rounded-full animate-spin mb-6"></div>
        <h2 className="text-2xl font-bold text-white mb-2">هوش مصنوعی در حال تحلیل رزومه...</h2>
        <p className="text-textMuted">استخراج مهارت‌ها و شخصیت‌شناسی از فایل ارسالی شما</p>
      </div>
    );
  }

  if (needsAction) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4 animate-fade-in">
        <div className="glass-card p-10 rounded-3xl max-w-2xl w-full border border-white/10">
          <div className="w-20 h-20 bg-surfaceLight border border-white/10 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 text-primary">👋</div>
          <h2 className="text-3xl font-bold text-white mb-4">خوش آمدید، {currentUser.name}</h2>
          <p className="text-textMuted mb-8 text-lg leading-relaxed">
            هنوز نقشه راه شما مشخص نشده است. <br/>
            {currentUser.skillLevel === 'UNSKILLED' ? 'برای کشف استعداد خود در آزمون شرکت کنید.' : 'رزومه شما نیاز به تحلیل دارد.'}
          </p>
          <button
            onClick={onStartTest}
            className="bg-primary text-black px-10 py-4 rounded-full text-lg font-bold hover:bg-white transition-all shadow-lg"
          >
            {currentUser.skillLevel === 'UNSKILLED' ? 'شروع آزمون شخصیت' : 'تلاش مجدد تحلیل رزومه'}
          </button>
        </div>
      </div>
    );
  }

  const { title, description, confidenceScore, recommendedCourses, reasoning, isResumeAnalysis } = currentUser.suggestedCareerPath!;

  return (
    <div className="space-y-8 animate-slide-up pb-20">
      
      {/* Result Hero */}
      <div className="relative bg-gradient-to-r from-surfaceLight to-background border border-white/10 rounded-3xl p-8 md:p-12 overflow-hidden group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 blur-[100px] rounded-full group-hover:opacity-10 transition-opacity duration-700"></div>
        
        <div className="relative z-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div>
             <div className="flex items-center gap-3 mb-2">
               <span className="text-primary text-sm font-bold tracking-widest uppercase">نتیجه تحلیل {isResumeAnalysis ? 'رزومه' : 'شخصیت'}</span>
               <div className="h-px w-10 bg-primary/50"></div>
             </div>
             <h1 className="text-4xl md:text-5xl font-black text-white leading-tight mb-4">{title}</h1>
             <p className="text-textMuted max-w-2xl text-lg leading-relaxed">{description}</p>
          </div>
          
          <div className="glass-card p-6 rounded-2xl text-center min-w-[160px] border border-primary/20">
             <div className="text-xs text-textMuted mb-2">امتیاز تطابق</div>
             <div className="text-5xl font-black text-primary">{confidenceScore}٪</div>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        
        {/* Reasoning */}
        <div className="md:col-span-2 glass-card p-8 rounded-3xl">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-primary"></span>
            تحلیل هوش مصنوعی
          </h3>
          <div className="prose prose-invert max-w-none text-textMuted leading-8 text-justify">
            {reasoning}
          </div>
        </div>

        {/* Action / Skills */}
        <div className="glass-card p-8 rounded-3xl flex flex-col h-full border border-white/5">
           <h3 className="text-xl font-bold text-white mb-6">
             {isResumeAnalysis ? 'مهارت‌های کلیدی شناسایی شده' : 'مسیر پیشنهادی'}
           </h3>
          
          <div className="flex-grow space-y-3">
            {recommendedCourses.map((item, idx) => (
              <div key={idx} className="flex items-center bg-surfaceLight/50 p-4 rounded-xl border border-white/5 hover:border-primary/30 transition-colors">
                <span className="text-primary font-bold text-lg ml-4">0{idx + 1}</span>
                <span className="text-white text-sm font-medium">{item}</span>
              </div>
            ))}
          </div>

          {!isResumeAnalysis && (
            <button 
              onClick={onGoTraining}
              className="w-full mt-8 bg-white text-black py-4 rounded-xl font-bold hover:bg-primary transition-colors"
            >
              مشاهده دوره‌ها
            </button>
          )}
          {isResumeAnalysis && (
            <div className="mt-8 text-center text-xs text-textMuted border-t border-white/10 pt-4">
              رزومه شما در بانک استعدادهای برتر ثبت شد.
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;