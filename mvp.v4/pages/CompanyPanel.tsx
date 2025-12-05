import React, { useState, useEffect } from 'react';
import { User, Job } from '../types';
import { StorageService } from '../services/storage';
import { matchJobToCandidates } from '../services/geminiService';

interface Props {
  user: User;
}

const CompanyPanel: React.FC<Props> = ({ user }) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [newJob, setNewJob] = useState({ title: '', description: '', requirements: '', salary: '' });
  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);
  const [matches, setMatches] = useState<Array<{ candidateId: string, score: number, reason: string }>>([]);
  const [loadingMatch, setLoadingMatch] = useState(false);
  const [candidatesMap, setCandidatesMap] = useState<Record<string, User>>({});

  useEffect(() => {
    const allJobs = StorageService.getJobs();
    const myJobs = allJobs.filter(j => j.companyId === user.id);
    setJobs(myJobs);

    const allUsers = StorageService.getUsers();
    const map: Record<string, User> = {};
    allUsers.forEach(u => map[u.id] = u);
    setCandidatesMap(map);
  }, [user.id]);

  const handleCreateJob = (e: React.FormEvent) => {
    e.preventDefault();
    const job: Job = {
      id: Date.now().toString(),
      companyId: user.id,
      companyName: user.name,
      title: newJob.title,
      description: newJob.description,
      requirements: newJob.requirements,
      salaryRange: newJob.salary,
      status: 'OPEN'
    };
    StorageService.saveJob(job);
    setJobs([...jobs, job]);
    setShowForm(false);
    setNewJob({ title: '', description: '', requirements: '', salary: '' });
  };

  const handleFindMatches = async (jobId: string) => {
    setSelectedJobId(jobId);
    setLoadingMatch(true);
    setMatches([]);
    
    try {
      const job = jobs.find(j => j.id === jobId);
      const candidates = StorageService.getUsers().filter(u => u.role === 'CANDIDATE');
      if (job && candidates.length > 0) {
        const results = await matchJobToCandidates(job, candidates);
        setMatches(results.sort((a, b) => b.score - a.score));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingMatch(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in pb-20">
      <div className="flex justify-between items-center glass-card p-6 rounded-3xl">
        <div>
          <h2 className="text-2xl font-bold text-white">پنل مدیریت استخدام</h2>
          <p className="text-textMuted text-sm mt-1">با هوش مصنوعی، استعدادهای پنهان را کشف کنید.</p>
        </div>
        <button 
          onClick={() => setShowForm(!showForm)}
          className={`px-6 py-3 rounded-full font-bold transition-all ${showForm ? 'bg-surfaceLight text-white' : 'bg-primary text-black hover:bg-white'}`}
        >
          {showForm ? 'لغو' : 'درج آگهی +'}
        </button>
      </div>

      {showForm && (
        <div className="glass-card p-8 rounded-3xl animate-slide-up border border-primary/20">
          <form onSubmit={handleCreateJob} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input required type="text" className="bg-surfaceLight border border-white/10 rounded-xl p-4 text-white focus:border-primary focus:outline-none" placeholder="عنوان شغلی" value={newJob.title} onChange={e => setNewJob({...newJob, title: e.target.value})} />
            <input type="text" className="bg-surfaceLight border border-white/10 rounded-xl p-4 text-white focus:border-primary focus:outline-none" placeholder="حقوق (اختیاری)" value={newJob.salary} onChange={e => setNewJob({...newJob, salary: e.target.value})} />
            <textarea required className="md:col-span-2 bg-surfaceLight border border-white/10 rounded-xl p-4 text-white focus:border-primary focus:outline-none" rows={3} placeholder="شرح موقعیت..." value={newJob.description} onChange={e => setNewJob({...newJob, description: e.target.value})} />
            <textarea required className="md:col-span-2 bg-surfaceLight border border-white/10 rounded-xl p-4 text-white focus:border-primary focus:outline-none" rows={2} placeholder="الزامات و مهارت‌ها..." value={newJob.requirements} onChange={e => setNewJob({...newJob, requirements: e.target.value})} />
            <div className="md:col-span-2 flex justify-end">
              <button type="submit" className="bg-primary text-black px-10 py-3 rounded-full font-bold hover:bg-white transition-colors">انتشار</button>
            </div>
          </form>
        </div>
      )}

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-4">
          <h3 className="font-bold text-white px-2">موقعیت‌های شغلی فعال</h3>
          {jobs.length === 0 && <p className="text-textMuted text-sm bg-surfaceLight p-4 rounded-xl text-center">هنوز آگهی ثبت نکرده‌اید.</p>}
          {jobs.map(job => (
            <div 
              key={job.id} 
              className={`p-5 rounded-2xl border cursor-pointer transition-all ${selectedJobId === job.id ? 'bg-primary/10 border-primary' : 'bg-surfaceLight border-white/5 hover:border-white/20'}`} 
              onClick={() => handleFindMatches(job.id)}
            >
              <h4 className="font-bold text-white mb-1">{job.title}</h4>
              <p className="text-xs text-textMuted line-clamp-2">{job.description}</p>
            </div>
          ))}
        </div>

        <div className="lg:col-span-2">
          {selectedJobId ? (
            <div className="glass-card p-6 rounded-3xl min-h-[500px]">
              <div className="flex items-center justify-between mb-6 border-b border-white/10 pb-4">
                 <h3 className="font-bold text-white text-lg">نتایج هوشمند</h3>
                 <span className="text-xs text-primary bg-primary/10 px-3 py-1 rounded-full">Gemini AI</span>
              </div>
              
              {loadingMatch ? (
                <div className="flex flex-col items-center justify-center h-64 text-textMuted animate-pulse">
                  <div className="w-10 h-10 border-2 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
                  <p>در حال جستجو و تطبیق...</p>
                </div>
              ) : matches.length > 0 ? (
                <div className="space-y-4">
                   {matches.map((match, idx) => {
                     const candidate = candidatesMap[match.candidateId];
                     return (
                       <div key={idx} className="border border-white/10 rounded-2xl p-5 hover:bg-surfaceLight/50 transition-all flex flex-col sm:flex-row gap-5">
                         <div className="flex flex-col items-center justify-center min-w-[80px]">
                           <div className="text-2xl font-black text-primary">{match.score}%</div>
                           <span className="text-[10px] text-textMuted">تطابق</span>
                         </div>
                         <div className="flex-grow">
                           <h4 className="font-bold text-lg text-white mb-1">{candidate?.name}</h4>
                           <p className="text-xs text-textMuted mb-3">{candidate?.suggestedCareerPath?.title || candidate?.skillLevel}</p>
                           <div className="text-sm text-gray-300 leading-relaxed bg-black/20 p-3 rounded-lg border border-white/5">
                             <span className="text-primary">دلیل: </span>{match.reason}
                           </div>
                           {candidate?.resumeFile && (
                             <div className="mt-2 text-xs text-primary cursor-pointer hover:underline">مشاهده رزومه اصلی</div>
                           )}
                         </div>
                       </div>
                     );
                   })}
                </div>
              ) : (
                <div className="text-center text-textMuted mt-20">موردی یافت نشد.</div>
              )}
            </div>
          ) : (
            <div className="border border-dashed border-white/10 rounded-3xl h-full flex flex-col items-center justify-center text-textMuted min-h-[400px]">
              <p>یک شغل را انتخاب کنید.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CompanyPanel;