import React from 'react';

interface LandingProps {
  onRegister: () => void;
}

const Landing: React.FC<LandingProps> = ({ onRegister }) => {
  return (
    <div className="flex flex-col w-full">
      
      {/* 1. Hero Section (70-80vh) */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4 relative overflow-hidden">
        {/* Abstract Background Texture */}
        <div className="absolute inset-0 z-0">
           <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary opacity-5 blur-[100px] rounded-full"></div>
           <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-white opacity-5 blur-[100px] rounded-full"></div>
        </div>

        <div className="relative z-10 max-w-4xl space-y-8 animate-fade-in">
          <h1 className="text-5xl md:text-7xl font-black text-white leading-tight tracking-tight">
             نیروی متخصص آماده، <br/>
             <span className="gold-text-gradient">بدون هزینه برای شما</span>
          </h1>
          <p className="text-xl md:text-2xl text-textMuted font-light leading-relaxed max-w-2xl mx-auto">
            ما استعدادها را پرورش می‌دهیم، <br className="md:hidden"/> شما فقط بهترین‌ها را استخدام کنید.
          </p>
          <div className="pt-8">
            <button 
              onClick={onRegister}
              className="px-12 py-5 bg-primary text-black text-lg font-bold rounded-full hover:bg-white transition-all duration-300 hover:scale-105 shadow-[0_0_20px_rgba(212,175,55,0.4)]"
            >
              همین حالا استعدادها را ببینید
            </button>
          </div>
        </div>
      </section>

      {/* 2. Trust & Value Proposition */}
      <section className="py-20 px-6 max-w-7xl mx-auto w-full">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            { title: "آموزش حرفه‌ای رایگان", desc: "برای استعدادهای برگزیده" },
            { title: "معرفی تضمینی", desc: "به برترین شرکت‌های ایران" },
            { title: "هزینه موفقیت", desc: "پرداخت فقط پس از استخدام" },
            { title: "+۵۰۰ استعداد", desc: "آماده به کار در ماه جاری" }
          ].map((item, idx) => (
            <div key={idx} className="glass-card p-8 rounded-2xl border-t border-white/10 hover:border-primary/50 transition-colors group">
              <div className="w-10 h-1 bg-primary/30 mb-6 group-hover:w-full transition-all duration-500 rounded-full"></div>
              <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
              <p className="text-textMuted text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 bg-surfaceLight/20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12 relative">
             {/* Connector Line (Desktop) */}
             <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>

             {[
               { step: "01", title: "کشف و پرورش", desc: "ما استعداد را پیدا می‌کنیم و آموزش می‌دهیم." },
               { step: "02", title: "بررسی دقیق", desc: "پروفایل کامل و مصاحبه‌شده تحویل شما." },
               { step: "03", title: "استخدام هوشمند", desc: "استخدام کنید و فقط در صورت رضایت هزینه کنید." },
             ].map((item, idx) => (
               <div key={idx} className="relative z-10 flex flex-col items-center text-center">
                 <div className="w-24 h-24 bg-surface border border-white/10 rounded-full flex items-center justify-center text-2xl font-bold text-primary shadow-2xl mb-6">
                   {item.step}
                 </div>
                 <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                 <p className="text-textMuted max-w-xs">{item.desc}</p>
               </div>
             ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Talent (Anonymized) */}
      <section className="py-24 px-6 max-w-7xl mx-auto w-full">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">استعدادهای برتر هفته</h2>
            <p className="text-textMuted">آماده برای خلق ارزش در سازمان شما</p>
          </div>
          <button onClick={onRegister} className="hidden md:block text-primary text-sm font-bold border-b border-primary pb-1 hover:text-white hover:border-white transition-colors">مشاهده همه</button>
        </div>

        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-6">
          {[
            { role: "Senior Frontend dev", skills: ["React", "TypeScript", "Next.js"], exp: "۴ سال" },
            { role: "Product Designer", skills: ["Figma", "UX Research", "Prototyping"], exp: "۳ سال" },
            { role: "Digital Marketer", skills: ["SEO", "Google Ads", "Content"], exp: "۵ سال" },
            { role: "Backend Developer", skills: ["Node.js", "PostgreSQL", "Docker"], exp: "۲ سال" },
          ].map((talent, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
               <div className="absolute top-0 right-0 w-20 h-20 bg-primary/10 blur-2xl rounded-full group-hover:bg-primary/20 transition-colors"></div>
               <div className="text-xs font-bold text-primary mb-4 bg-primary/10 inline-block px-2 py-1 rounded">تایید شده</div>
               <h3 className="text-xl font-bold text-white mb-1 ltr text-right">{talent.role}</h3>
               <p className="text-textMuted text-sm mb-6">تجربه: {talent.exp}</p>
               <div className="flex flex-wrap gap-2">
                 {talent.skills.map((s, i) => (
                   <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-textMuted px-2 py-1 rounded">{s}</span>
                 ))}
               </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Companies (Logos) */}
      <section className="py-20 border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-textMuted text-sm mb-10">مورد اعتماد شرکت‌های پیشرو</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
             {/* Mock Logos - Squares for MVP */}
             {[1, 2, 3, 4, 5].map((_, i) => (
               <div key={i} className="w-12 h-12 bg-white/20 rounded hover:bg-primary transition-colors"></div>
             ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-32 px-6 text-center bg-gradient-to-t from-surfaceLight to-background border-t border-white/5">
        <div className="max-w-3xl mx-auto space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
            اولین نیروی متخصص خود را <br/> <span className="text-primary">امروز دریافت کنید</span>
          </h2>
          <button 
            onClick={onRegister}
            className="px-12 py-5 bg-primary text-black text-lg font-bold rounded-full hover:bg-white transition-all shadow-[0_0_30px_rgba(212,175,55,0.3)]"
          >
            شروع کنید
          </button>
        </div>
      </section>

    </div>
  );
};

export default Landing;