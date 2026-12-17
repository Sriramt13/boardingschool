export interface FacilityItem {
  id: string;
  name: string;
  category: 'Academics' | 'Residential' | 'Sports' | 'Campus';
  summary: string;
  details: string;
  image: string;
  alt: string;
}

export const FACILITIES: FacilityItem[] = [
  {
    id: 'smart-classrooms',
    name: 'Technology-Enabled Classrooms',
    category: 'Academics',
    summary: 'Interactive smart boards, seminar layouts, and Wi-Fi-enabled learning spaces.',
    details:
      'Designed for inquiry-based discussion and collaborative group work, every classroom pairs natural Doon Valley light with modern audio-visual teaching tools.',
    image: '/images/academics/girls-boarding-school-classroom.webp',
    alt: 'Students engaged in an interactive classroom session at Ecole Globale Dehradun',
  },
  {
    id: 'science-innovation-labs',
    name: 'Science, IT & Innovation Laboratories',
    category: 'Academics',
    summary: 'Dedicated Physics, Chemistry, Biology, Computer Science, and Innovation labs.',
    details:
      'Equipped to CBSE and Cambridge International practical examination standards, enabling hands-on experimentation under faculty supervision.',
    image: '/images/campus/ecole-globale-campus-facilities.webp',
    alt: 'Academic and laboratory block surrounded by greenery at Ecole Globale',
  },
  {
    id: 'library',
    name: 'Expansive School Library',
    category: 'Academics',
    summary: 'Quiet study zones, academic reference collections, periodicals, and digital access.',
    details:
      'Supports independent research for Cambridge coursework, CBSE projects, literature appreciation, and Book Club seminars.',
    image: '/images/academics/ecole-globale-convocation.webp',
    alt: 'Academic excellence and library learning environment at Ecole Globale',
  },
  {
    id: 'boarding-houses',
    name: 'Six Age-Grouped Boarding Houses',
    category: 'Residential',
    summary: 'One junior house (Grades IV–VII) and five senior houses (Grades VIII–XII).',
    details:
      'Each house accommodates approximately 65 girls in spacious four-sharing rooms with laundry services, video-calling facilities, and a dedicated pastoral team.',
    image: '/images/boarding/ecole-globale-boarding-house.webp',
    alt: 'Students and pastoral staff in the residential boarding house at Ecole Globale',
  },
  {
    id: 'dining-hall',
    name: 'Central Dining Hall & Dietician-Planned Menu',
    category: 'Residential',
    summary: 'Nutritious Indian, Continental, and Chinese meals designed with a qualified dietician.',
    details:
      'Brings the residential community together for wholesome daily meals alongside supervised dining etiquette sessions and biweekly tuck.',
    image: '/images/boarding/ecole-globale-dining-hall.webp',
    alt: 'Spacious dining hall serving balanced meals at Ecole Globale',
  },
  {
    id: 'infirmary',
    name: '24/7 Health Care Centre & Infirmary',
    category: 'Residential',
    summary: 'Full-time resident doctor, qualified nursing team, isolation wing, and standby ambulance.',
    details:
      'Conducts periodic dental, eye, ENT, and skin screenings, maintains individual health records, and partners with a multi-speciality hospital in Dehradun.',
    image: '/images/boarding/ecole-globale-infirmary-care.webp',
    alt: 'On-campus health care centre and infirmary support at Ecole Globale',
  },
  {
    id: 'swimming-pool',
    name: 'Olympic-Size All-Weather Swimming Pool',
    category: 'Sports',
    summary: 'Competition-grade pool hosting inter-school, PPSA, and CBSE North Zone championships.',
    details:
      'Supervised by certified swimming coaches and lifeguards, training beginners and state/national medalists alike.',
    image: '/images/sports/ecole-globale-swimming-pool.webp',
    alt: 'Olympic-size swimming pool at Ecole Globale International Girls School',
  },
  {
    id: 'shooting-range',
    name: 'Professional Rifle & Pistol Shooting Range',
    category: 'Sports',
    summary: 'Dedicated precision shooting range producing state and national-level shooters.',
    details:
      'Guided by experienced marksmen and coaches, building calm focus, posture, and competitive discipline.',
    image: '/images/sports/ecole-globale-shooting-range.webp',
    alt: 'Students training at the Ecole Globale rifle and pistol shooting range',
  },
  {
    id: 'horse-riding',
    name: 'Equestrian Stables & Riding Arena',
    category: 'Sports',
    summary: 'On-campus stables and trained horses offering structured equestrian instruction.',
    details:
      'Equestrian training fosters balance, empathy, confidence, and outdoor poise under professional riding instructors.',
    image: '/images/sports/ecole-globale-horse-riding.webp',
    alt: 'Student participating in equestrian horse riding at Ecole Globale',
  },
  {
    id: 'courts-fields',
    name: 'Courts, Squash & Five Playing Fields',
    category: 'Sports',
    summary: 'Squash, Lawn Tennis, Basketball, Badminton, Football, Athletics, Martial Arts & Yoga.',
    details:
      'Every Ecolier selects two sports per year with morning physical conditioning and evening specialised coaching across extensive arenas.',
    image: '/images/sports/ecole-globale-tennis-courts.webp',
    alt: 'Outdoor courts and sports fields at Ecole Globale Dehradun',
  },
  {
    id: 'performing-arts',
    name: 'Auditorium, Amphitheatre & Arts Studios',
    category: 'Campus',
    summary: 'Dedicated spaces for music, classical & contemporary dance, theatre, pottery, and fine art.',
    details:
      'Showcased throughout the year at inter-house competitions, cultural evenings, and Founder’s Day celebrations.',
    image: '/images/events/performing-arts-stage.webp',
    alt: 'Performing arts and cultural showcase on stage at Ecole Globale',
  },
  {
    id: 'serene-campus',
    name: '40-Acre Eco-Campus, Lake & Clock Tower',
    category: 'Campus',
    summary: 'Landscaped gardens, tree-lined avenues, Buddha statue under the Banyan tree, and Meditation Centre.',
    details:
      'Enclosed by an 8-foot perimeter wall with concertina fencing, 24/7 male and female security guards, and strict visitor access up to the Clock Tower.',
    image: '/images/campus/ecole-globale-campus-architecture.webp',
    alt: 'Clock Tower and verdant 40-acre campus of Ecole Globale International Girls School',
  },
];

export const SPORTS_DISCIPLINES = [
  'Swimming (Olympic-size Pool)',
  'Rifle & Pistol Shooting',
  'Equestrian (Horse Riding)',
  'Basketball',
  'Lawn Tennis',
  'Squash',
  'Badminton',
  'Football',
  'Athletics',
  'Table Tennis',
  'Martial Arts (Karate)',
  'Pickleball',
  'Yoga & Zumba',
  'Chess',
];

export const CLUBS_LIST = [
  'Model United Nations (MUN)',
  'Debate & Literary Society',
  'Entrepreneurship Club',
  'Music (Vocal & Instrumental)',
  'Dance (Classical & Contemporary)',
  'Fine Arts & Canvas Painting',
  'Pottery & Ceramics',
  'Fashion Designing',
  'Photography & Multimedia',
  'Culinary Arts',
  'Poetry & Creative Writing',
  'Book Club',
  'Environment Club',
  'Community & Social Service',
  'Needlework',
];
