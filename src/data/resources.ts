import type { CourseCategoryTag } from './courses';

export type ResourceType = 'Textbooks' | 'Notes' | 'Question Papers';
export type ResourceCategory = Exclude<CourseCategoryTag, 'Foundation'>;

export interface StudyResource {
  id: string;
  title: string;
  resourceType: ResourceType;
  category: ResourceCategory;
  subject: string;
  standardLabel: string;
  formatLabel: string;
  description: string;
  fileUrl: string | null;
  isDemo: boolean;
}

export const resourceTypes: Array<'All' | ResourceType> = [
  'All',
  'Textbooks',
  'Notes',
  'Question Papers',
];

export const resourceCategories: Array<'All' | ResourceCategory> = [
  'All',
  '1-9',
  'SSC',
  'HSC',
  'NEET',
  'JEE',
  'BCOM',
  'CA',
];

export const resourcesData: StudyResource[] = [
  {
    id: 'res-txt-1-9-math',
    title: 'Classes 1st–9th Mathematics Textbook Index',
    resourceType: 'Textbooks',
    category: '1-9',
    subject: 'Mathematics',
    standardLabel: 'Classes 1st–9th',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Centralized slot for chapter-wise school Mathematics textbooks and reference chapters for Classes 1st to 9th.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-txt-ssc-science',
    title: 'SSC Science & Technology (Part I & II) Textbook Slot',
    resourceType: 'Textbooks',
    category: 'SSC',
    subject: 'Science I & II',
    standardLabel: 'Class 10th (SSC)',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Placeholder entry for Maharashtra State Board Class 10th SSC Science I and II digital textbooks.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-txt-hsc-physics',
    title: 'HSC Class 11th & 12th Physics & Chemistry Textbook Slot',
    resourceType: 'Textbooks',
    category: 'HSC',
    subject: 'Physics & Chemistry',
    standardLabel: '11th–12th Science',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Ready-to-link reference slot for HSC Science state board textbooks and practical manuals.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-txt-neet-bio',
    title: 'NEET NCERT Biology Reference Compendium Slot',
    resourceType: 'Textbooks',
    category: 'NEET',
    subject: 'Biology (Botany & Zoology)',
    standardLabel: 'NEET-UG',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Structured slot for NCERT-aligned Biology reference reading and diagram summary sheets.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-notes-ssc-algebra',
    title: 'SSC Algebra & Geometry Formula & Theorem Notes',
    resourceType: 'Notes',
    category: 'SSC',
    subject: 'Algebra & Geometry',
    standardLabel: 'Class 10th (SSC)',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Illustrative slot for concise chapter-wise SSC Mathematics theorem proofs and formula revision sheets.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-notes-hsc-commerce',
    title: 'HSC Book-Keeping & Accountancy Ledger Format Notes',
    resourceType: 'Notes',
    category: 'HSC',
    subject: 'Accountancy & Economics',
    standardLabel: '11th–12th Commerce',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Editable slot for Commerce final account formats, adjustment checklists, and Economics chapter notes.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-notes-jee-pcm',
    title: 'JEE Physics, Chemistry & Maths Quick Revision Notes',
    resourceType: 'Notes',
    category: 'JEE',
    subject: 'PCM Concepts',
    standardLabel: 'JEE Main',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Centralized slot for JEE mechanics, calculus, and organic reaction mechanism summary sheets.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-notes-bcom-tax',
    title: 'B.Com Financial Accounting & Taxation Concept Notes',
    resourceType: 'Notes',
    category: 'BCOM',
    subject: 'Accounting & Tax',
    standardLabel: 'FY / SY / TY B.Com',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Placeholder slot for semester-wise B.Com working-note templates, cost sheets, and tax provisions.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-notes-ca-law',
    title: 'CA Foundation & Inter Business Law Summary Notes',
    resourceType: 'Notes',
    category: 'CA',
    subject: 'Business & Corporate Law',
    standardLabel: 'CA Foundation / Inter',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Editable slot for section-wise CA Law summaries, case-study structures, and Accounting notes.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-1-9-practice',
    title: 'Classes 1st–9th Unit & Term Practice Question Papers',
    resourceType: 'Question Papers',
    category: '1-9',
    subject: 'Maths & Science',
    standardLabel: 'Classes 1st–9th',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Structured slot for chapter-end worksheets and school term practice papers for Classes 1st to 9th.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-ssc-prelim',
    title: 'SSC Class 10th Board Pattern & Prelim Question Papers',
    resourceType: 'Question Papers',
    category: 'SSC',
    subject: 'All Core Subjects',
    standardLabel: 'Class 10th (SSC)',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Placeholder slot for SSC board-format practice question papers and sample marking-scheme solutions.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-hsc-board',
    title: 'HSC 12th Science & Commerce Model Question Papers',
    resourceType: 'Question Papers',
    category: 'HSC',
    subject: 'Science & Commerce',
    standardLabel: 'Class 12th (HSC)',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Ready-to-link archive for HSC board model papers and timed revision tests.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-neet-mock',
    title: 'NEET Chapter-Wise MCQ & Full Mock Test Papers',
    resourceType: 'Question Papers',
    category: 'NEET',
    subject: 'Biology, Chemistry & Physics',
    standardLabel: 'NEET-UG',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Illustrative slot for NCERT-based NEET objective practice papers and answer keys.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-jee-mock',
    title: 'JEE Main Topic-Wise & Full-Length Practice Papers',
    resourceType: 'Question Papers',
    category: 'JEE',
    subject: 'Physics, Chemistry & Maths',
    standardLabel: 'JEE Main',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Editable slot for graded JEE problem sets and full-syllabus practice test papers.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-bcom-sem',
    title: 'B.Com Semester Question Bank & Solved Practice Papers',
    resourceType: 'Question Papers',
    category: 'BCOM',
    subject: 'Accounting, Costing & Economics',
    standardLabel: 'FY / SY / TY B.Com',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Centralized slot for university-pattern B.Com semester question banks.',
    fileUrl: null,
    isDemo: true,
  },
  {
    id: 'res-qp-ca-rtp',
    title: 'CA Foundation & Intermediate Mock Test Papers',
    resourceType: 'Question Papers',
    category: 'CA',
    subject: 'Accounting, Law, Costing & Tax',
    standardLabel: 'CA Foundation / Inter',
    formatLabel: 'PDF Slot (Editable)',
    description:
      'Placeholder slot for ICAI-aligned CA Foundation and Intermediate mock test papers.',
    fileUrl: null,
    isDemo: true,
  },
];
