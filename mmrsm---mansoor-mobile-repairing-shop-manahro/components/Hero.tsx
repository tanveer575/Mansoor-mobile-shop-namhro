
import React from 'react';
import { Phone, MessageCircle, ChevronRight, CheckCircle2 } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Hero: React.FC = () => {
  const { language, dir } = useLanguage();
  const t = translations[language].hero;

  const brandLogos = [
    { name: 'Apple', url: '/images/ios-phone.jpg' },
    { name: 'Samsung', url: '/images/samsung.png' },
    { name: 'Oppo', url: '/images/oppo.png' },
    { name: 'Vivo', url: '/images/vivo-logo.png' },
    { name: 'Huawei', url: '/images/huawei.png' },
    { name: 'Xiaomi', url: '/images/xiaom.png' },
    { name: 'Realme', url: '/images/realme_logo.jpg' },
    { name: 'Realme', url: '/images/infinix.jpg' },
    { name: 'Realme', url: '/images/OnePlus.png' },
    { name: 'Realme', url: '/images/tecno.avrf' },
  ];

  return (
    <section id="home" className="pt-24 pb-0 md:pt-40 md:pb-0 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16 mb-16 md:mb-24">
          {/* Text Content - Left Side */}
          <div className={`w-full lg:w-1/2 text-left order-2 lg:order-1 ${dir === 'rtl' ? 'lg:text-right' : 'lg:text-left'}`}>
            <ScrollReveal animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
              <div className="inline-flex items-center gap-2 bg-blue-50 text-[#3d71ff] px-4 py-1.5 rounded-full text-xs md:text-sm font-bold mb-6">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3d71ff] opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3d71ff]"></span>
                </span>
                {t.badge}
              </div>
              
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 mb-6 leading-[1.1]">
                {t.title} <span className="text-[#3d71ff]">{t.location}</span>
              </h1>
              
              <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl leading-relaxed">
                {t.desc}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <a 
                  href="tel:+923001234567" 
                  className="btn-hover flex items-center justify-center gap-2 bg-[#3d71ff] text-white px-8 py-4 rounded-2xl text-lg font-bold shadow-xl shadow-[#3d71ff]/30 group"
                >
                  <Phone size={20} />
                  {t.callBtn}
                  <ChevronRight size={20} className={`group-hover:translate-x-1 transition-transform ${dir === 'rtl' ? 'rotate-180' : ''}`} />
                </a>
                
                <a 
                  href="https://wa.me/923001234567" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-hover flex items-center justify-center gap-2 bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-2xl text-lg font-bold shadow-lg"
                >
                  <MessageCircle size={20} />
                  {t.waBtn}
                </a>
              </div>

              <div className="flex flex-wrap gap-y-3 gap-x-6">
                {[t.feature1, t.feature2, t.feature3].map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-sm font-medium text-gray-500">
                    <CheckCircle2 size={18} className="text-[#3d71ff]" />
                    {item}
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>

          {/* Main Image - Right Side */}
          <div className="w-full lg:w-1/2 order-1 lg:order-2">
            <ScrollReveal animation="zoom" delay={200}>
              <div className="relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-[#3d71ff]/5 rounded-full blur-3xl -z-10"></div>
                
                <div className="relative group">
                  <img 
                    src="/images/mansoor-banner.jpeg" 
                    alt="Mobile Repairing Service" 
                    className="rounded-[3rem] shadow-2xl w-full max-w-md mx-auto object-cover aspect-square border-8 border-white group-hover:scale-[1.03] transition-all duration-500"
                  />
                  <div className={`absolute -bottom-6 bg-white p-4 md:p-6 rounded-3xl shadow-2xl animate-bounce-slow ${dir === 'rtl' ? '-right-2 md:right-auto md:-left-8' : '-left-2 md:-left-8'}`}>
                    <div className="flex items-center gap-4">
                      <div className="bg-green-500 w-3 h-3 rounded-full"></div>
                      <div>
                        <div className="text-xl font-bold text-gray-900">{t.founderName}</div>
                        <div className="text-sm text-gray-500 font-medium tracking-wide">{t.founderRole}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Brand Logos Auto-scroll */}
      <div className="bg-gray-50 py-12 md:py-16 border-y border-gray-100 relative overflow-hidden">
        <div className="flex whitespace-nowrap">
          <div className={`flex items-center animate-scroll ${dir === 'rtl' ? 'flex-row-reverse' : ''}`}>
            {[...brandLogos, ...brandLogos, ...brandLogos, ...brandLogos].map((brand, idx) => (
              <div 
                key={idx} 
                className="flex-none mx-8 md:mx-16 flex items-center justify-center opacity-60 hover:opacity-100 hover:scale-110 transition-all duration-500"
              >
                <img 
                  src={brand.url} 
                  alt={brand.name} 
                  className="h-8 md:h-12 w-auto object-contain max-w-[140px]" 
                  loading="lazy"
                />
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style>{`
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        @keyframes scroll-rtl {
          0% { transform: translateX(0); }
          100% { transform: translateX(50%); }
        }
        .animate-bounce-slow {
          animation: bounce-slow 4s ease-in-out infinite;
        }
        .animate-scroll {
          animation: ${dir === 'rtl' ? 'scroll-rtl' : 'scroll'} 30s linear infinite;
        }
        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
};

export default Hero;
