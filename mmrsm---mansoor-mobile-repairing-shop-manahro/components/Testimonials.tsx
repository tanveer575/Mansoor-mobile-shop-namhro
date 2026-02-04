
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { TESTIMONIALS } from '../constants';
import { Star, Quote, ChevronLeft, ChevronRight, Smartphone } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

const Testimonials: React.FC = () => {
  const { language, dir } = useLanguage();
  const headerT = translations[language].nav.testimonials;
  
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const totalItems = TESTIMONIALS.length;

  const nextSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  }, [totalItems]);

  const prevSlide = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  }, [totalItems]);

  // Auto-slide effect
  useEffect(() => {
    if (!isPaused) {
      timerRef.current = setInterval(nextSlide, 4000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isPaused, nextSlide]);

  // Handle dot navigation
  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-[#f9f9f9] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center mb-12 md:mb-16">
            <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.2em] uppercase mb-4">{headerT}</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
              {language === 'en' ? 'What Our Customers Say' : (language === 'ur' ? 'ہمارے صارفین کیا کہتے ہیں' : 'اسان جا گراهڪ ڇا ٿا چون')}
            </h3>
            <p className="text-gray-500 max-w-2xl text-lg">
              {language === 'en' 
                ? 'Join 100+ satisfied customers in Manahro who trust MMRSM for their mobile repair needs.' 
                : (language === 'ur' ? 'مناہرو کے ان 100 سے زیادہ مطمئن صارفین میں شامل ہوں جو اپنے موبائل کی مرمت کے لیے ہم پر بھروسہ کرتے ہیں۔' : 'مناهرو جي انهن 100 کان وڌيڪ مطمئن گراهڪن ۾ شامل ٿيو جيڪي اسان تي ڀروسو ڪن ٿا.')}
            </p>
          </div>
        </ScrollReveal>

        {/* Slider Container */}
        <div 
          className="relative max-w-4xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Desktop Navigation Arrows */}
          <div className="hidden md:block">
            <button 
              onClick={dir === 'rtl' ? nextSlide : prevSlide}
              className={`absolute top-1/2 -translate-y-1/2 z-20 p-4 rounded-2xl bg-white shadow-xl text-gray-400 hover:text-[#3d71ff] hover:scale-110 transition-all border border-gray-100 ${dir === 'rtl' ? '-right-6 lg:-right-16' : '-left-6 lg:-left-16'}`}
              aria-label="Previous Review"
            >
              <ChevronLeft size={28} className={dir === 'rtl' ? 'rotate-180' : ''} />
            </button>
            
            <button 
              onClick={dir === 'rtl' ? prevSlide : nextSlide}
              className={`absolute top-1/2 -translate-y-1/2 z-20 p-4 rounded-2xl bg-white shadow-xl text-gray-400 hover:text-[#3d71ff] hover:scale-110 transition-all border border-gray-100 ${dir === 'rtl' ? '-left-6 lg:-left-16' : '-right-6 lg:-right-16'}`}
              aria-label="Next Review"
            >
              <ChevronRight size={28} className={dir === 'rtl' ? 'rotate-180' : ''} />
            </button>
          </div>

          {/* Viewport */}
          <div className="relative overflow-hidden rounded-[2rem] md:rounded-[3.5rem] py-4">
            <div 
              className="flex transition-transform duration-700 ease-[cubic-bezier(0.45,0,0.55,1)]"
              style={{ 
                transform: `translateX(${dir === 'rtl' ? (currentIndex * 100) : -(currentIndex * 100)}%)`,
              }}
            >
              {TESTIMONIALS.map((testimonial) => (
                <div 
                  key={testimonial.id} 
                  className="w-full flex-shrink-0 px-2"
                >
                  <div className="bg-white p-8 md:p-16 rounded-[2.5rem] md:rounded-[3.5rem] shadow-2xl shadow-blue-900/5 border border-gray-50 relative group cursor-default transition-all duration-500">
                    {/* Top Accent Line */}
                    <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-[#3d71ff] via-blue-400 to-[#3d71ff] rounded-t-full"></div>
                    
                    {/* Giant Quote Icon Decoration */}
                    <div className={`absolute top-10 text-blue-50/50 pointer-events-none transition-colors group-hover:text-blue-100/50 ${dir === 'rtl' ? 'left-10' : 'right-10'}`}>
                      <Quote size={100} strokeWidth={1} />
                    </div>

                    <div className="flex flex-col items-center text-center relative z-10">
                      {/* Rating Stars */}
                      <div className="flex gap-1.5 mb-8">
                        {[...Array(testimonial.rating)].map((_, i) => (
                          // Fixed key syntax from key(i) to key={i}
                          <Star key={i} size={22} fill="#ffc107" color="#ffc107" className="drop-shadow-sm" />
                        ))}
                      </div>

                      {/* Comment Text */}
                      <p className="text-gray-700 text-lg md:text-2xl font-medium leading-relaxed mb-10 md:mb-12 max-w-3xl italic">
                        "{testimonial.comment}"
                      </p>

                      {/* User Info Section with Side Icons */}
                      <div className="flex items-center justify-center gap-4 sm:gap-12 md:gap-16 pt-8 border-t border-gray-100 w-full">
                        {/* Left Side Icon */}
                        <div className="hidden sm:block text-[#3d71ff] opacity-10 group-hover:opacity-20 group-hover:-rotate-12 transition-all duration-500">
                          <Smartphone size={56} strokeWidth={1.5} />
                        </div>

                        {/* Center User Profile */}
                        <div className="flex flex-col items-center">
                          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 flex items-center justify-center text-[#3d71ff] font-bold text-2xl mb-4 shadow-inner ring-4 ring-white transition-transform duration-500 group-hover:scale-110">
                            {testimonial.name.charAt(0)}
                          </div>
                          <h4 className="text-xl font-bold text-gray-900 group-hover:text-[#3d71ff] transition-colors">{testimonial.name}</h4>
                          <p className="text-[10px] text-gray-400 font-black tracking-[0.2em] uppercase mt-1">{testimonial.role}</p>
                        </div>

                        {/* Right Side Icon */}
                        <div className="hidden sm:block text-[#3d71ff] opacity-10 group-hover:opacity-20 group-hover:rotate-12 transition-all duration-500">
                          <Smartphone size={56} strokeWidth={1.5} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom Controls (Indicators + Mobile Nav) */}
          <div className="mt-8 flex items-center justify-center md:hidden">
            <div className="flex items-center gap-6 bg-white/50 backdrop-blur-sm p-4 rounded-full shadow-sm border border-gray-100">
              <Smartphone className="text-[#3d71ff] opacity-40 animate-pulse" size={24} />
              
              <div className="flex items-center gap-4">
                {/* Mobile Arrows */}
                <button 
                  onClick={dir === 'rtl' ? nextSlide : prevSlide}
                  className="p-3 rounded-xl bg-white shadow-md text-gray-400 active:scale-90"
                >
                  <ChevronLeft size={20} className={dir === 'rtl' ? 'rotate-180' : ''} />
                </button>

                {/* Progress Dots */}
                <div className="flex gap-2">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      // Fixed key syntax from key(idx) to key={idx}
                      key={idx}
                      onClick={() => goToSlide(idx)}
                      className={`h-2.5 rounded-full transition-all duration-500 ${
                        currentIndex === idx ? 'w-8 bg-[#3d71ff]' : 'w-2.5 bg-gray-200'
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <button 
                  onClick={dir === 'rtl' ? prevSlide : nextSlide}
                  className="p-3 rounded-xl bg-white shadow-md text-gray-400 active:scale-90"
                >
                  <ChevronRight size={20} className={dir === 'rtl' ? 'rotate-180' : ''} />
                </button>
              </div>

              <Smartphone className="text-[#3d71ff] opacity-40 animate-pulse" size={24} />
            </div>
          </div>

          {/* Hidden indicators for desktop */}
          <div className="hidden md:flex justify-center gap-2 mt-8">
            {TESTIMONIALS.map((_, idx) => (
              <button
                // Fixed key syntax from key(idx) to key={idx}
                key={idx}
                onClick={() => goToSlide(idx)}
                className={`h-2 rounded-full transition-all duration-500 ${
                  currentIndex === idx ? 'w-10 bg-[#3d71ff]' : 'w-2 bg-gray-200 hover:bg-gray-300'
                }`}
                aria-label={`Go to slide ${idx + 1}`}
              />
            ))}
          </div>
        </div>
      </div>

      <style>{`
        #testimonials .card-hover {
          transition: all 0.5s cubic-bezier(0.165, 0.84, 0.44, 1);
        }
        #testimonials .card-hover:hover {
          transform: translateY(-5px);
          box-shadow: 0 30px 60px -12px rgba(61, 113, 255, 0.12);
        }
      `}</style>
    </section>
  );
};

export default Testimonials;
