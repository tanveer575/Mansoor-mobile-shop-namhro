
import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import Logo from './Logo';
import { useLanguage, Language } from '../LanguageContext';
import { translations } from '../translations';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: t.home, href: '#home' },
    { name: t.about, href: '#about' },
    { name: t.services, href: '#services' },
    { name: t.gallery, href: '#gallery' },
    { name: t.faq, href: '#faq' },
    { name: t.testimonials, href: '#testimonials' },
    { name: t.contact, href: '#contact' },
  ];

  const languages = [
    { code: 'en', name: 'English' },
    { code: 'sd', name: 'سنڌي (Sindhi)' },
    { code: 'ur', name: 'اردو (Urdu)' },
  ];

  const currentLangName = languages.find(l => l.code === language)?.name;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-md py-3' : 'bg-white/80 backdrop-blur-md py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
        <a href="#home" className="group">
          <Logo />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-6 lg:gap-8">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-sm font-medium text-gray-600 hover:text-[#3d71ff] transition-colors whitespace-nowrap"
            >
              {link.name}
            </a>
          ))}
          
          {/* Language Switcher Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-2 text-sm font-bold text-gray-700 bg-gray-50 px-4 py-2 rounded-full border hover:border-[#3d71ff] transition-all"
            >
              <Globe size={16} className="text-[#3d71ff]" />
              <span>{language.toUpperCase()}</span>
              <ChevronDown size={14} className={`transition-transform ${langOpen ? 'rotate-180' : ''}`} />
            </button>
            
            {langOpen && (
              <div className="absolute top-full mt-2 right-0 bg-white border rounded-2xl shadow-xl overflow-hidden min-w-[160px] animate-fade-in">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => {
                      setLanguage(lang.code as Language);
                      setLangOpen(false);
                    }}
                    className={`w-full text-left px-5 py-3 text-sm hover:bg-gray-50 transition-colors flex items-center justify-between ${
                      language === lang.code ? 'text-[#3d71ff] font-bold bg-blue-50' : 'text-gray-700'
                    }`}
                  >
                    {lang.name}
                    {language === lang.code && <div className="w-1.5 h-1.5 rounded-full bg-[#3d71ff]"></div>}
                  </button>
                ))}
              </div>
            )}
          </div>

          <a 
            href="tel:+923001234567" 
            className="bg-[#3d71ff] text-white px-6 py-2.5 rounded-full text-sm font-semibold hover:bg-[#2a5adb] transition-all shadow-lg shadow-[#3d71ff]/20 active:scale-95 whitespace-nowrap"
          >
            {t.callNow}
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-4 md:hidden">
            <button 
              onClick={() => {
                const codes: Language[] = ['en', 'sd', 'ur'];
                const currentIndex = codes.indexOf(language);
                const nextIndex = (currentIndex + 1) % codes.length;
                setLanguage(codes[nextIndex]);
              }}
              className="p-2 bg-gray-100 rounded-lg text-xs font-black"
            >
              {language.toUpperCase()}
            </button>
            <button 
              className="text-gray-900 p-2"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div 
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-t transition-all duration-300 overflow-hidden shadow-xl ${
          isOpen ? 'max-h-[80vh] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col p-6 gap-4 overflow-y-auto">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href}
              className="text-lg font-medium text-gray-800 hover:text-[#3d71ff] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
          
          <div className="grid grid-cols-3 gap-2 mt-4">
            {languages.map((lang) => (
                <button
                    key={lang.code}
                    onClick={() => {
                        setLanguage(lang.code as Language);
                        setIsOpen(false);
                    }}
                    className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        language === lang.code ? 'bg-[#3d71ff] text-white border-[#3d71ff]' : 'bg-gray-50 text-gray-600'
                    }`}
                >
                    {lang.name.split(' ')[0]}
                </button>
            ))}
          </div>

          <a 
            href="tel:+923001234567" 
            className="bg-[#3d71ff] text-white px-5 py-4 rounded-xl text-center font-semibold mt-4 shadow-lg active:scale-95"
            onClick={() => setIsOpen(false)}
          >
            {t.callNow}
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
