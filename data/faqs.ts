export interface FaqItem {
  id: string;
  category: 'Admissions' | 'Academics' | 'Boarding & Safety' | 'Campus & Fees';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Admissions',
    question: 'Which grades are open for admission at Ecole Globale International Girls’ School?',
    answer:
      'Ecole Globale offers residential admission for girls from Grade IV to Grade XII. The academic session begins in April each year, and admissions are open to Indian nationals, NRI families, and international students.',
  },
  {
    id: 'faq-2',
    category: 'Academics',
    question: 'What academic curricula does Ecole Globale offer?',
    answer:
      'Ecole Globale offers two recognised curricula: the Central Board of Secondary Education (CBSE, Affiliation No. 3530348) from Grades IV to XII, and Cambridge Assessment International Education (IGCSE in Grades IX–X and AS & A Levels in Grades XI–XII).',
  },
  {
    id: 'faq-3',
    category: 'Admissions',
    question: 'What is the admission procedure and assessment format?',
    answer:
      'Families begin by completing registration with required documents (birth certificate, Aadhar/passport copy, recent photographs, and previous academic reports). Applicants then complete an assessment in English, Mathematics, and Science followed by an interaction with the admissions panel.',
  },
  {
    id: 'faq-4',
    category: 'Boarding & Safety',
    question: 'How is safety and student wellbeing ensured on campus?',
    answer:
      'The 40-acre campus is enclosed by an 8-foot perimeter wall with concertina fencing, 24/7 CCTV surveillance, and trained male and female security guards. Visitors are restricted to the Clock Tower, and no male staff enter boarding house premises. Inside each house, a female pastoral team—Housemistress, House Mother, Matron, and three Sahayikas—supports students round the clock.',
  },
  {
    id: 'faq-5',
    category: 'Boarding & Safety',
    question: 'How are the boarding houses structured by age group?',
    answer:
      'There are six boarding houses accommodating approximately 65 students each. One dedicated junior boarding house cares for younger students in Grades IV–VII, while five senior houses accommodate students from Grades VIII–XII in comfortable four-sharing rooms.',
  },
  {
    id: 'faq-6',
    category: 'Boarding & Safety',
    question: 'What medical and dining facilities are available on campus?',
    answer:
      'The campus houses a 24/7 Health Care Centre (Infirmary) staffed by a full-time resident doctor, qualified nurses, an isolation facility, and a standby ambulance, backed by a tie-up with a multi-speciality hospital. The Central Dining Hall serves balanced Indian, Continental, and Chinese menus planned with a qualified dietician.',
  },
  {
    id: 'faq-7',
    category: 'Campus & Fees',
    question: 'What sports and co-curricular facilities are included in student life?',
    answer:
      'Sport is compulsory at Ecole Globale. Facilities include an Olympic-size swimming pool, professional rifle and pistol shooting range, equestrian stables, squash and lawn tennis courts, basketball courts, five large playing fields, martial arts, yoga, and over 15 clubs including MUN, Debate, Entrepreneurship, Music, Dance, Pottery, and Photography.',
  },
  {
    id: 'faq-8',
    category: 'Campus & Fees',
    question: 'What is the fee structure for the 2027–28 academic session?',
    answer:
      'For India & SAARC students, one-time fees include Registration (₹25,000), Admission Fee (₹1,00,000), and refundable Caution Deposit (₹1,00,000). Term fees (two terms per year) are ₹2,51,835 for School Fee, ₹3,11,535 for Boarding Fee, and ₹90,000 Imprest deposit per term. Cambridge IGCSE carries an additional ₹64,500 per term. Separate USD schedules apply for international students.',
  },
  {
    id: 'faq-9',
    category: 'Admissions',
    question: 'Why do parents choose Dehradun for girls’ boarding education?',
    answer:
      'Known as the School Capital of India, Dehradun combines a pleasant Himalayan foothill climate, serene academic campuses away from urban congestion, strong pastoral traditions, and a heritage of independent residential schools that build confidence and lifelong friendships.',
  },
];
