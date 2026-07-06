import { Service, PortfolioItem, Testimonial, ProcessStep, FAQ } from './types';

export const COMPANY_INFO = {
  name: 'Saif Interior',
  address: 'Mirza Bhuiya Super Market, 1st Floor, H/N-9, Main Road, Dhaka 1236',
  phone: '+8801911962010',
  email: 'info@saifinterior.com',
  mapsLink: 'https://www.google.com/maps/place/Saif+Interior/@23.7018323,90.4489502,17z/data=!3m1!4b1!4m6!3m5!1s0x3755b7f637ea9153:0x3dd5cc0665ed3564!8m2!3d23.7018323!4d90.4515251!16s%2Fg%2F11pbygz4s9'
};

export const SERVICES: Service[] = [
  {
    id: 's1',
    title: 'Residential Design',
    description: 'Bespoke interior solutions for modern homes, creating spaces that reflect your lifestyle and personality.',
    iconName: 'Home'
  },
  {
    id: 's2',
    title: 'Commercial Spaces',
    description: 'Strategic design for offices, retail stores, and restaurants that enhance productivity and customer experience.',
    iconName: 'Building2'
  },
  {
    id: 's3',
    title: 'Custom Furniture',
    description: 'Handcrafted, premium furniture pieces designed specifically to fit your space and aesthetic preferences.',
    iconName: 'Sofa'
  },
  {
    id: 's4',
    title: 'Turnkey Execution',
    description: 'End-to-end project management from concept to final handover, ensuring quality and timely delivery.',
    iconName: 'Wrench'
  }
];

export const PORTFOLIO: PortfolioItem[] = [
  {
    id: 'p1',
    title: 'Modern Minimalist Apartment',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p2',
    title: 'Luxury Corporate Office',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p3',
    title: 'Boutique Hotel Lobby',
    category: 'Hospitality',
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p4',
    title: 'Contemporary Kitchen',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745a872f?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p5',
    title: 'Executive Boardroom',
    category: 'Commercial',
    image: 'https://images.unsplash.com/photo-1505409859467-3a796fd5798e?auto=format&fit=crop&q=80&w=1200'
  },
  {
    id: 'p6',
    title: 'Cozy Master Bedroom',
    category: 'Residential',
    image: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?auto=format&fit=crop&q=80&w=1200'
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    id: 'pr1',
    stepNumber: '01',
    title: 'Consultation',
    description: 'Initial meeting to understand your vision, requirements, timeline, and budget.'
  },
  {
    id: 'pr2',
    stepNumber: '02',
    title: 'Concept Design',
    description: 'Developing mood boards, layout plans, and 3D visualizations for your approval.'
  },
  {
    id: 'pr3',
    stepNumber: '03',
    title: 'Detailed Planning',
    description: 'Material selection, technical drawings, and final budget estimation.'
  },
  {
    id: 'pr4',
    stepNumber: '04',
    title: 'Execution & Handover',
    description: 'Project construction, regular updates, quality checks, and final styling.'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ahmed Reza',
    role: 'Homeowner',
    text: 'Saif Interior transformed our empty apartment into a warm, luxurious home. Their attention to detail and professionalism are unmatched in Dhaka.',
    rating: 5
  },
  {
    id: 't2',
    name: 'Sarah Khan',
    role: 'Business Owner',
    text: 'We hired them for our corporate office renovation. They delivered exactly what was promised, on time, and within budget. Highly recommended!',
    rating: 5
  },
  {
    id: 't3',
    name: 'Mahmudul Hasan',
    role: 'Real Estate Investor',
    text: 'Exceptional craftsmanship and a great eye for design. They know how to balance aesthetics with functionality perfectly.',
    rating: 5
  }
];

export const FAQS: FAQ[] = [
  {
    question: 'Do you provide services outside Dhaka?',
    answer: 'Currently, our primary focus is within Dhaka and its surrounding areas to ensure the highest quality of supervision and execution. However, for large-scale projects, we are open to discussing opportunities outside Dhaka.'
  },
  {
    question: 'How do you charge for your services?',
    answer: 'We offer flexible pricing models including turnkey solutions (design + execution) and design-only consultancy. A detailed quotation is provided after the initial consultation and site visit.'
  },
  {
    question: 'How long does a typical residential project take?',
    answer: 'A standard 3-bedroom apartment interior usually takes between 45 to 60 days from final design approval, depending on the complexity of custom woodwork and material availability.'
  },
  {
    question: 'Do you provide 3D designs before starting the work?',
    answer: 'Yes, we provide highly realistic 3D renderings of all primary spaces so you can visualize the final result before any construction begins.'
  }
];
