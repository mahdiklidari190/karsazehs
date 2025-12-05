import React from 'react';

const GoldButton: React.FC<{ onClick: () => void; children: React.ReactNode; className?: string }> = ({ onClick, children, className }) => (
  <button 
    onClick={onClick}
    className={`bg-[#D4AF37] text-[#121212] font-bold px-8 py-4 rounded-none text-lg tracking-wide hover:bg-[#E5C158] transition-all duration-300 transform hover:-translate-y-1 shadow-[0_10px_30px_-10px_rgba(212,175,55,0.3)] ${className}`}
  >
    {children}
  </button>
);

const SectionHeading: React.FC<{ title: string; subtitle?: string }> = ({ title, subtitle }) => (
  <div className="mb-16 text-center">
    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">{title}</h2>
    {subtitle && <div className="h-1 w-20 bg-[#D4AF37] mx-auto mb-6"></div>}
    {subtitle && <p className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">{subtitle}</p>}
  </div>
);

const Card: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className }) => (
  <div className={`bg-[#1E1E1E] border border-white/5 p-8 hover:border-[#D4AF37]/30 transition-colors duration-500 group ${className}`}>
    {children}
  </div>
);

export const Landing: React.FC<{ onRegister: () => void }> = ({ onRegister }) => {
  return (
    <div className="bg-[#121212] overflow-x-hidden">
      
      {/* 1. Hero Section (70-80vh) */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 overflow-hidden">
        {/* Abstract Background Glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#D4AF37] opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="container mx-auto text-center z-10 max-w-5xl">
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white mb-8 leading-[1.1] tracking-tighter">
            نیروی متخصص آماده<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-300 to-gray-500">بدون هزینه برای شما</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-400 mb-12 font-light max-w-3xl mx-auto leading-relaxed">
            ما استعدادها را پرورش می‌دهیم، <span className="text-white font-medium">شما فقط بهترین‌ها را استخدام کنید.</span>
          </p>
          <GoldButton onClick={onRegister}>
            همین حالا استعدادها را ببینید
          </GoldButton>
        </div>
      </section>

      {/* 2. Trust & Value Proposition */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="container mx-auto max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8">
            <Card>
              <div className="text-[#D4AF37] mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">آموزش حرفه‌ای رایگان</h3>
              <p className="text-gray-400 leading-relaxed">استعدادها تحت نظر ما مهارت‌های نرم و سخت را می‌آموزند. کاملا رایگان برای آنها.</p>
            </Card>
            <Card>
              <div className="text-[#D4AF37] mb-6">
                 <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">معرفی تضمینی</h3>
              <p className="text-gray-400 leading-relaxed">ما فقط افرادی را معرفی می‌کنیم که از فیلترهای شخصیت‌شناسی و فنی هوش مصنوعی عبور کرده‌اند.</p>
            </Card>
            <Card>
              <div className="text-[#D4AF37] mb-6">
                <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-white mb-3">هزینه فقط در موفقیت</h3>
              <p className="text-gray-400 leading-relaxed">مدل درآمدی ما Success-based است. شما تنها زمانی هزینه می‌کنید که استخدام موفقی داشته باشید.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* 3. How It Works */}
      <section className="py-24 px-4 bg-[#121212]">
        <div className="container mx-auto max-w-6xl">
          <SectionHeading title="چگونه کار می‌کند" />
          
          <div className="grid md:grid-cols-3 gap-12 relative">
             {/* Connector Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-[#333] to-transparent z-0"></div>

            {[
              { title: "کشف و پرورش", desc: "شناسایی استعدادهای خام و آموزش فشرده ۳ ماهه." },
              { title: "تطبیق هوشمند", desc: "تحلیل شخصیت و مهارت برای یافتن بهترین جایگاه شغلی." },
              { title: "استخدام بی‌ریسک", desc: "مصاحبه کنید و با اطمینان استخدام نمایید." }
            ].map((step, idx) => (
              <div key={idx} className="relative z-10 text-center group">
                <div className="w-24 h-24 bg-[#1E1E1E] border border-white/10 rounded-full flex items-center justify-center mx-auto mb-8 text-2xl font-bold text-[#D4AF37] group-hover:border-[#D4AF37] group-hover:scale-110 transition-all duration-500 shadow-2xl">
                  {idx + 1}
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-gray-500 max-w-xs mx-auto">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Featured Talent */}
      <section className="py-24 px-4 bg-[#0a0a0a]">
        <div className="container mx-auto max-w-6xl">
           <SectionHeading title="استعدادهای برگزیده هفته" subtitle="پروفایل‌هایی که آماده تحول در کسب‌وکارهای پیشرو هستند." />

           <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { role: "Senior Frontend Dev", exp: "آماده به کار", skills: ["React", "TypeScript", "Node"] },
                { role: "Product Designer", exp: "آماده به کار", skills: ["Figma", "UI/UX", "User Research"] },
                { role: "Marketing Specialist", exp: "آماده به کار", skills: ["SEO", "Content", "Analytics"] }
              ].map((talent, idx) => (
                <div key={idx} className="bg-[#1E1E1E] p-8 border border-white/5 hover:border-[#D4AF37]/50 transition-all duration-500 hover:-translate-y-2 group">
                  <div className="flex justify-between items-start mb-6">
                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center text-gray-400">
                       <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                    </div>
                    <span className="bg-[#D4AF37]/10 text-[#D4AF37] text-xs px-3 py-1 rounded-full border border-[#D4AF37]/20">
                      {talent.exp}
                    </span>
                  </div>
                  <h4 className="text-xl font-bold text-white mb-2">{talent.role}</h4>
                  <p className="text-gray-500 text-sm mb-6">تایید شده توسط آزمون‌های تخصصی کارساز</p>
                  <div className="flex flex-wrap gap-2">
                    {talent.skills.map(s => (
                      <span key={s} className="text-xs text-gray-400 bg-black/30 px-2 py-1 border border-white/5">{s}</span>
                    ))}
                  </div>
                </div>
              ))}
           </div>
        </div>
      </section>

      {/* 5. Companies (Simple Logo Grid) */}
      <section className="py-20 px-4 bg-[#121212] border-t border-white/5">
        <div className="container mx-auto max-w-4xl text-center">
          <p className="text-gray-500 mb-10 text-sm tracking-widest uppercase">مورد اعتماد پیشروترین شرکت‌ها</p>
          <div className="flex flex-wrap justify-center gap-12 md:gap-20 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-700">
             {/* Placeholder Logos */}
             {['Google', 'Microsoft', 'Amazon', 'Spotify'].map(name => (
               <div key={name} className="text-2xl font-bold text-white font-serif italic">{name}</div>
             ))}
          </div>
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-32 px-4 bg-[#050505] text-center border-t border-white/5">
        <div className="container mx-auto max-w-4xl">
           <h2 className="text-4xl md:text-6xl font-black text-white mb-8 tracking-tighter">اولین نیروی متخصص خود را<br/>امروز دریافت کنید</h2>
           <GoldButton onClick={onRegister} className="px-12 py-5 text-xl">
              شروع استخدام
           </GoldButton>
        </div>
      </section>

    </div>
  );
};