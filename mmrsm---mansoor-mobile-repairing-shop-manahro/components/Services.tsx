
import React from 'react';
import { SERVICES, ICONS } from '../constants';
import ScrollReveal from './ScrollReveal';

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 md:py-32 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <ScrollReveal>
          <div className="text-center mb-16 md:mb-24">
            <h2 className="text-sm font-bold text-[#3d71ff] tracking-[0.2em] uppercase mb-4">Our Expertise</h2>
            <h3 className="text-3xl md:text-5xl font-bold text-gray-900">Premium Repair Services</h3>
          </div>
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {SERVICES.map((service, index) => (
            <ScrollReveal key={service.id} delay={index * 50} animation="fade-up">
              <div 
                className="card-hover group p-8 rounded-3xl border border-gray-100 bg-white h-full flex flex-col items-start"
              >
                <div className="mb-6 p-4 rounded-2xl bg-blue-50 text-[#3d71ff] group-hover:bg-[#3d71ff] group-hover:text-white group-hover:rotate-[360deg] transition-all duration-700">
                  {ICONS[service.icon]}
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-[#3d71ff] transition-colors">{service.title}</h4>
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

export default Services;