
import React from 'react';
import { Award, ShieldCheck, Heart, UserCheck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';
import ScrollReveal from './ScrollReveal';

const About: React.FC = () => {
  const { language, dir } = useLanguage();
  const t = translations[language].about;

  return (
    <section id="about" className="py-20 md:py-32 bg-gray-50/50 relative overflow-hidden">
      {/* Decorative background element */}
      <div className={`absolute top-0 w-1/3 h-full bg-[#3d71ff]/5 -skew-x-12 pointer-events-none ${dir === 'rtl' ? 'left-0 -translate-x-1/2' : 'right-0 translate-x-1/2'}`}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className={`flex flex-col items-center gap-16 lg:gap-24 ${dir === 'rtl' ? 'lg:flex-row-reverse' : 'lg:flex-row'}`}>
          
          {/* Image Side */}
          <div className="w-full lg:w-1/2">
            <ScrollReveal animation="zoom">
              <div className="relative group">
                <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white transition-transform duration-500 group-hover:scale-[1.01]">
                  <img 
                    src="/images/mansoor-about.jpeg" 
                    alt="Mansoor Ali Jamali" 
                    className="w-full h-auto object-cover aspect-[4/5]"
                  />
                </div>
                
                <div className={`absolute -bottom-10 z-20 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 animate-float ${dir === 'rtl' ? '-left-6 md:-left-10' : '-right-6 md:-right-10'}`}>
                  <div className="text-5xl font-extrabold text-[#3d71ff] mb-1">6+</div>
                  <div className="text-xs font-bold text-gray-400 uppercase tracking-widest leading-tight">
                    {t.exp.split(' ').join('<br/>')}
                  </div>
                </div>

                <div className={`absolute -top-6 grid grid-cols-4 gap-2 opacity-20 ${dir === 'rtl' ? '-right-6' : '-left-6'}`}>
                  {[...Array(16)].map((_, i) => (
                    <div key={i} className="w-1.5 h-1.5 bg-[#3d71ff] rounded-full"></div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
          
          {/* Content Side */}
          <div className="w-full lg:w-1/2">
            <div className="space-y-6">
              <ScrollReveal animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
                <div className="inline-block">
                  <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.25em] uppercase mb-2">{t.subtitle}</h2>
                  <div className={`h-1 w-12 bg-[#3d71ff] rounded-full ${dir === 'rtl' ? 'ml-auto' : ''}`}></div>
                </div>
                
                <h3 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight mt-4">
                  {t.title} <span className="text-[#3d71ff]">Mansoor Ali Jamali</span>
                </h3>
              </ScrollReveal>
              
              <ScrollReveal delay={100} animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
                <p className={`text-lg text-gray-600 leading-relaxed italic py-2 ${dir === 'rtl' ? 'border-r-4 border-[#3d71ff] pr-6' : 'border-l-4 border-[#3d71ff] pl-6'}`}>
                  {t.quote}
                </p>
              </ScrollReveal>
              
              <ScrollReveal delay={200} animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
                <p className="text-gray-500 leading-relaxed text-lg">
                  {t.bio}
                </p>
              </ScrollReveal>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6">
                {[
                  { icon: <Award size={24} />, label: t.f1 },
                  { icon: <ShieldCheck size={24} />, label: t.f2 },
                  { icon: <Heart size={24} />, label: t.f3 },
                  { icon: <UserCheck size={24} />, label: t.f4 }
                ].map((item, i) => (
                  <ScrollReveal key={i} delay={300 + (i * 100)} animation="fade-up">
                    <div className="flex items-center gap-4 group cursor-default">
                      <div className="bg-blue-50 p-3 rounded-2xl text-[#3d71ff] group-hover:bg-[#3d71ff] group-hover:text-white group-hover:scale-110 transition-all duration-300">
                        {item.icon}
                      </div>
                      <span className="font-bold text-gray-800 transition-colors group-hover:text-[#3d71ff]">{item.label}</span>
                    </div>
                  </ScrollReveal>
                ))}
              </div>

              <ScrollReveal delay={700}>
                <div className="pt-8 flex items-center gap-6">
                  <div>
                    <img 
                      src="https://upload.wikimedia.org/wikipedia/commons/e/e4/Infinix_Logo.svg" 
                      alt="Style" 
                      className="h-6 opacity-30 grayscale"
                    />
                  </div>
                  <div className="h-6 w-px bg-gray-200"></div>
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">
                    Official Service Partner for Local Tech
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-float {
          animation: float 5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default About;
