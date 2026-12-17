export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  image: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'gunisha-arora',
    name: 'Gunisha Arora',
    role: 'Alumna — Architect & Entrepreneur, Mumbai',
    quote:
      'Ecole Globale has been the foundation of what I am as a person today. It taught me lessons important for academics and beyond—leadership, confidence, and sporting spirit. My inclination towards architecture was enhanced here with the support of my teachers, and I am now running my own architecture firm in Mumbai.',
    image: '/images/testimonials/gunisha-arora.webp',
  },
  {
    id: 'rajat-dang',
    name: 'Dr. Rajat Dang',
    role: 'Parent of Saisha Dang (Grade 7)',
    quote:
      'As parents, we were apprehensive about sending our daughter to a boarding school. After a year at Ecole, we are grateful to everyone for nurturing her love for learning. The dedication of the teachers and staff is commendable, and our daughter feels safe and supported.',
    image: '/images/testimonials/rajat-dang.webp',
  },
  {
    id: 'archana',
    name: 'Ms. Archana',
    role: 'Mother of Sharvi Sharma (Grade 10)',
    quote:
      'The school excels in nurturing students personally and academically. The philosophy of prioritising students’ needs is evident in every aspect—coupled with excellent facilities and encouraging extracurriculars that contribute to all-round development.',
    image: '/images/testimonials/archana.webp',
  },
  {
    id: 'zubia-munir-bari',
    name: 'Zubia & Munir Bari',
    role: 'Parents of Sara Bari (Grade 9)',
    quote:
      'The array of extracurricular activities and opportunities at Ecole Globale has helped our daughter discover passions and talents in ways we never imagined. Knowing she is thriving in such a nurturing and structured environment gives us immense peace of mind.',
    image: '/images/testimonials/sara-bari.webp',
  },
  {
    id: 'abdul-uzma-khan',
    name: 'Abdul & Uzma Khan',
    role: 'Parents of Izaariya Khan (Grade 5)',
    quote:
      'Choosing Ecole Globale was our best decision. My once-shy daughter has blossomed into a confident, enthusiastic learner. She excels in academics and activities, even winning a gold medal in swimming.',
    image: '/images/testimonials/izariya-khan.webp',
  },
  {
    id: 'ananya-pande',
    name: 'Ms. Ananya Pande',
    role: 'TGT Social Science & Housemistress',
    quote:
      'As a teacher and Housemistress at Ecole, every day brings the privilege of connecting with students, guiding them through challenges, and watching them grow into confident young women.',
    image: '/images/testimonials/ananya-pande.webp',
  },
];
