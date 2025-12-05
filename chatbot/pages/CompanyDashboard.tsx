import React, { useState, useEffect } from 'react';
import { User, Job } from '../types';
import { getJobs, createJob, getUsers } from '../services/dbService';
import { matchCandidateToJob } from '../services/geminiService';

interface Props {
  user: User;
}

export const CompanyDashboard: React.FC<Props> = ({ user }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [showPostModal, setShowPostModal] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', requiredSkills: '', salaryRange: '' });
  const [matchedCandidates, setMatchedCandidates] = useState<any[]>([]);
  const [loadingMatches, setLoadingMatches] = useState(false);
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  useEffect(() => {
    const allJobs = getJobs();
    setJobs(allJobs.filter(j => j.companyId === user.id));
  }, [user.id]);

  const handlePostJob = (e: React.FormEvent) => {
    e.preventDefault();
    const created = createJob({
      companyId: user.id,
      companyName: user.name,
      title: newJob.title,
      description: newJob.description,
      requiredSkills: newJob.requiredSkills.split(',').map(s => s.trim()),
      salaryRange: newJob.salaryRange
    });
    setJobs([...jobs, created]);
    setShowPostModal(false);
    setNewJob({ title: '', description: '', requiredSkills: '', salaryRange: '' });
  };

  const findMatches = async (job: Job) => {
    setSelectedJobId(job.id);
    setLoadingMatches(true);
    setMatchedCandidates([]); 

    const allUsers: User[] = getUsers();
    const candidates = allUsers.filter(u => u.role !== 'COMPANY');
    
    const results = [];

    for (const candidate of candidates) {
        if (!candidate.personalityProfile) continue; 
        
        const match = await matchCandidateToJob(candidate, job);
        if (match.score > 60) {
            results.push({ candidate, ...match });
        }
    }

    setMatchedCandidates(results.sort((a, b) => b.score - a.score));
    setLoadingMatches(false);
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
        <h1 className="text-3xl font-bold text-white">داشبورد کارفرما</h1>
        <button 
          onClick={() => setShowPostModal(true)}
          className="bg-[#D4AF37] text-black font-bold px-6 py-3 hover:bg-[#E5C158] transition-colors shadow-lg"
        >
          + ثبت موقعیت شغلی
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-10">
        {/* Job List */}
        <div>
          <h2 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-widest text-sm">آگهی‌های فعال</h2>
          {jobs.length === 0 ? (
            <div className="bg-[#1E1E1E] p-10 border border-white/5 text-center text-gray-500">
              هنوز آگهی ثبت نکرده‌اید.
            </div>
          ) : (
            <div className="space-y-6">
              {jobs.map(job => (
                <div 
                    key={job.id} 
                    className={`bg-[#1E1E1E] p-6 border transition-all duration-300 group relative ${selectedJobId === job.id ? 'border-[#D4AF37]' : 'border-white/5 hover:border-[#D4AF37]/30'}`}
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                        <h3 className="font-bold text-xl text-white group-hover:text-[#D4AF37] transition-colors">{job.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">{job.salaryRange}</p>
                    </div>
                  </div>
                  <p className="text-gray-400 text-sm mb-6 line-clamp-2 leading-relaxed">{job.description}</p>
                  
                  <button 
                        onClick={() => findMatches(job)}
                        className="w-full text-center bg-[#121212] border border-white/10 text-white py-2 hover:bg-[#D4AF37] hover:text-black hover:border-[#D4AF37] transition-all"
                    >
                        یافتن نیروی متخصص
                    </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* AI Matches Area */}
        <div className="bg-[#121212] p-8 border border-white/5 relative">
            <h2 className="text-xl font-bold mb-6 text-gray-400 uppercase tracking-widest text-sm">پیشنهادات هوش مصنوعی</h2>
            
            {loadingMatches && (
                <div className="text-center py-20">
                    <div className="animate-spin h-10 w-10 border-4 border-[#D4AF37] border-t-transparent rounded-full mx-auto mb-4"></div>
                    <p className="text-gray-500">در حال تحلیل رزومه‌ها...</p>
                </div>
            )}

            {!loadingMatches && matchedCandidates.length === 0 && (
                <div className="text-center text-gray-600 py-20 border border-dashed border-gray-800">
                    <p>یک آگهی را انتخاب کنید تا لیست کارجویان مناسب را ببینید.</p>
                </div>
            )}

            <div className="space-y-4">
                {matchedCandidates.map((item, idx) => (
                    <div key={idx} className="bg-[#1E1E1E] p-5 border border-white/5 hover:border-gray-600 transition-colors">
                        <div className="flex justify-between items-center mb-3">
                            <h4 className="font-bold text-lg text-white">{item.candidate.name}</h4>
                            <span className={`px-3 py-1 text-sm font-bold border ${
                                item.score > 85 
                                ? 'border-green-800 text-green-400 bg-green-900/20' 
                                : 'border-yellow-800 text-yellow-400 bg-yellow-900/20'
                            }`}>
                                {item.score}% تطابق
                            </span>
                        </div>
                        <p className="text-sm text-gray-400 italic mb-4 border-l-2 border-gray-700 pl-3">"{item.reason}"</p>
                        <div className="flex gap-2">
                            {item.candidate.skills?.slice(0,3).map((s: string, i: number) => (
                                <span key={i} className="text-xs text-gray-500 bg-[#121212] px-2 py-1 border border-white/5">{s}</span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>

      {/* Modal */}
      {showPostModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-[#1E1E1E] border border-white/10 p-8 w-full max-w-xl shadow-2xl">
            <h2 className="text-2xl font-bold mb-6 text-white">ثبت آگهی جدید</h2>
            <form onSubmit={handlePostJob} className="space-y-4">
              <input 
                placeholder="عنوان شغل (مثلا: برنامه نویس React)"
                required
                className="w-full bg-[#121212] border border-gray-700 p-3 text-white focus:border-[#D4AF37] outline-none"
                value={newJob.title}
                onChange={e => setNewJob({...newJob, title: e.target.value})}
              />
              <textarea 
                placeholder="توضیحات شغل و مسئولیت‌ها..."
                required
                className="w-full bg-[#121212] border border-gray-700 p-3 text-white h-32 focus:border-[#D4AF37] outline-none"
                value={newJob.description}
                onChange={e => setNewJob({...newJob, description: e.target.value})}
              />
              <input 
                placeholder="مهارت‌های مورد نیاز (با کاما جدا کنید)"
                required
                className="w-full bg-[#121212] border border-gray-700 p-3 text-white focus:border-[#D4AF37] outline-none"
                value={newJob.requiredSkills}
                onChange={e => setNewJob({...newJob, requiredSkills: e.target.value})}
              />
               <input 
                placeholder="بازه حقوقی"
                className="w-full bg-[#121212] border border-gray-700 p-3 text-white focus:border-[#D4AF37] outline-none"
                value={newJob.salaryRange}
                onChange={e => setNewJob({...newJob, salaryRange: e.target.value})}
              />
              <div className="flex justify-end gap-4 pt-6">
                <button type="button" onClick={() => setShowPostModal(false)} className="px-6 py-2 text-gray-400 hover:text-white">انصراف</button>
                <button type="submit" className="px-6 py-2 bg-[#D4AF37] text-black font-bold hover:bg-[#E5C158]">ثبت آگهی</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};