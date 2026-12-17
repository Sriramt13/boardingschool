export interface LeaderProfile {
  id: string;
  name: string;
  role: string;
  category: 'Executive' | 'Academic & Pastoral';
  image: string;
  summary: string;
  highlights: string[];
}

export const LEADERSHIP_TEAM: LeaderProfile[] = [
  {
    id: 'amarjeet-juneja',
    name: 'Mr. Amarjeet Juneja',
    role: 'Founder & President',
    category: 'Executive',
    image: '/images/leadership/amarjeet-juneja.webp',
    summary:
      'Founder of Ecole Globale International Girls’ School (2012) under the Asian Educational Charitable Trust. His vision centres on giving every girl opportunities to discover her potential through academic rigour, sport, pastoral care, and character-building.',
    highlights: [
      'Established Ecole Globale in 2012 on a 40-acre Doon Valley estate',
      'Advocates holistic education blending IQ, EQ, environmental stewardship, and global exposure',
      'Leads continuous investment in faculty development and modern boarding infrastructure',
    ],
  },
  {
    id: 'puja-pant',
    name: 'Ms. Puja Pant',
    role: 'Principal',
    category: 'Executive',
    image: '/images/leadership/puja-pant.webp',
    summary:
      'An accomplished educator with over two decades of experience in leading Indian residential schools including The Scindia School and Vidya Devi Jindal School. Selected for the teacher exchange programme at Woodbridge School, UK.',
    highlights: [
      'Champions NEP-aligned, experiential, and art-integrated pedagogy',
      'Instrumental in strengthening house-wise pastoral systems and residential belonging',
      'Pioneered national student journalism platforms and adventure-based learning programmes',
    ],
  },
  {
    id: 'kanchan-khandke',
    name: 'Ms. Kanchan Khandke',
    role: 'Senior Educator & Former Principal',
    category: 'Executive',
    image: '/images/leadership/kanchan-khandke.webp',
    summary:
      'Three decades of leadership and teaching experience across Mayo College Girls’ School (Principal, 2013–2023), Welham Girls’ School, Indus International School, and National Defence Academy, Khadakwasla. Trained in IBDP and Cambridge CIE programmes.',
    highlights: [
      'M.A. (University of Pune), B.Ed. (Loreto College, Kolkata), UGC NET qualified',
      'International Diploma in Montessori Method (AMI, Holland)',
      'Dedicated mentor in debating, dramatics, and values-based leadership',
    ],
  },
  {
    id: 'sohni-juneja',
    name: 'Ms. Sohni Juneja',
    role: 'Head — Finishing School & Protocol',
    category: 'Academic & Pastoral',
    image: '/images/leadership/sohni-juneja.webp',
    summary:
      'NIFT Delhi graduate and recipient of the Times Woman Award 2023, leading Ecole Globale’s Finishing School curriculum in international protocol, communication, dining etiquette, and personal presence.',
    highlights: [
      'Designs practical etiquette workshops, formal dining experiences, and public speaking training',
    ],
  },
  {
    id: 'varun-kumar',
    name: 'Mr. Varun Kumar',
    role: 'Academic Head',
    category: 'Academic & Pastoral',
    image: '/images/leadership/varun-kumar.webp',
    summary:
      'Leads curriculum alignment, faculty mentoring, and assessment standards across CBSE and Cambridge academic programmes.',
    highlights: [
      'Oversees classroom innovation, Board readiness, and evening academic prep support',
    ],
  },
  {
    id: 'pooja-s-dixit',
    name: 'Ms. Pooja S. Dixit',
    role: 'Head of Pastoral Care',
    category: 'Academic & Pastoral',
    image: '/images/leadership/pooja-s-dixit.webp',
    summary:
      'Leads the six boarding houses under the principle of in loco parentis, coordinating Housemistresses, House Mothers, Matrons, and Sahayikas to ensure every girl feels safe, heard, and supported.',
    highlights: [
      'Works alongside the School Counsellor and Wellness team for holistic student wellbeing',
    ],
  },
  {
    id: 'nidhi-singh',
    name: 'Ms. Nidhi Singh',
    role: 'Head of Admissions',
    category: 'Academic & Pastoral',
    image: '/images/leadership/nidhi-singh.webp',
    summary:
      'Guides prospective families in India and overseas through campus tours, academic placement consultations, and the admissions assessment process.',
    highlights: [
      'Primary point of contact for parent enquiries and international student onboarding',
    ],
  },
  {
    id: 'toral-sharan',
    name: 'Ms. Toral Sharan',
    role: 'Career Counsellor',
    category: 'Academic & Pastoral',
    image: '/images/leadership/toral-sharan.webp',
    summary:
      'Directs the Career Counselling Cell, supporting students with subject choices, aptitude profiling, university shortlisting, SOPs, and global admissions.',
    highlights: [
      'Organises campus university fairs and direct admissions representative interactions',
    ],
  },
  {
    id: 'richa-joshi',
    name: 'Ms. Richa Joshi',
    role: 'Special Educator',
    category: 'Academic & Pastoral',
    image: '/images/leadership/richa-joshi.webp',
    summary:
      'Champions inclusive learning strategies and individualised academic support plans so every student learns with confidence.',
    highlights: [
      'Works closely with teachers and Dr. Iram Naz (Counsellor & Wellness Teacher)',
    ],
  },
  {
    id: 'shiv-lal-dogra',
    name: 'Mr. Shiv Lal Dogra',
    role: 'Sports Department Head',
    category: 'Academic & Pastoral',
    image: '/images/leadership/shiv-lal-dogra.webp',
    summary:
      'Directs Ecole Globale’s compulsory sports programme, morning physical conditioning, coaching pathways, and inter-school and national athletic representation.',
    highlights: [
      'Leads coaching across swimming, shooting, equestrian, squash, tennis, basketball, and football',
    ],
  },
  {
    id: 'virender-singh',
    name: 'Mr. Virender Singh',
    role: 'Outreach & Operations Manager',
    category: 'Academic & Pastoral',
    image: '/images/leadership/virender-singh.webp',
    summary:
      'Manages campus operations, residential logistics, escorted travel coordination, and institutional outreach.',
    highlights: [
      'Ensures seamless campus infrastructure maintenance and student travel safety',
    ],
  },
];
