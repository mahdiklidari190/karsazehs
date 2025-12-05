import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { QUESTIONS } from '../constants';
import { analyzePersonality, parseResume } from '../services/geminiService';
import { updateUser } from '../services/dbService';

interface Props {
  user: User;
  onRefreshUser: (u: User) => void;
  onNavigateToMentor: () => void;
}

export const CandidateDashboard: React.FC<Props> = ({ user, onRefreshUser, onNavigateToMentor }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [resumeTextInput, setResumeTextInput] = useState('');

  const handleAnswer = (qId: number, val: number) => {
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  const submitTest = async () => {
    if (Object.keys(answers).length < QUESTIONS.length) {
      alert("لطفا به تمام سوالات پاسخ دهید.");
      return;
    }
    setIsAnalyzing(true);
    
    const traitScores = { openness: 0, conscientiousness: 0, extraversion: 0, agreeableness: 0, neuroticism: 0 };
    QUESTIONS.forEach(q => {
      // @ts-ignore
      traitScores[q.trait] = (traitScores[q.trait] || 0) + (answers[q.id] || 3);
    });

    const result = await analyzePersonality(traitScores, user.role);
    
    const updatedUser = {
      ...user,
      personalityProfile: { ...traitScores, analysis: result.analysis },
      assignedPath: result.suggestedPath,
      skills: [...(user.skills || []), ...result.skills]
    };

    updateUser(updatedUser);
    onRefreshUser(updatedUser);
    setIsAnalyzing(false);
  };

  const handleResumeSubmit = async () => {
    if (!resumeTextInput) return;
    setIsAnalyzing(true);
    const extractedSkills = await parseResume(resumeTextInput);
    
    const updatedUser = {
      ...user,
      resumeText: resumeTextInput,
      skills: Array.from(new Set([...(user.skills || []), ...extractedSkills]))
    };
    
    updateUser(updatedUser);
    onRefreshUser(updatedUser);
    setIsAnalyzing(false);
  };

  const startTraining = () => {
    const confirmed = window.confirm("آیا آماده شروع دوره آموزشی هستید؟ (شبیه‌سازی)");
    if(confirmed) {
        const updatedUser = { ...user, trainingComplete: true };
        updateUser(updatedUser);
        onRefreshUser(updatedUser);
    }
  };

  if (!user.personalityProfile) {
    return (
      <div className="max-w-3xl mx-auto bg-[#1E1E1E] border border-white/5 p-8 mt-12 shadow-2xl">
        <h2 className="text-3xl font-bold mb-6 text-white border-b border-white/10 pb-4">تست شخصیت‌شناسی و استعدادیابی</h2>
        <p className="text-gray-400 mb-8 leading-relaxed">برای اینکه هوش مصنوعی بتواند دقیق‌ترین مسیر شغلی را برای شما طراحی کند، لطفا با صداقت کامل به سوالات زیر پاسخ دهید.</p>
        
        <div className="space-y-8">
          {QUESTIONS.map(q => (
            <div key={q.id} className="bg-[#121212] p-6 border border-white/5 hover:border-[#D4AF37]/30 transition-colors">
              <p className="mb-4 font-medium text-lg text-gray-200">{q.text}</p>
              <div className="flex justify-between gap-2 max-w-sm mx-auto">
                {[1, 2, 3, 4, 5].map(val => (
                  <button
                    key={val}
                    onClick={() => handleAnswer(q.id, val)}
                    className={`w-10 h-10 rounded-full font-bold transition-all ${
                      answers[q.id] === val 
                        ? 'bg-[#D4AF37] text-black transform scale-110 shadow-[0_0_15px_rgba(212,175,55,0.4)]' 
                        : 'bg-[#252525] text-gray-500 hover:bg-[#333]'
                    }`}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <button
          onClick={submitTest}
          disabled={isAnalyzing}
          className="mt-10 w-full bg-[#D4AF37] text-black py-4 font-bold text-lg hover:bg-[#E5C158] disabled:bg-gray-700 disabled:text-gray-500 transition-colors"
        >
          {isAnalyzing ? 'در حال تحلیل شخصیت...' : 'ثبت و دریافت تحلیل هوش مصنوعی'}
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="grid md:grid-cols-3 gap-8">
        {/* Sidebar: Profile */}
        <div className="col-span-1 bg-[#1E1E1E] border border-white/5 p-6 h-fit sticky top-24 space-y-8">
            <div>
                <h3 className="font-bold text-2xl text-white mb-2">{user.name}</h3>
                <span className="inline-block bg-[#D4AF37]/10 text-[#D4AF37] border border-[#D4AF37]/20 text-xs px-3 py-1 mb-6">
                    {user.role === UserRole.CANDIDATE_NO_SKILL ? 'کارآموز' : 'کارجو ماهر'}
                </span>
                
                <div className="mb-8">
                    <h4 className="font-bold text-sm text-gray-500 uppercase mb-3 tracking-wider">تحلیل شخصیت</h4>
                    <p className="text-sm text-gray-300 leading-relaxed bg-[#121212] p-4 border border-white/5">
                        {user.personalityProfile.analysis}
                    </p>
                </div>

                {user.assignedPath && (
                    <div className="mb-8">
                        <h4 className="font-bold text-sm text-gray-500 uppercase mb-3 tracking-wider">مسیر پیشنهادی</h4>
                        <div className="text-xl font-bold text-[#D4AF37]">{user.assignedPath}</div>
                    </div>
                )}

                <div>
                    <h4 className="font-bold text-sm text-gray-500 uppercase mb-3 tracking-wider">مهارت‌ها</h4>
                    <div className="flex flex-wrap gap-2">
                        {user.skills?.map((s, i) => (
                            <span key={i} className="bg-[#252525] text-gray-300 text-xs px-2 py-1 border border-white/5">
                                {s}
                            </span>
                        ))}
                    </div>
                </div>
            </div>

            {/* AI Mentor CTA in Sidebar */}
            <div className="bg-gradient-to-br from-[#1E1E1E] to-[#2a2a2a] border border-[#D4AF37]/30 p-6 shadow-xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-16 h-16 bg-[#D4AF37] opacity-10 rounded-full blur-xl transform translate-x-1/2 -translate-y-1/2"></div>
                 <h4 className="text-lg font-bold text-white mb-2 relative z-10">نیاز به راهنمایی دارید؟</h4>
                 <p className="text-sm text-gray-400 mb-4 relative z-10">منتور هوشمند آماده پاسخگویی به سوالات شماست.</p>
                 <button 
                    onClick={onNavigateToMentor}
                    className="w-full bg-[#121212] border border-[#D4AF37] text-[#D4AF37] py-2 font-bold text-sm hover:bg-[#D4AF37] hover:text-black transition-all relative z-10"
                 >
                    گفتگو با منتور
                 </button>
            </div>
        </div>

        {/* Main Content Area */}
        <div className="col-span-1 md:col-span-2 space-y-8">
            
            {user.role === UserRole.CANDIDATE_SKILLED && !user.resumeText && (
                 <div className="bg-[#1E1E1E] p-8 border border-white/5 border-r-4 border-r-[#D4AF37]">
                    <h2 className="text-2xl font-bold text-white mb-4">آپلود رزومه</h2>
                    <p className="text-gray-400 mb-6">متن رزومه خود را در اینجا کپی کنید. هوش مصنوعی ما مهارت‌های کلیدی شما را استخراج می‌کند.</p>
                    <textarea 
                        className="w-full h-48 bg-[#121212] border border-gray-800 p-4 text-white mb-6 focus:border-[#D4AF37] outline-none"
                        placeholder="تجربیات، تحصیلات و مهارت‌های خود را اینجا بنویسید..."
                        value={resumeTextInput}
                        onChange={(e) => setResumeTextInput(e.target.value)}
                    />
                    <button 
                        onClick={handleResumeSubmit}
                        disabled={isAnalyzing}
                        className="bg-[#D4AF37] text-black px-8 py-3 font-bold hover:bg-[#E5C158] transition-colors"
                    >
                        {isAnalyzing ? 'در حال پردازش...' : 'بررسی رزومه'}
                    </button>
                 </div>
            )}

            {user.role === UserRole.CANDIDATE_NO_SKILL && !user.trainingComplete && (
                <div className="bg-[#1E1E1E] p-8 border border-white/5 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-1 h-full bg-purple-500"></div>
                    <h2 className="text-2xl font-bold text-white mb-4">دوره آموزشی اختصاصی</h2>
                    <p className="text-gray-400 mb-6">بر اساس تحلیل شخصیت شما، دوره <span className="font-bold text-purple-400">{user.assignedPath}</span> برای شما در نظر گرفته شده است.</p>
                    <div className="bg-[#121212] p-6 border border-white/5 mb-6">
                        <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-bold text-gray-300">پیشرفت دوره</span>
                            <span className="text-sm text-[#D4AF37]">0%</span>
                        </div>
                        <div className="w-full bg-[#333] h-1">
                            <div className="bg-[#D4AF37] h-1 w-0"></div>
                        </div>
                    </div>
                    <button 
                        onClick={startTraining}
                        className="bg-purple-600 text-white px-8 py-3 font-bold hover:bg-purple-500 transition-colors"
                    >
                        شروع آموزش (شبیه‌سازی تکمیل)
                    </button>
                </div>
            )}

            {/* Final State */}
            {((user.role === UserRole.CANDIDATE_NO_SKILL && user.trainingComplete) || 
              (user.role === UserRole.CANDIDATE_SKILLED && user.resumeText)) && (
                <div className="bg-[#052e16] p-8 border border-green-800">
                    <div className="flex items-center gap-6">
                        <div className="bg-green-900/50 p-4 rounded-full text-green-400 border border-green-700">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                        </div>
                        <div>
                            <h2 className="text-2xl font-bold text-green-400 mb-2">پروفایل شما فعال شد!</h2>
                            <p className="text-green-200/80 leading-relaxed">تبریک می‌گوییم. شما اکنون در لیست استعدادهای برتر (Talent Pool) قرار دارید. به محض درخواست شرکت‌ها، هوش مصنوعی شما را معرفی خواهد کرد.</p>
                        </div>
                    </div>
                </div>
            )}

        </div>
      </div>
    </div>
  );
};