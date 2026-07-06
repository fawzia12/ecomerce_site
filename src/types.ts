export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface ProcessStep {
  id: string;
  title: string;
  description: string;
  stepNumber: string;
}

export interface FAQ {
  question: string;
  answer: string;
}
