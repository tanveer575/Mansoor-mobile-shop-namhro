
import React, { useState } from 'react';
import { X, Maximize2, Camera } from 'lucide-react';
import ScrollReveal from './ScrollReveal';
import { useLanguage } from '../LanguageContext';
import { translations } from '../translations';

interface GalleryImage {
  id: number;
  url: string;
  titleKey: string;
  categoryKey: string;
}

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const { language, dir } = useLanguage();
  const t = translations[language].gallery;

  const images: GalleryImage[] = [
    {
      id: 1,
      url: 'https://images.unsplash.com/photo-1591799264318-7e6ef8ddb7ea?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i1',
      categoryKey: 'screen'
    },
    {
      id: 2,
      url: 'https://images.unsplash.com/photo-1544006659-f0b21f04cb1d?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i2',
      categoryKey: 'hardware'
    },
    {
      id: 3,
      url: 'https://images.unsplash.com/photo-1620283085439-39620a1e21c4?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i3',
      categoryKey: 'battery'
    },
    {
      id: 4,
      url: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i4',
      categoryKey: 'tools'
    },
    {
      id: 5,
      url: 'https://images.unsplash.com/photo-1601524909162-cd87252be8ea?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i5',
      categoryKey: 'charging'
    },
    {
      id: 6,
      url: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i6',
      categoryKey: 'software'
    },
    {
      id: 7,
      url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i7',
      categoryKey: 'finished'
    },
    {
      id: 8,
      url: 'https://images.unsplash.com/photo-1550009158-9ebf69173e03?q=80&w=800&auto=format&fit=crop',
      titleKey: 'i8',
      categoryKey: 'analysis'
    }
  ];

  const getTranslatedTitle = (key: string) => (t.items as any)[key] || '';
  const getTranslatedCategory = (key: string) => (t.categories as any)[key] || '';

  return (
    <section id="gallery" className="py-20 md:py-32 bg-[#f9f9f9] overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="flex flex-col items-center text-center mb-16 md:mb-24">
            <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.2em] uppercase mb-4">{t.subtitle}</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">{t.title}</h3>
            <p className="text-gray-500 max-w-2xl text-lg leading-relaxed">
              {t.desc}
            </p>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {images.map((img, idx) => (
            <ScrollReveal key={img.id} delay={idx * 50} animation="fade-up">
              <div 
                className="group relative h-80 rounded-[2.5rem] overflow-hidden cursor-pointer bg-white border border-gray-100 shadow-sm"
                onClick={() => setSelectedImage(img)}
              >
                <img 
                  src={img.url} 
                  alt={getTranslatedTitle(img.titleKey)}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className={`absolute inset-0 bg-gradient-to-t from-gray-900/90 via-gray-900/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-8 ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                  <span className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-2">
                    {getTranslatedCategory(img.categoryKey)}
                  </span>
                  <h4 className="text-white font-bold text-xl leading-tight">
                    {getTranslatedTitle(img.titleKey)}
                  </h4>
                  <div className={`mt-4 w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center text-white border border-white/20 hover:bg-[#3d71ff] transition-all duration-300 ${dir === 'rtl' ? 'mr-0' : 'ml-0'}`}>
                    <Maximize2 size={20} />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={400}>
          <div className="mt-16 flex justify-center">
            <div className="inline-flex items-center gap-4 bg-white px-8 py-4 rounded-3xl shadow-xl shadow-blue-900/5 border border-gray-100 hover:border-[#3d71ff]/30 transition-all">
               <Camera size={22} className="text-[#3d71ff]" />
               <span className="text-gray-700 font-bold">{t.follow}</span>
            </div>
          </div>
        </ScrollReveal>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-[100] bg-gray-900/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 animate-fade-in cursor-zoom-out"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white bg-white/5 border border-white/10 p-4 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all z-[110] active:scale-90"
            onClick={(e) => {
              e.stopPropagation();
              setSelectedImage(null);
            }}
          >
            <X size={28} />
          </button>
          
          <div 
            className="relative max-w-6xl w-full max-h-[85vh] flex flex-col items-center cursor-default"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative group w-full flex justify-center">
              <img 
                src={selectedImage.url} 
                alt={getTranslatedTitle(selectedImage.titleKey)}
                className="max-w-full max-h-[75vh] object-contain rounded-[3rem] shadow-2xl animate-zoom-in border-4 border-white/5"
              />
              <div className={`absolute bottom-8 left-8 right-8 bg-black/40 backdrop-blur-2xl p-6 rounded-3xl border border-white/10 text-white animate-fade-up ${dir === 'rtl' ? 'text-right' : 'text-left'}`}>
                <p className="text-blue-400 text-sm font-bold uppercase tracking-[0.2em] mb-1">
                  {getTranslatedCategory(selectedImage.categoryKey)}
                </p>
                <h4 className="text-2xl md:text-3xl font-black">
                  {getTranslatedTitle(selectedImage.titleKey)}
                </h4>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes zoom-in {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }
        .animate-fade-in {
          animation: fade-in 0.3s ease-out forwards;
        }
        .animate-fade-up {
          animation: fade-up 0.5s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
        .animate-zoom-in {
          animation: zoom-in 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </section>
  );
};

export default Gallery;
