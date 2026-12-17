export const ADMISSIONS_DATA = {
  session: '2027–2028',
  eligibleGrades: 'Grades IV to XII (All-Girls Residential)',
  sessionStart: 'Early April each year',
  requiredDocuments: [
    'Copy of Birth Certificate',
    'Two recent passport-size colour photographs of the candidate',
    'Copy of Aadhar Card (or Passport for NRI / International applicants)',
    'Copy of previous examination mark sheets / progress reports',
  ],
  processSteps: [
    {
      step: '01',
      title: 'Online Registration & Documents',
      description:
        'Complete the official registration form via the school’s admissions portal along with the prescribed registration fee and required student documents.',
    },
    {
      step: '02',
      title: 'Academic Assessment',
      description:
        'Candidates are assessed on core competencies in English, Mathematics, and Science appropriate to the grade applied for.',
    },
    {
      step: '03',
      title: 'Student & Parent Interaction',
      description:
        'A structured interaction with the Admissions Panel evaluates aptitude, co-curricular interests, and alignment between family expectations and residential school life.',
    },
    {
      step: '04',
      title: 'Offer of Admission & Enrolment',
      description:
        'Merit-based admission offers are issued by the Admissions Committee. Enrolment is confirmed upon completion of admission formalities and term fee remittance.',
    },
  ],
  feesIndiaSaarc: {
    currency: 'INR (₹)',
    oneTime: [
      { label: 'Registration Fee (Non-refundable)', amount: '₹25,000' },
      { label: 'Admission Fee (One-time)', amount: '₹1,00,000' },
      { label: 'Caution Deposit (One-time, Refundable)', amount: '₹1,00,000' },
    ],
    terms: [
      {
        term: '1st Term (April – September)',
        schoolFee: '₹2,51,835',
        boardingFee: '₹3,11,535',
        imprest: '₹90,000',
      },
      {
        term: '2nd Term (October – March)',
        schoolFee: '₹2,51,835',
        boardingFee: '₹3,11,535',
        imprest: '₹90,000',
      },
    ],
    cambridgeAddon: 'CIE Curriculum (IGCSE) fee: ₹64,500 per term',
    imprestNote:
      'The Imprest deposit (₹90,000 per term, minimum balance ₹15,000) covers uniforms, books, stationery, club materials, MUN, IAYP, workshops, outings, pocket money/tuck shop, dry-cleaning, and escorted journeys.',
  },
  feesInternational: {
    currency: 'USD ($)',
    oneTime: [
      { label: 'Registration Fee (One-time)', amount: 'USD 750' },
      { label: 'Admission Fee (One-time)', amount: 'USD 2,000' },
      { label: 'Caution Deposit (Refundable)', amount: 'USD 2,500' },
    ],
    annual: [
      { label: 'Annual School Fees (April – March)', amount: 'USD 11,602' },
      { label: 'Annual Boarding Fee (April – March)', amount: 'USD 8,923' },
      { label: 'Imprest Account Deposit', amount: 'USD 1,800' },
    ],
    cambridgeAddon: 'CIE Curriculum (IGCSE) fee: USD 1,720',
  },
};
