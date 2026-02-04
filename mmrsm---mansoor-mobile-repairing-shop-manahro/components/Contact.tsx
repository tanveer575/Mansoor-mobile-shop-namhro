
import React from 'react';
import { MapPin, Phone, Clock, Send, MessageCircle, CalendarCheck } from 'lucide-react';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';
import ScrollReveal from './ScrollReveal';

const Contact: React.FC = () => {
  const { language, dir } = useLanguage();
  const t = translations[language].contact;
  const navT = translations[language].nav;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you shortly.');
  };

  const daysEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const daysUr = ['پیر', 'منگل', 'بدھ', 'جمعرات', 'جمعہ', 'ہفتہ', 'اتوار'];
  const daysSd = ['سومر', 'اڱارو', 'اربع', 'خميس', 'جمعو', 'ڇنڇر', 'آچر'];

  const getDays = () => {
    if (language === 'ur') return daysUr;
    if (language === 'sd') return daysSd;
    return daysEn;
  };

  const currentDays = getDays();

  return (
    <section id="contact" className="py-20 md:py-32 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16">
            <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.2em] uppercase mb-4">{t.subtitle}</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900">{t.title}</h3>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <div className="lg:col-span-5 space-y-8">
            <ScrollReveal animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
              <div className="bg-[#f9f9f9] p-8 rounded-[2rem] border border-gray-100">
                <h4 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-3">
                  <span className="w-1.5 h-8 bg-[#3d71ff] rounded-full"></span>
                  {t.details}
                </h4>
                
                <div className="space-y-8">
                  <div className="flex items-start gap-5 group">
                    <div className="bg-white p-4 rounded-2xl text-[#3d71ff] shadow-sm group-hover:bg-[#3d71ff] group-hover:text-white transition-all duration-300">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 mb-1">{t.locTitle}</h5>
                      <p className="text-gray-500 leading-relaxed">{t.locDesc}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-5 group">
                    <div className="bg-white p-4 rounded-2xl text-[#3d71ff] shadow-sm group-hover:bg-[#3d71ff] group-hover:text-white transition-all duration-300">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h5 className="font-bold text-gray-900 mb-1">{navT.callNow} & WhatsApp</h5>
                      <p className="text-gray-500 font-medium" dir="ltr">+92 300 1234567</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-4 mt-10">
                  <a 
                    href="tel:+923001234567" 
                    className="btn-hover flex items-center justify-center gap-3 bg-[#3d71ff] text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-[#3d71ff]/20 active:scale-95"
                  >
                    <Phone size={20} />
                    {navT.callNow}
                  </a>
                  <a 
                    href="https://wa.me/923001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-hover flex items-center justify-center gap-3 bg-white text-green-600 border-2 border-green-600 px-8 py-4 rounded-2xl font-bold shadow-lg active:scale-95"
                  >
                    <MessageCircle size={20} />
                    WhatsApp
                  </a>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={200} animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
              <div className="rounded-[2rem] overflow-hidden shadow-xl border border-gray-100 h-64 md:h-80 relative group">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115200!2d68!3d26!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjbCsDAwJzAwLjAiTiA2OMKwMDAnMDAuMCJF!5e0!3m2!1sen!2s!4v1620000000000!5m2!1sen!2s" 
                  className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-700" 
                  allowFullScreen={true} 
                  loading="lazy"
                  title="Map"
                ></iframe>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-7 space-y-8">
            <ScrollReveal animation={dir === 'rtl' ? 'fade-right' : 'fade-left'}>
              <div className="bg-[#f9f9f9] p-8 md:p-10 rounded-[2.5rem] border border-gray-100 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-[#3d71ff]/5 rounded-full"></div>
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <h4 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
                    <span className="w-1.5 h-8 bg-[#3d71ff] rounded-full"></span>
                    {t.hoursTitle}
                  </h4>
                  <div className="inline-flex items-center gap-2 bg-blue-100 text-[#3d71ff] px-4 py-1.5 rounded-full text-xs font-bold border border-blue-200 shadow-sm">
                    <CalendarCheck size={14} />
                    {t.hoursStatus}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3">
                  {currentDays.map((day, idx) => (
                    <div 
                      key={day} 
                      className="flex justify-between items-center p-4 rounded-xl bg-white border border-gray-100 group hover:border-[#3d71ff]/30 hover:shadow-sm transition-all"
                    >
                      <span className="font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{day}</span>
                      <div className="flex items-center gap-3" dir="ltr">
                        <Clock size={16} className="text-[#3d71ff] opacity-50 group-hover:opacity-100 transition-opacity" />
                        <span className="text-gray-600 font-medium group-hover:text-gray-900 transition-colors">8:00 AM – 7:00 PM</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={300} animation={dir === 'rtl' ? 'fade-right' : 'fade-left'}>
              <div className="bg-white p-8 md:p-10 rounded-[2.5rem] border border-gray-100 shadow-sm">
                <h4 className="text-2xl font-bold text-gray-900 mb-8">{t.formTitle}</h4>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <input type="text" required placeholder={language === 'en' ? 'Full Name' : (language === 'ur' ? 'پورا نام' : 'پورو نالو')} className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[#3d71ff] focus:bg-white outline-none transition-all" />
                    <input type="tel" required placeholder={language === 'en' ? 'Phone' : 'فون'} className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[#3d71ff] focus:bg-white outline-none transition-all" />
                  </div>
                  <textarea rows={4} required placeholder={language === 'en' ? 'Issue Details...' : 'تفصیل...'} className="w-full px-6 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:border-[#3d71ff] focus:bg-white outline-none resize-none transition-all"></textarea>
                  <button type="submit" className="btn-hover w-full flex items-center justify-center gap-2 bg-[#3d71ff] text-white py-5 rounded-2xl text-lg font-bold shadow-xl shadow-[#3d71ff]/20">
                    <Send size={20} className={dir === 'rtl' ? 'rotate-180' : ''} />
                    {t.formBtn}
                  </button>
                </form>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
