
import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';
import Logo from './Logo';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-400 py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="lg:col-span-1">
            <a href="#home" className="inline-block mb-6 group">
              <Logo variant="light" showTagline={true} />
            </a>
            <p className="mb-8 leading-relaxed text-sm">
              Professional mobile repairing center in Manahro. We provide reliable services for all smartphone brands with genuine parts and expert care.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#3d71ff] hover:text-white transition-all shadow-sm">
                <Facebook size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#3d71ff] hover:text-white transition-all shadow-sm">
                <Instagram size={20} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-[#3d71ff] hover:text-white transition-all shadow-sm">
                <Twitter size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Services</h4>
            <ul className="space-y-4">
              <li><a href="#services" className="hover:text-white transition-colors">Screen Replacement</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Battery Repair</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Software Fix</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Motherboard Repair</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6 text-lg">Contact</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-start gap-3">
                <span className="text-[#3d71ff] font-bold">Address:</span>
                <span>Main Bazaar, MMRSM Shop, Manahro, Sindh</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#3d71ff] font-bold">Phone:</span>
                <span>+92 300 1234567</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="text-[#3d71ff] font-bold">Email:</span>
                <span>info@mmrsm.pk</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-medium tracking-wide">
          <p>© {currentYear} Mansoor Mobile Repairing Shop Manahro. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
