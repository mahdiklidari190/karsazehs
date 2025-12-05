import React, { useState } from 'react';
import { PSYCHOMETRIC_QUESTIONS } from '../constants';
import { User } from '../types';
import { StorageService } from '../services/storage';
import { analyzeCandidateProfile } from '../services/geminiService';

interface Props {
  user: User;
  onComplete: () => void;
}

const Psychometric: React.FC<Props> = ({ user, onComplete }) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const progress = (Object.keys(answers).length / PSYCHOMETRIC_QUESTIONS.length) * 100;

  const handleScore = (qId: number, score: number) => {
    setAnswers(prev => ({ ...prev, [qId]: score }));
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < PSYCHOMETRIC_QUESTIONS.length) {
      setError('لطفاً به تمام سوالات پاسخ دهید.');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    
    setLoading(true);
    try {
      const traitScores: Record<string, number> = {};
      PSYCHOMETRIC_QUESTIONS.forEach(q => {
        const score = answers[q.id];
        traitScores[q.category] = (traitScores[q.category] || 0) + score;
      });

      const careerPath = await analyzeCandidateProfile(user, traitScores);
      const updatedUser: User = { ...user, personalityTraits: traitScores, suggestedCareerPath: careerPath };
      StorageService.saveUser(updatedUser);
      onComplete();
    } catch (e) {
      setError('خطا در تحلیل داده‌ها.');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-32 text-center animate-pulse">
        <div className="w-24 h-24 border-4 border-primary border-t-transparent rounded-full animate-spin mb-8"></div>
        <h3 className="text-2xl font-bold text-white mb-2">تحلیل روانشناختی...</h3>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-20">
      <div className="glass-card p-8 rounded-3xl relative overflow-hidden text-center">
        <div className="absolute top-0 left-0 w-full h-1 bg-surfaceLight">
           <div className="h-full bg-primary transition-all duration-500 shadow-[0_0_10px_#D4AF37]" style={{ width: `${progress}%` }}></div>
        </div>
        <h2 className="text-3xl font-bold text-white mt-4 mb-2">آزمون تحلیل شخصیت</h2>
        <p className="text-textMuted">برای کشف مسیر شغلی ایده‌آل خود، صادقانه پاسخ دهید.</p>
        {error && <div className="mt-4 text-red-400 text-sm">{error}</div>}
      </div>

      <div className="space-y-4">
        {PSYCHOMETRIC_QUESTIONS.map((q, index) => (
          <div key={q.id} className="glass-card p-6 rounded-2xl hover:border-white/20 transition-colors">
            <p className="text-lg font-medium text-white mb-6 text-center">{q.text}</p>
            
            <div className="flex justify-between items-center max-w-md mx-auto relative">
               <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10 -z-10"></div>
              {[1, 2, 3, 4, 5].map((score) => (
                <button
                  key={score}
                  onClick={() => handleScore(q.id, score)}
                  className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all duration-200 border-2 ${
                    answers[q.id] === score 
                      ? 'bg-primary border-primary text-black scale-110 shadow-[0_0_10px_#D4AF37]' 
                      : 'bg-surface border-white/20 text-textMuted hover:border-white hover:text-white'
                  }`}
                >
                  {score}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-textMuted mt-3 max-w-md mx-auto px-1">
                <span>مخالف</span>
                <span>موافق</span>
            </div>
          </div>
        ))}
      </div>

      <div className="sticky bottom-6 z-20 px-4">
         <button
          onClick={handleSubmit}
          disabled={progress < 100}
          className={`w-full py-4 rounded-xl font-bold text-lg shadow-xl transition-all ${
            progress === 100 
            ? 'bg-primary text-black hover:bg-white hover:scale-[1.01]' 
            : 'bg-surfaceLight text-textMuted cursor-not-allowed'
          }`}
        >
          {progress === 100 ? 'دریافت تحلیل هوشمند' : `${Math.round(progress)}٪`}
        </button>
      </div>
    </div>
  );
};

export default Psychometric;