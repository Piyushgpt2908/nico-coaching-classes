export type ResultCategorySlug = '1-9' | 'ssc' | 'hsc' | 'neet' | 'jee' | 'bcom' | 'ca';

export interface SubjectMark {
  subject: string;
  marksObtained: number;
  maxMarks: number;
}

export interface StudentResultEntry {
  id: string;
  categorySlug: ResultCategorySlug;
  year: number;
  studentName: string;
  initials: string;
  photoUrl: string | null;
  percentage: number;
  scoreLabel: string;
  institutionName: string;
  standardOrStream: string;
  subjectMarks: SubjectMark[];
  isDemo: true;
}

export interface ResultCategoryBlock {
  slug: ResultCategorySlug;
  code: '1-9' | 'SSC' | 'HSC' | 'NEET' | 'JEE' | 'BCOM' | 'CA';
  title: string;
  shortDesc: string;
  institutionFieldLabel: string;
  currentYear: number;
  seoTitle: string;
  seoDescription: string;
}

export const CURRENT_RESULT_YEAR = 2026;

export const RESULT_YEARS: number[] = Array.from(
  { length: 2026 - 2015 + 1 },
  (_, index) => 2026 - index,
);

export const resultCategoryBlocks: ResultCategoryBlock[] = [
  {
    slug: '1-9',
    code: '1-9',
    title: 'Classes 1st–9th',
    shortDesc: 'School exam achievers scoring 75%–100%',
    institutionFieldLabel: 'School Name',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'Classes 1–9 Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'Classes 1st to 9th results (75%–100% bracket) from 2015 to 2026 with school names and subject-wise marks.',
  },
  {
    slug: 'ssc',
    code: 'SSC',
    title: 'SSC (Class 10th)',
    shortDesc: 'SSC Board 75%–100% scorers & subject marks',
    institutionFieldLabel: 'School Name',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'SSC Class 10th Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'SSC Class 10th board results (75%–100% bracket) from 2015 to 2026 with school names and subject-wise marks.',
  },
  {
    slug: 'hsc',
    code: 'HSC',
    title: 'HSC (11th–12th)',
    shortDesc: 'HSC Science & Commerce 75%–100% achievers',
    institutionFieldLabel: 'Junior College Name',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'HSC 11th–12th Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'HSC Science and Commerce results (75%–100% bracket) from 2015 to 2026 with junior college names and subject-wise marks.',
  },
  {
    slug: 'neet',
    code: 'NEET',
    title: 'NEET Medical',
    shortDesc: 'NEET 75%–100% score bracket & PCB breakdown',
    institutionFieldLabel: 'Junior College / School',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'NEET Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'NEET results (75%–100% bracket) from 2015 to 2026 with Biology, Chemistry, and Physics marks.',
  },
  {
    slug: 'jee',
    code: 'JEE',
    title: 'JEE Engineering',
    shortDesc: 'JEE 75%–100% score bracket & PCM breakdown',
    institutionFieldLabel: 'Junior College / School',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'JEE Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'JEE results (75%–100% bracket) from 2015 to 2026 with Physics, Chemistry, and Mathematics marks.',
  },
  {
    slug: 'bcom',
    code: 'BCOM',
    title: 'B.Com (Bachelor’s)',
    shortDesc: 'FY / SY / TY B.Com 75%–100% semester scorers',
    institutionFieldLabel: 'Degree College Name',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'B.Com Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'B.Com results (75%–100% bracket) from 2015 to 2026 with college names and subject-wise marks.',
  },
  {
    slug: 'ca',
    code: 'CA',
    title: 'CA (Foundation & Inter)',
    shortDesc: 'CA 75%–100% score bracket & paper-wise marks',
    institutionFieldLabel: 'College / Attempt Level',
    currentYear: CURRENT_RESULT_YEAR,
    seoTitle: 'CA Results (75%–100%) | Nico Coaching Classes Thane',
    seoDescription:
      'CA Foundation and Intermediate results (75%–100% bracket) from 2015 to 2026 with paper-wise marks.',
  },
];

export const studentResultsData: StudentResultEntry[] = [
  // 1-9 Demo Entries (2026)
  {
    id: 'demo-1-9-1',
    categorySlug: '1-9',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample Student 01 (Demo)',
    initials: 'S1',
    photoUrl: null,
    percentage: 93.5,
    scoreLabel: '93.5% (Demo)',
    institutionName: '[Demo School Name, Thane]',
    standardOrStream: 'Class 8th',
    subjectMarks: [
      { subject: 'Mathematics', marksObtained: 96, maxMarks: 100 },
      { subject: 'Science', marksObtained: 94, maxMarks: 100 },
      { subject: 'English', marksObtained: 91, maxMarks: 100 },
      { subject: 'Social Studies', marksObtained: 93, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-1-9-2',
    categorySlug: '1-9',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample Student 02 (Demo)',
    initials: 'S2',
    photoUrl: null,
    percentage: 86.2,
    scoreLabel: '86.2% (Demo)',
    institutionName: '[Demo School Name, Thane]',
    standardOrStream: 'Class 9th',
    subjectMarks: [
      { subject: 'Mathematics', marksObtained: 89, maxMarks: 100 },
      { subject: 'Science', marksObtained: 87, maxMarks: 100 },
      { subject: 'English', marksObtained: 84, maxMarks: 100 },
      { subject: 'Social Studies', marksObtained: 85, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-1-9-3',
    categorySlug: '1-9',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample Student 03 (Demo)',
    initials: 'S3',
    photoUrl: null,
    percentage: 78.0,
    scoreLabel: '78.0% (Demo)',
    institutionName: '[Demo School Name, Thane]',
    standardOrStream: 'Class 7th',
    subjectMarks: [
      { subject: 'Mathematics', marksObtained: 80, maxMarks: 100 },
      { subject: 'Science', marksObtained: 79, maxMarks: 100 },
      { subject: 'English', marksObtained: 76, maxMarks: 100 },
      { subject: 'Social Studies', marksObtained: 77, maxMarks: 100 },
    ],
    isDemo: true,
  },

  // SSC Demo Entries (2026)
  {
    id: 'demo-ssc-1',
    categorySlug: 'ssc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample SSC Student 01 (Demo)',
    initials: 'SS',
    photoUrl: null,
    percentage: 95.4,
    scoreLabel: '95.4% (Demo)',
    institutionName: '[Demo High School, Thane]',
    standardOrStream: 'Class 10th SSC Board',
    subjectMarks: [
      { subject: 'Maths (Alg & Geo)', marksObtained: 98, maxMarks: 100 },
      { subject: 'Science I & II', marksObtained: 96, maxMarks: 100 },
      { subject: 'English', marksObtained: 92, maxMarks: 100 },
      { subject: 'Hindi / Marathi', marksObtained: 94, maxMarks: 100 },
      { subject: 'Social Sciences', marksObtained: 97, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-ssc-2',
    categorySlug: 'ssc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample SSC Student 02 (Demo)',
    initials: 'ST',
    photoUrl: null,
    percentage: 87.8,
    scoreLabel: '87.8% (Demo)',
    institutionName: '[Demo High School, Thane]',
    standardOrStream: 'Class 10th SSC Board',
    subjectMarks: [
      { subject: 'Maths (Alg & Geo)', marksObtained: 91, maxMarks: 100 },
      { subject: 'Science I & II', marksObtained: 89, maxMarks: 100 },
      { subject: 'English', marksObtained: 85, maxMarks: 100 },
      { subject: 'Hindi / Marathi', marksObtained: 86, maxMarks: 100 },
      { subject: 'Social Sciences', marksObtained: 88, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-ssc-3',
    categorySlug: 'ssc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample SSC Student 03 (Demo)',
    initials: 'SU',
    photoUrl: null,
    percentage: 77.6,
    scoreLabel: '77.6% (Demo)',
    institutionName: '[Demo High School, Thane]',
    standardOrStream: 'Class 10th SSC Board',
    subjectMarks: [
      { subject: 'Maths (Alg & Geo)', marksObtained: 81, maxMarks: 100 },
      { subject: 'Science I & II', marksObtained: 79, maxMarks: 100 },
      { subject: 'English', marksObtained: 75, maxMarks: 100 },
      { subject: 'Hindi / Marathi', marksObtained: 76, maxMarks: 100 },
      { subject: 'Social Sciences', marksObtained: 77, maxMarks: 100 },
    ],
    isDemo: true,
  },

  // HSC Demo Entries (2026)
  {
    id: 'demo-hsc-1',
    categorySlug: 'hsc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample HSC Science 01 (Demo)',
    initials: 'HS',
    photoUrl: null,
    percentage: 91.6,
    scoreLabel: '91.6% (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'Class 12th HSC Science',
    subjectMarks: [
      { subject: 'Physics', marksObtained: 92, maxMarks: 100 },
      { subject: 'Chemistry', marksObtained: 91, maxMarks: 100 },
      { subject: 'Mathematics', marksObtained: 95, maxMarks: 100 },
      { subject: 'English', marksObtained: 88, maxMarks: 100 },
      { subject: 'Computer / IT', marksObtained: 92, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-hsc-2',
    categorySlug: 'hsc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample HSC Commerce 02 (Demo)',
    initials: 'HC',
    photoUrl: null,
    percentage: 84.5,
    scoreLabel: '84.5% (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'Class 12th HSC Commerce',
    subjectMarks: [
      { subject: 'BK & Accountancy', marksObtained: 91, maxMarks: 100 },
      { subject: 'Economics', marksObtained: 85, maxMarks: 100 },
      { subject: 'OCM', marksObtained: 84, maxMarks: 100 },
      { subject: 'Secretarial Practice', marksObtained: 82, maxMarks: 100 },
      { subject: 'English', marksObtained: 80, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-hsc-3',
    categorySlug: 'hsc',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample HSC Student 03 (Demo)',
    initials: 'HR',
    photoUrl: null,
    percentage: 76.8,
    scoreLabel: '76.8% (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'Class 12th HSC Science',
    subjectMarks: [
      { subject: 'Physics', marksObtained: 77, maxMarks: 100 },
      { subject: 'Chemistry', marksObtained: 76, maxMarks: 100 },
      { subject: 'Biology', marksObtained: 80, maxMarks: 100 },
      { subject: 'English', marksObtained: 74, maxMarks: 100 },
    ],
    isDemo: true,
  },

  // NEET Demo Entries (2026)
  {
    id: 'demo-neet-1',
    categorySlug: 'neet',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample NEET Aspirant 01 (Demo)',
    initials: 'N1',
    photoUrl: null,
    percentage: 91.0,
    scoreLabel: '91.0% · 655/720 (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'NEET-UG (PCB)',
    subjectMarks: [
      { subject: 'Biology', marksObtained: 340, maxMarks: 360 },
      { subject: 'Chemistry', marksObtained: 160, maxMarks: 180 },
      { subject: 'Physics', marksObtained: 155, maxMarks: 180 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-neet-2',
    categorySlug: 'neet',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample NEET Aspirant 02 (Demo)',
    initials: 'N2',
    photoUrl: null,
    percentage: 79.2,
    scoreLabel: '79.2% · 570/720 (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'NEET-UG (PCB)',
    subjectMarks: [
      { subject: 'Biology', marksObtained: 305, maxMarks: 360 },
      { subject: 'Chemistry', marksObtained: 138, maxMarks: 180 },
      { subject: 'Physics', marksObtained: 127, maxMarks: 180 },
    ],
    isDemo: true,
  },

  // JEE Demo Entries (2026)
  {
    id: 'demo-jee-1',
    categorySlug: 'jee',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample JEE Aspirant 01 (Demo)',
    initials: 'J1',
    photoUrl: null,
    percentage: 92.3,
    scoreLabel: '92.3% · 277/300 (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'JEE Main (PCM)',
    subjectMarks: [
      { subject: 'Mathematics', marksObtained: 94, maxMarks: 100 },
      { subject: 'Physics', marksObtained: 92, maxMarks: 100 },
      { subject: 'Chemistry', marksObtained: 91, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-jee-2',
    categorySlug: 'jee',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample JEE Aspirant 02 (Demo)',
    initials: 'J2',
    photoUrl: null,
    percentage: 81.3,
    scoreLabel: '81.3% · 244/300 (Demo)',
    institutionName: '[Demo Junior College, Mumbai]',
    standardOrStream: 'JEE Main (PCM)',
    subjectMarks: [
      { subject: 'Mathematics', marksObtained: 83, maxMarks: 100 },
      { subject: 'Physics', marksObtained: 81, maxMarks: 100 },
      { subject: 'Chemistry', marksObtained: 80, maxMarks: 100 },
    ],
    isDemo: true,
  },

  // BCOM Demo Entries (2026)
  {
    id: 'demo-bcom-1',
    categorySlug: 'bcom',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample B.Com Student 01 (Demo)',
    initials: 'B1',
    photoUrl: null,
    percentage: 88.4,
    scoreLabel: '88.4% (Demo)',
    institutionName: '[Demo Degree College, Mumbai]',
    standardOrStream: 'TY B.Com (Bachelor’s)',
    subjectMarks: [
      { subject: 'Financial Accounting', marksObtained: 92, maxMarks: 100 },
      { subject: 'Cost Accounting', marksObtained: 90, maxMarks: 100 },
      { subject: 'Direct & Indirect Tax', marksObtained: 87, maxMarks: 100 },
      { subject: 'Business Economics', marksObtained: 85, maxMarks: 100 },
      { subject: 'Commerce & Marketing', marksObtained: 88, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-bcom-2',
    categorySlug: 'bcom',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample B.Com Student 02 (Demo)',
    initials: 'B2',
    photoUrl: null,
    percentage: 77.5,
    scoreLabel: '77.5% (Demo)',
    institutionName: '[Demo Degree College, Mumbai]',
    standardOrStream: 'SY B.Com (Bachelor’s)',
    subjectMarks: [
      { subject: 'Accountancy & FM', marksObtained: 81, maxMarks: 100 },
      { subject: 'Business Law', marksObtained: 76, maxMarks: 100 },
      { subject: 'Business Economics', marksObtained: 75, maxMarks: 100 },
      { subject: 'Commerce', marksObtained: 78, maxMarks: 100 },
    ],
    isDemo: true,
  },

  // CA Demo Entries (2026)
  {
    id: 'demo-ca-1',
    categorySlug: 'ca',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample CA Student 01 (Demo)',
    initials: 'C1',
    photoUrl: null,
    percentage: 82.0,
    scoreLabel: '82.0% · 328/400 (Demo)',
    institutionName: '[Demo Commerce College / CA Foundation]',
    standardOrStream: 'CA Foundation',
    subjectMarks: [
      { subject: 'Accounting', marksObtained: 86, maxMarks: 100 },
      { subject: 'Business Laws', marksObtained: 78, maxMarks: 100 },
      { subject: 'Quantitative Aptitude', marksObtained: 84, maxMarks: 100 },
      { subject: 'Business Economics', marksObtained: 80, maxMarks: 100 },
    ],
    isDemo: true,
  },
  {
    id: 'demo-ca-2',
    categorySlug: 'ca',
    year: CURRENT_RESULT_YEAR,
    studentName: 'Sample CA Student 02 (Demo)',
    initials: 'C2',
    photoUrl: null,
    percentage: 76.5,
    scoreLabel: '76.5% · 229.5/300 (Demo)',
    institutionName: '[Demo Degree College / CA Inter]',
    standardOrStream: 'CA Intermediate (Group I)',
    subjectMarks: [
      { subject: 'Advanced Accounting', marksObtained: 81, maxMarks: 100 },
      { subject: 'Corporate & Other Laws', marksObtained: 73, maxMarks: 100 },
      { subject: 'Taxation', marksObtained: 75, maxMarks: 100 },
    ],
    isDemo: true,
  },
];

export function getResultCategoryBlock(slug: string | undefined): ResultCategoryBlock | undefined {
  return resultCategoryBlocks.find((item) => item.slug === slug);
}

export function getStudentResultsByCategory(
  slug: ResultCategorySlug,
  year?: number,
): StudentResultEntry[] {
  return studentResultsData.filter(
    (student) =>
      student.categorySlug === slug &&
      student.percentage >= 75 &&
      student.percentage <= 100 &&
      (year === undefined || student.year === year),
  );
}
