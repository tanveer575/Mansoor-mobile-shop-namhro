
import React from 'react';
import { ADVANTAGES, ICONS } from '../constants';
import ScrollReveal from './ScrollReveal';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-[#0f172a] text-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <ScrollReveal animation="fade-right">
              <h2 className="text-[#3d71ff] font-bold tracking-widest uppercase mb-4">Why Choose Us</h2>
              <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-tight">Setting the Standard for Excellence in Repair</h3>
              <p className="text-gray-400 text-lg mb-10 leading-relaxed">
                We understand how important your device is to your daily life. That's why we don't just fix phones; we provide peace of mind through reliable service and expert craftsmanship.
              </p>
            </ScrollReveal>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <ScrollReveal delay={200} animation="fade-up">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="bg-[#3d71ff] p-3 rounded-xl">
                    {ICONS.CheckCircle}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-white">Quality Guaranteed</h4>
                    <p className="text-sm text-gray-400">Premium parts for every fix.</p>
                  </div>
                </div>
              </ScrollReveal>
              <ScrollReveal delay={300} animation="fade-up">
                <div className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  <div className="bg-[#3d71ff] p-3 rounded-xl">
                    {ICONS.CheckCircle}
                  </div>
                  <div>
                    <h4 className="font-bold mb-1 text-white">Instant Estimates</h4>
                    <p className="text-sm text-gray-400">No hidden costs, upfront prices.</p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          <div className="space-y-6">
            {ADVANTAGES.map((advantage, index) => (
              <ScrollReveal 
                key={index} 
                delay={index * 100} 
                animation="fade-left"
              >
                <div 
                  className="flex items-center gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#3d71ff]/30 transition-all duration-300 group"
                >
                  <div className="text-[#3d71ff] flex-shrink-0 transition-transform group-hover:scale-125">
                     {ICONS.CheckCircle}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-1 text-white group-hover:text-[#3d71ff] transition-colors">{advantage.title}</h4>
                    <p className="text-gray-400 text-sm">{advantage.description}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
