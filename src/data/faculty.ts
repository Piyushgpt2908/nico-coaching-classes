import type { CourseCategoryTag } from './courses';

export type FacultyCategoryFilter =
  | 'All'
  | Extract<CourseCategoryTag, '1-9' | 'SSC' | 'HSC' | 'NEET' | 'JEE' | 'BCOM' | 'CA'>;

export const facultyFilterCategories: FacultyCategoryFilter[] = [
  'All',
  '1-9',
  'SSC',
  'HSC',
  'NEET',
  'JEE',
  'BCOM',
  'CA',
];

export interface FacultyMember {
  id: string;
  name: string;
  initials: string;
  subjectSpecialization: string;
  designation: string;
  categories: Array<Exclude<FacultyCategoryFilter, 'All'>>;
  introduction: string;
  isIllustrative: boolean;
}

export const facultyData: FacultyMember[] = [
  {
    id: 'faculty-slot-1',
    name: 'Mathematics Faculty (Demo)',
    initials: 'MA',
    subjectSpecialization: 'Algebra, Geometry & Calculus',
    designation: 'Qualification & experience pending update',
    categories: ['1-9', 'SSC', 'HSC', 'JEE'],
    introduction: 'Handles School Maths, SSC, HSC Science, and JEE problem-solving.',
    isIllustrative: true,
  },
  {
    id: 'faculty-slot-2',
    name: 'Physics Faculty (Demo)',
    initials: 'PH',
    subjectSpecialization: 'School Science, HSC & Entrance Physics',
    designation: 'Qualification & experience pending update',
    categories: ['1-9', 'SSC', 'HSC', 'NEET', 'JEE'],
    introduction: 'Covers numerical problem-solving and board derivations.',
    isIllustrative: true,
  },
  {
    id: 'faculty-slot-3',
    name: 'Chemistry Faculty (Demo)',
    initials: 'CH',
    subjectSpecialization: 'Organic, Inorganic & Physical Chemistry',
    designation: 'Qualification & experience pending update',
    categories: ['SSC', 'HSC', 'NEET', 'JEE'],
    introduction: 'Leads NCERT Chemistry revision, reactions, and MCQ drills.',
    isIllustrative: true,
  },
  {
    id: 'faculty-slot-4',
    name: 'Biology Faculty (Demo)',
    initials: 'BI',
    subjectSpecialization: 'Science & NEET Biology',
    designation: 'Qualification & experience pending update',
    categories: ['1-9', 'SSC', 'HSC', 'NEET'],
    introduction: 'Teaches NCERT Botany, Zoology, diagrams, and MCQ accuracy.',
    isIllustrative: true,
  },
  {
    id: 'faculty-slot-5',
    name: 'Accounts & CA Faculty (Demo)',
    initials: 'AC',
    subjectSpecialization: 'Accountancy, Costing & Taxation',
    designation: 'Qualification & experience pending update',
    categories: ['HSC', 'BCOM', 'CA'],
    introduction: 'Handles HSC Commerce, B.Com semester accounts, and CA papers.',
    isIllustrative: true,
  },
  {
    id: 'faculty-slot-6',
    name: 'Languages & Law Faculty (Demo)',
    initials: 'EN',
    subjectSpecialization: 'English, Social Studies & Business Law',
    designation: 'Qualification & experience pending update',
    categories: ['1-9', 'SSC', 'HSC', 'BCOM', 'CA'],
    introduction: 'Covers answer presentation, Economics, and CA Business Laws.',
    isIllustrative: true,
  },
];
