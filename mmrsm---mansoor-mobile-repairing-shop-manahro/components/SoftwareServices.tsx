
import React from 'react';
import { Code, RefreshCcw, ShieldCheck, Download } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const SoftwareServices: React.FC = () => {
  const { language } = useLanguage();
  const t = translations[language].software;

  const softwareServices = [
    {
      title: t.s1,
      description: t.s1d,
      icon: <Code className="w-8 h-8" />,
      color: 'bg-blue-500'
    },
    {
      title: t.s2,
      description: t.s2d,
      icon: <RefreshCcw className="w-8 h-8" />,
      color: 'bg-indigo-500'
    },
    {
      title: t.s3,
      description: t.s3d,
      icon: <ShieldCheck className="w-8 h-8" />,
      color: 'bg-emerald-500'
    },
    {
      title: t.s4,
      description: t.s4d,
      icon: <Download className="w-8 h-8" />,
      color: 'bg-amber-500'
    }
  ];

  return (
    <section id="software-services" className="py-20 md:py-32 bg-gray-50/50">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.2em] uppercase mb-4">{t.subtitle}</h2>
              <h3 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">{t.title}</h3>
            </div>
            <p className="text-gray-500 max-w-sm">
              {t.desc}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {softwareServices.map((service, index) => (
            <ScrollReveal key={index} delay={index * 100} animation="fade-up">
              <div 
                className="card-hover group bg-white p-8 rounded-[2.5rem] border border-gray-100 h-full"
              >
                <div className={`mb-8 w-16 h-16 rounded-2xl flex items-center justify-center text-white ${service.color} shadow-lg shadow-current/20 group-hover:rotate-12 group-hover:scale-110 transition-all duration-500`}>
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#3d71ff] transition-colors">{service.title}</h4>
                <p className="text-gray-500 leading-relaxed text-sm">
                  {service.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SoftwareServices;
