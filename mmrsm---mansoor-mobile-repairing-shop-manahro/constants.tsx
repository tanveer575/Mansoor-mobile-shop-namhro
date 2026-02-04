
import React from 'react';
import { 
  Smartphone, 
  Battery, 
  Zap, 
  Code, 
  Droplets, 
  Skull, 
  Headphones, 
  ShoppingBag,
  CheckCircle,
  Clock,
  Settings,
  ShieldCheck,
  Users
} from 'lucide-react';
import { Service, Testimonial, Advantage } from './types';

export const PRIMARY_COLOR = '#3d71ff';

export const SERVICES: Service[] = [
  {
    id: '1',
    title: 'Screen Replacement',
    description: 'Cracked or bleeding screen? We provide high-quality display replacements for all major smartphone brands.',
    icon: 'Smartphone'
  },
  {
    id: '2',
    title: 'Battery Replacement',
    description: 'Fast draining or bulging battery? Get a genuine replacement with a warranty for long-lasting performance.',
    icon: 'Battery'
  },
  {
    id: '3',
    title: 'Charging Port Repair',
    description: 'Is your phone not charging? We fix loose or damaged charging ports using precision soldering tools.',
    icon: 'Zap'
  },
  {
    id: '4',
    title: 'Software Flashing',
    description: 'Stuck on logo or forgotten pattern? We perform clean software flashing and FRP bypass services.',
    icon: 'Code'
  },
  {
    id: '5',
    title: 'Water Damage Repair',
    description: 'Accidental spill? Bring your phone in for ultrasonic cleaning and professional moisture treatment.',
    icon: 'Droplets'
  },
  {
    id: '6',
    title: 'Dead Phone Repair',
    description: 'Phone wont turn on? Our expert technicians diagnose and repair complex motherboard issues.',
    icon: 'Skull'
  },
  {
    id: '7',
    title: 'Mobile Accessories',
    description: 'We stock a wide range of premium cases, screen protectors, chargers, and headphones.',
    icon: 'Headphones'
  },
  {
    id: '8',
    title: 'Used Mobiles Sale/Purchase',
    description: 'Looking to upgrade? We buy and sell certified pre-owned smartphones at competitive prices.',
    icon: 'ShoppingBag'
  }
];

export const ADVANTAGES: Advantage[] = [
  {
    title: 'Affordable Prices',
    description: 'Top-quality repair services that dont break the bank.'
  },
  {
    title: 'Expert Technicians',
    description: 'Years of experience in handling complex micro-repairs.'
  },
  {
    title: 'Quick Service',
    description: 'Most repairs like screens and batteries done within 1 hour.'
  },
  {
    title: 'Genuine Parts',
    description: 'We only use original or high-quality certified components.'
  },
  {
    title: '100+ Happy Customers',
    description: 'A growing community of satisfied clients in Manahro.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    role: 'Local Resident',
    comment: 'MMRSM fixed my Samsung screen in less than an hour. The quality is amazing and the price was very fair compared to others.',
    rating: 5
  },
  {
    id: '2',
    name: 'Sajid Mehmood',
    role: 'Business Owner',
    comment: 'Best shop in Manahro for software issues. They recovered my data and flashed the latest firmware perfectly. Highly recommended!',
    rating: 5
  },
  {
    id: '3',
    name: 'Zohaib Ali',
    role: 'Student',
    comment: 'My phone fell in water and stopped working. Mansoor bhai cleaned it and fixed the motherboard. Saved me from buying a new one!',
    rating: 5
  },
  {
    id: '4',
    name: 'Imran Jamali',
    role: 'Teacher',
    comment: 'Excellent battery replacement service. My iPhone used to die in 2 hours, now it lasts the whole day. Genuine parts indeed.',
    rating: 5
  },
  {
    id: '5',
    name: 'Bilal Shah',
    role: 'Shopkeeper',
    comment: 'The charging port of my Vivo phone was loose. They replaced it instantly with precision. Very professional behavior.',
    rating: 5
  },
  {
    id: '6',
    name: 'Mustafa Rajpar',
    role: 'Farmer',
    comment: 'I brought a dead Oppo phone that no one else could fix. MMRSM repaired it within 2 days. Truly expert technicians.',
    rating: 5
  },
  {
    id: '7',
    name: 'Asad Ullah',
    role: 'Freelancer',
    comment: 'Bought a used Google Pixel from here. The condition was exactly as described and the price was unbeatable in Manahro.',
    rating: 5
  },
  {
    id: '8',
    name: 'Fahad Memon',
    role: 'Customer',
    comment: 'Great collection of mobile accessories. The tempered glass and back cover I bought are of premium quality.',
    rating: 5
  },
  {
    id: '9',
    name: 'Naveed Ahmed',
    role: 'Local Resident',
    comment: 'Very quick service for my Infinix phone software update. They are very honest about what needs to be fixed.',
    rating: 5
  },
  {
    id: '10',
    name: 'Junaid Ali',
    role: 'Banker',
    comment: 'Professionalism at its best. They keep the workspace clean and handle the devices with great care. Best repair shop in the area.',
    rating: 5
  }
];

export const ICONS: Record<string, React.ReactNode> = {
  Smartphone: <Smartphone className="w-8 h-8" />,
  Battery: <Battery className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Code: <Code className="w-8 h-8" />,
  Droplets: <Droplets className="w-8 h-8" />,
  Skull: <Skull className="w-8 h-8" />,
  Headphones: <Headphones className="w-8 h-8" />,
  ShoppingBag: <ShoppingBag className="w-8 h-8" />,
  CheckCircle: <CheckCircle className="w-6 h-6 text-[#3d71ff]" />,
  Clock: <Clock className="w-6 h-6" />,
  Settings: <Settings className="w-6 h-6" />,
  ShieldCheck: <ShieldCheck className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />
};
