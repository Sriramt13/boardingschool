export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
}

export const MAIN_NAV: NavItem[] = [
  {
    label: 'About Us',
    href: '/about',
    children: [
      { label: 'About the School', href: '/about', description: 'Our 40-acre Doon Valley campus & legacy since 2012' },
      { label: 'School Leadership', href: '/about/leadership', description: 'President, Principal & academic leadership team' },
      { label: 'Vision & Mission', href: '/about/vision-mission', description: 'Empowering young women with IQ, EQ & character' },
      { label: 'Awards & Achievements', href: '/achievements', description: 'EWISR #1 ranking, national & global laurels' },
      { label: 'Alumni (Ecoliers)', href: '/alumni', description: 'Global university pathways & notable alumnae' },
    ],
  },
  {
    label: 'Academics',
    href: '/academics',
    children: [
      { label: 'Academic Overview', href: '/academics', description: 'Pedagogy, mentorship & Winter Study Camp' },
      { label: 'CBSE Curriculum', href: '/academics/cbse', description: 'Classes IV to XII national framework' },
      { label: 'Cambridge Curriculum', href: '/academics/cambridge', description: 'IGCSE (IX–X) & AS/A Levels (XI–XII)' },
      { label: 'Academic Results', href: '/academics/results', description: 'Verified Board & CIE examination outcomes' },
      { label: 'Global Exposure', href: '/internationalism', description: 'MUN at Yale & Harvard, exchanges & diversity' },
    ],
  },
  {
    label: 'Boarding Life',
    href: '/boarding-life',
    children: [
      { label: 'Boarding Experience', href: '/boarding-life', description: 'Life across six age-grouped boarding houses' },
      { label: 'Pastoral Care', href: '/boarding-life/pastoral-care', description: '24/7 mentorship, dining hall & infirmary care' },
      { label: 'Safety & Wellbeing', href: '/boarding-life/safety-wellbeing', description: 'Perimeter security, CCTV & female supervision' },
      { label: 'Boarding Schools Guide', href: '/boarding-schools-in-dehradun', description: 'Parent resource on Dehradun boarding schools' },
    ],
  },
  {
    label: 'Campus',
    href: '/campus',
    children: [
      { label: 'Campus & Infrastructure', href: '/campus', description: 'Architecture, lakes, Clock Tower & spaces' },
      { label: 'Campus Facilities', href: '/campus/facilities', description: 'Labs, library, auditorium, pool & stables' },
      { label: 'Photo Gallery', href: '/gallery', description: 'Explore campus, sports, academics & life' },
    ],
  },
  {
    label: 'Admissions',
    href: '/admissions',
    children: [
      { label: 'Admissions Overview', href: '/admissions', description: 'Eligibility for Grades IV–XII & key timelines' },
      { label: 'Admission Process', href: '/admissions/process', description: 'Registration, assessment & interaction steps' },
      { label: 'Fee Structure', href: '/admissions/fee-structure', description: '2027–28 India/SAARC & International fee schedule' },
      { label: 'Admission Enquiry', href: '/admissions/enquiry', description: 'Submit an enquiry or book a campus tour' },
      { label: 'FAQs', href: '/faq', description: 'Answers to common parent & boarding questions' },
    ],
  },
  {
    label: 'Student Life',
    href: '/student-life',
    children: [
      { label: 'Student Life & Clubs', href: '/student-life', description: '15+ clubs, Finishing School & daily rhythm' },
      { label: 'Sports & Physical Education', href: '/sports', description: 'Olympic pool, shooting, equestrian & courts' },
      { label: 'Global Exposure', href: '/internationalism', description: 'International student community & MUNs' },
    ],
  },
  {
    label: 'News & Blog',
    href: '/blog',
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export const FOOTER_COLUMNS = {
  about: [
    { label: 'About the School', href: '/about' },
    { label: 'School Leadership', href: '/about/leadership' },
    { label: 'Vision & Mission', href: '/about/vision-mission' },
    { label: 'Awards & Achievements', href: '/achievements' },
    { label: 'Alumni Network', href: '/alumni' },
    { label: 'Photo Gallery', href: '/gallery' },
  ],
  academics: [
    { label: 'Academic Overview', href: '/academics' },
    { label: 'CBSE Curriculum', href: '/academics/cbse' },
    { label: 'Cambridge (IGCSE & A Level)', href: '/academics/cambridge' },
    { label: 'Academic Results', href: '/academics/results' },
    { label: 'Global Exposure', href: '/internationalism' },
    { label: 'Sports & Physical Education', href: '/sports' },
  ],
  boardingAdmissions: [
    { label: 'Admissions Overview', href: '/admissions' },
    { label: 'Admission Process', href: '/admissions/process' },
    { label: 'Fee Structure 2027–28', href: '/admissions/fee-structure' },
    { label: 'Admission Enquiry', href: '/admissions/enquiry' },
    { label: 'Boarding Experience', href: '/boarding-life' },
    { label: 'Pastoral Care & Infirmary', href: '/boarding-life/pastoral-care' },
    { label: 'Safety & Wellbeing', href: '/boarding-life/safety-wellbeing' },
    { label: 'Boarding Schools in Dehradun', href: '/boarding-schools-in-dehradun' },
  ],
};
