
import React, { useState } from 'react';
import { Plus, Minus, HelpCircle } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const FAQ: React.FC = () => {
  const { language, dir } = useLanguage();
  const t = translations[language].faq;
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    { question: t.q1, answer: t.a1 },
    { question: t.q2, answer: t.a2 },
    { question: t.q3, answer: t.a3 },
    { question: t.q4, answer: t.a4 },
    { question: t.q5, answer: t.a5 },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row gap-16 items-start">
          
          {/* Header Content */}
          <div className="w-full lg:w-1/3">
            <ScrollReveal animation={dir === 'rtl' ? 'fade-left' : 'fade-right'}>
              <div className="inline-flex items-center gap-3 bg-blue-50 text-[#3d71ff] px-4 py-2 rounded-full text-xs font-bold mb-6">
                <HelpCircle size={16} />
                {t.subtitle.toUpperCase()}
              </div>
              <h2 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                {t.title}
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-8">
                {language === 'en' 
                  ? 'Have more questions? Feel free to call us or visit our shop in Manahro for a free diagnosis.'
                  : (language === 'ur' 
                    ? 'مزید سوالات کے لیے بلا جھجھک ہمیں کال کریں یا مناہرو میں ہماری دکان پر تشریف لائیں۔' 
                    : 'وڌيڪ سوالن لاءِ اسان کي ڪال ڪريو يا مناهرو ۾ اسان جي شاپ تي اچو.')}
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 text-[#3d71ff] font-bold hover:underline"
              >
                {language === 'en' ? 'Contact Support' : (language === 'ur' ? 'رابطہ کریں' : 'رابطو ڪريو')}
                <Plus size={16} className={dir === 'rtl' ? 'rotate-45' : ''} />
              </a>
            </ScrollReveal>
          </div>

          {/* Accordion List */}
          <div className="w-full lg:w-2/3">
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <ScrollReveal 
                  key={index} 
                  delay={index * 100} 
                  animation="fade-up"
                  className="w-full"
                >
                  <div 
                    className={`border rounded-3xl transition-all duration-300 ${
                      openIndex === index 
                        ? 'border-[#3d71ff] bg-blue-50/30' 
                        : 'border-gray-100 bg-white hover:border-gray-200'
                    }`}
                  >
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full px-8 py-6 flex items-center justify-between text-left gap-4"
                    >
                      <span className={`text-lg font-bold transition-colors ${
                        openIndex === index ? 'text-[#3d71ff]' : 'text-gray-900'
                      } ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {faq.question}
                      </span>
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        openIndex === index ? 'bg-[#3d71ff] text-white rotate-180' : 'bg-gray-100 text-gray-400'
                      }`}>
                        {openIndex === index ? <Minus size={18} /> : <Plus size={18} />}
                      </div>
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${
                        openIndex === index ? 'max-h-64 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <div className={`px-8 pb-8 text-gray-600 leading-relaxed ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;
