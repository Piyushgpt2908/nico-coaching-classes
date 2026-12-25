import schoolImg from '../assets/course-school.jpg';
import juniorCollegeImg from '../assets/course-junior-college.jpg';
import competitiveImg from '../assets/course-competitive.jpg';
import foundationImg from '../assets/course-foundation.jpg';

export type CourseCategoryTag =
  | '1-9'
  | 'SSC'
  | 'HSC'
  | 'MHT-CET'
  | 'NEET'
  | 'JEE'
  | 'BCOM'
  | 'CA'
  | 'Foundation';

export interface CourseFAQ {
  question: string;
  answer: string;
}

export interface CourseCategory {
  slug: string;
  title: string;
  shortTitle: string;
  levelLabel: string;
  categoryTag: CourseCategoryTag;
  image: string;
  imageAlt: string;
  shortDescription: string;
  subjectsOrExams: string[];
  enquiryCourseOption: string;
  whatsappMessage: string;
  seo: {
    title: string;
    description: string;
  };
  detail: {
    introduction: string;
    suitableFor: string[];
    coverageTitle: string;
    coverageDetails: Array<{
      name: string;
      focus: string;
    }>;
    methodology: Array<{
      title: string;
      description: string;
    }>;
    assessmentApproach: string[];
    faqs: CourseFAQ[];
  };
}

export const courseFilterCategories: Array<'All' | CourseCategoryTag> = [
  'All',
  '1-9',
  'SSC',
  'HSC',
  'MHT-CET',
  'NEET',
  'JEE',
  'BCOM',
  'CA',
  'Foundation',
];

export const coursesData: CourseCategory[] = [
  {
    slug: 'classes-1-to-9',
    title: 'Classes 1st–9th Coaching (1-9)',
    shortTitle: 'Classes 1st–9th (1-9)',
    levelLabel: 'Classes 1st–9th',
    categoryTag: '1-9',
    image: schoolImg,
    imageAlt: 'Illustrative preview of school students practicing Maths and Science tuition in Thane',
    shortDescription:
      'School tuition in Thane for Classes 1st–9th covering Maths, Science, English, and Social Studies.',
    subjectsOrExams: ['Mathematics', 'Science', 'English', 'Social Studies'],
    enquiryCourseOption: 'Classes 1st–9th (1-9)',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about Classes 1st–9th (1-9) coaching in Thane.',
    seo: {
      title: 'School Coaching Classes Thane (Std. 1–9) | Nico Coaching',
      description:
        'School coaching classes in Thane for Classes 1st to 9th offering Maths tuition, Science tuition, English, and Social Studies support.',
    },
    detail: {
      introduction:
        'Daily school support in Thane focused on clear basics, neat notebook work, and regular chapter tests before Class 10th.',
      suitableFor: [
        'Std. 1st–5th students building reading and arithmetic habits.',
        'Std. 6th–9th learners strengthening Maths and Science.',
        'Parents wanting weekly test tracking and homework checks.',
      ],
      coverageTitle: 'Subjects Covered',
      coverageDetails: [
        { name: 'Mathematics', focus: 'Arithmetic accuracy, algebra basics, geometry, and daily sums.' },
        { name: 'Science', focus: 'Core Physics, Chemistry, and Biology concepts with diagrams.' },
        { name: 'English', focus: 'Grammar rules, comprehension passages, and neat writing.' },
        { name: 'Social Studies', focus: 'Chapter notes, timelines, maps, and point-wise answers.' },
      ],
      methodology: [
        { title: 'Board-First Basics', description: 'Every chapter starts from core rules before textbook sums.' },
        { title: 'Guided Classwork', description: 'Students write full steps cleanly in class.' },
        { title: 'Same-Week Doubts', description: 'Questions are cleared before moving to the next chapter.' },
      ],
      assessmentApproach: [
        'Chapter-end printed worksheets.',
        'Periodic unit tests matched to school exams.',
        'Regular marks updates shared with parents.',
      ],
      faqs: [
        {
          question: 'Are primary classes (1st–4th) taught separately from 5th–9th?',
          answer: 'Yes. Batches are grouped by class level for age-appropriate pacing.',
        },
        {
          question: 'Which school boards are supported?',
          answer: 'Batches support SSC, CBSE, and ICSE syllabi. Confirm exact board availability on enquiry.',
        },
      ],
    },
  },
  {
    slug: 'ssc-coaching',
    title: 'SSC Board Coaching (Class 10th)',
    shortTitle: 'SSC (Class 10th)',
    levelLabel: 'SSC • Class 10th',
    categoryTag: 'SSC',
    image: schoolImg,
    imageAlt: 'Illustrative photo of Class 10th SSC students preparing mathematics and science',
    shortDescription:
      'Focused Class 10th SSC board preparation across Maths, Science, Languages, and Social Studies.',
    subjectsOrExams: ['Algebra & Geometry', 'Science I & II', 'Languages', 'Social Sciences'],
    enquiryCourseOption: 'SSC (Class 10th)',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about SSC (Class 10th) board coaching in Thane.',
    seo: {
      title: 'SSC Class 10th Coaching in Thane | Nico Coaching Classes',
      description:
        'Focused SSC Class 10th board exam coaching in Thane, Maharashtra covering Algebra, Geometry, Science, Languages, and Social Sciences.',
    },
    detail: {
      introduction:
        'Year-round Maharashtra State Board (SSC) Class 10th coaching covering textbook sums, board-format answer writing, and full prelim practice.',
      suitableFor: [
        'Class 10th SSC students aiming for steady year-round prep.',
        'Learners needing stronger Algebra, Geometry, and Science I & II.',
        'Students who benefit from weekly written tests and prelim reviews.',
      ],
      coverageTitle: 'SSC Subjects Covered',
      coverageDetails: [
        { name: 'Algebra & Geometry', focus: 'Theorem proofs, constructions, equations, and HOTS sums.' },
        { name: 'Science I & II', focus: 'Numericals, balanced reactions, diagrams, and concise reasoning.' },
        { name: 'English, Hindi & Marathi', focus: 'Passages, grammar, writing skills, and appreciation.' },
        { name: 'History & Geography', focus: 'Point-wise board answers, maps, and graph questions.' },
      ],
      methodology: [
        { title: 'Textbook Mastery', description: 'Complete coverage of solved examples and exercise sets.' },
        { title: 'Board Presentation', description: 'Step-marking, neat diagrams, and paper time management.' },
        { title: 'Revision & Doubt Clinics', description: 'Scheduled revision cycles before prelims and boards.' },
      ],
      assessmentApproach: [
        'Weekly chapter tests on SSC paper patterns.',
        'Term exams and full-length prelim practice papers.',
        'Detailed checking for step-marking improvements.',
      ],
      faqs: [
        {
          question: 'When does syllabus revision and prelim testing begin?',
          answer: 'Revision and prelim cycles follow core syllabus completion; exact dates are shared at admission.',
        },
        {
          question: 'Are both Maths/Science and Languages covered?',
          answer: 'Yes, support covers core Maths/Science as well as language writing formats.',
        },
      ],
    },
  },
  {
    slug: 'hsc-coaching',
    title: 'HSC Junior College (11th–12th)',
    shortTitle: 'HSC (11th–12th)',
    levelLabel: 'HSC • 11th–12th',
    categoryTag: 'HSC',
    image: juniorCollegeImg,
    imageAlt: 'Illustrative photo of junior college HSC students reviewing science and commerce notes',
    shortDescription:
      'Classes 11th–12th Science & Commerce guidance for strong concepts and HSC board exams.',
    subjectsOrExams: ['HSC Science (PCMB)', 'HSC Commerce', 'Board Exam Prep'],
    enquiryCourseOption: 'HSC (11th–12th Science)',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about HSC 11th–12th Science/Commerce coaching in Thane.',
    seo: {
      title: '11th 12th Coaching Classes Thane (HSC Science & Commerce)',
      description:
        '11th and 12th HSC coaching in Thane, Maharashtra for Science (PCMB) and Commerce classes with regular board exam practice.',
    },
    detail: {
      introduction:
        'Separate Science and Commerce batches for Class 11th and 12th HSC students, pairing clear board derivations and accounting formats with regular written tests.',
      suitableFor: [
        'Std. 11th Science and Commerce students building college fundamentals.',
        'Std. 12th HSC students preparing systematically for final boards.',
        'Learners needing weekly numerical or accounting practice.',
      ],
      coverageTitle: 'HSC Streams & Subjects',
      coverageDetails: [
        { name: 'HSC Science (PCMB)', focus: 'Derivations, numericals, organic reactions, and board diagrams.' },
        { name: 'HSC Commerce', focus: 'BK & Accountancy ledgers, Economics, OCM, and SP answers.' },
        { name: 'HSC Board Prep', focus: 'Past paper drills, weightage revision, and timed mock writing.' },
      ],
      methodology: [
        { title: 'Step-by-Step Theory', description: 'Derivations and accounting rules taught logically from basics.' },
        { title: 'Stream Practice Sets', description: 'Separate numerical banks for Science and ledger sets for Commerce.' },
        { title: '11th–12th Continuity', description: 'Core 11th topics reinforced alongside 12th chapters.' },
      ],
      assessmentApproach: [
        'Topic tests aligned with HSC marking schemes.',
        'Timed full-syllabus mock papers before boards.',
        'Feedback on weak chapters and presentation.',
      ],
      faqs: [
        {
          question: 'Can students enrol separately for HSC Science or Commerce?',
          answer: 'Yes, dedicated batches run for both 11th–12th Science and Commerce.',
        },
        {
          question: 'Can HSC be paired with MHT-CET, JEE, or NEET?',
          answer: 'Yes. Submit an enquiry to discuss integrated or board-only batch timings.',
        },
      ],
    },
  },
  {
    slug: 'mht-cet-coaching',
    title: 'MHT-CET Entrance Coaching',
    shortTitle: 'MHT-CET',
    levelLabel: 'MHT-CET • Engineering & Pharmacy',
    categoryTag: 'MHT-CET',
    image: competitiveImg,
    imageAlt: 'Illustrative preview of a student solving MHT-CET Maths, Physics, and Chemistry MCQs',
    shortDescription:
      'Maharashtra State Board-aligned MHT-CET coaching in Thane for PCM and PCB aspirants.',
    subjectsOrExams: ['Physics', 'Chemistry', 'Mathematics (PCM)', 'Biology (PCB)'],
    enquiryCourseOption: 'MHT-CET',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about MHT-CET coaching in Thane.',
    seo: {
      title: 'MHT CET Coaching Thane | PCM & PCB Preparation',
      description:
        'MHT-CET coaching in Thane, Maharashtra aligned with Maharashtra State Board HSC Physics, Chemistry, Maths, and Biology with timed MCQ mock tests.',
    },
    detail: {
      introduction:
        'State Board-aligned MHT-CET coaching for PCM and PCB students in Thane, combining HSC textbook clarity with timed MCQ speed drills.',
      suitableFor: [
        'HSC Science students targeting Maharashtra Engineering or Pharmacy CET.',
        'Learners building MCQ speed in Maths, Physics, Chemistry, or Biology.',
        'Students balancing Class 12th boards with entrance practice.',
      ],
      coverageTitle: 'MHT-CET Subjects',
      coverageDetails: [
        { name: 'Mathematics (PCM)', focus: 'Calculus, vectors, matrices, and 50-question speed drills.' },
        { name: 'Biology (PCB)', focus: 'State Board line-by-line coverage, diagrams, and rapid MCQs.' },
        { name: 'Physics & Chemistry', focus: 'Formula fluency, reaction mechanisms, and numerical accuracy.' },
      ],
      methodology: [
        { title: 'HSC Textbook Alignment', description: 'Questions map directly to Maharashtra Board concepts.' },
        { title: 'Timed MCQ Practice', description: 'Section drills build pace without rushing final questions.' },
        { title: 'Error Logs', description: 'Students review recurring calculation and concept slips.' },
      ],
      assessmentApproach: [
        'Chapter-wise MHT-CET pattern MCQ tests.',
        'Full-length PCM/PCB mock tests covering 11th & 12th weightage.',
        'Individual doubt review on missed questions.',
      ],
      faqs: [
        {
          question: 'Can HSC students combine 11th–12th boards with MHT-CET?',
          answer: 'Yes, topics overlap directly with HSC Science so both run together.',
        },
        {
          question: 'Are both PCM and PCB groups supported?',
          answer: 'Yes. Mention PCM or PCB in your admission enquiry.',
        },
      ],
    },
  },
  {
    slug: 'neet-coaching',
    title: 'NEET Medical Entrance Coaching',
    shortTitle: 'NEET',
    levelLabel: 'NEET • Medical Entrance',
    categoryTag: 'NEET',
    image: competitiveImg,
    imageAlt: 'Illustrative photo of a student practicing NEET objective MCQ sheets',
    shortDescription:
      'NCERT-aligned Biology, Chemistry, and Physics coaching with regular MCQ drills.',
    subjectsOrExams: ['Biology (Botany & Zoology)', 'Chemistry', 'Physics', 'NCERT MCQ Drills'],
    enquiryCourseOption: 'NEET',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about NEET coaching in Thane.',
    seo: {
      title: 'NEET Coaching in Thane, Maharashtra | Nico Coaching Classes',
      description:
        'Structured NEET-UG preparation in Thane, Maharashtra covering Biology, Chemistry, and Physics with NCERT-aligned concept teaching and MCQ practice.',
    },
    detail: {
      introduction:
        'NCERT-anchored NEET-UG preparation in Biology, Chemistry, and Physics with regular OMR MCQ drills and negative-marking analysis.',
      suitableFor: [
        'Class 11th–12th PCB students preparing for NEET-UG.',
        'Aspirants needing line-by-line NCERT Biology and Physics numericals.',
        'Repeaters seeking regular mock tests and doubt support.',
      ],
      coverageTitle: 'NEET Subjects Covered',
      coverageDetails: [
        { name: 'Biology (Botany & Zoology)', focus: 'NCERT line mastery, diagrams, and statement MCQs.' },
        { name: 'Chemistry', focus: 'Organic mechanisms, periodic trends, and Physical stoichiometry.' },
        { name: 'Physics', focus: 'Mechanics, electricity, optics, and modern physics numericals.' },
      ],
      methodology: [
        { title: 'NCERT-First Teaching', description: 'Concepts mapped closely to NCERT lines and diagrams.' },
        { title: 'Graded MCQ Sets', description: 'Progression from topic checks to multi-chapter tests.' },
        { title: 'Accuracy Control', description: 'Post-test reviews to cut negative marking.' },
      ],
      assessmentApproach: [
        'Topic-level objective quizzes.',
        'Cumulative NEET-pattern full mock tests.',
        'Doubt review for missed or guessed MCQs.',
      ],
      faqs: [
        {
          question: 'Does the institute guarantee a specific NEET score or rank?',
          answer: 'No. We focus on honest teaching, consistent testing, and transparent feedback.',
        },
        {
          question: 'Is board preparation aligned with NEET?',
          answer: 'Yes, PCB concepts support both HSC board exams and NEET.',
        },
      ],
    },
  },
  {
    slug: 'jee-coaching',
    title: 'JEE Engineering Entrance Coaching',
    shortTitle: 'JEE',
    levelLabel: 'JEE • Engineering Entrance',
    categoryTag: 'JEE',
    image: competitiveImg,
    imageAlt: 'Illustrative photo of a student solving analytical JEE Physics and Mathematics problems',
    shortDescription:
      'Analytical Physics, Chemistry, and Maths coaching with problem-solving and mock tests.',
    subjectsOrExams: ['Physics', 'Chemistry', 'Mathematics', 'MHT-CET Alignment'],
    enquiryCourseOption: 'JEE',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about JEE coaching in Thane.',
    seo: {
      title: 'JEE Coaching in Thane, Maharashtra | Nico Coaching Classes',
      description:
        'Concept-driven JEE coaching in Thane, Maharashtra covering Physics, Chemistry, and Mathematics with analytical problem solving and test analysis.',
    },
    detail: {
      introduction:
        'Analytical JEE Main coaching across Physics, Chemistry, and Mathematics using graded problem sheets, derivations, and timed mock reviews.',
      suitableFor: [
        'Class 11th–12th PCM students preparing for JEE Main and MHT-CET.',
        'Students building multi-concept problem-solving speed in Maths and Physics.',
        'Learners looking for regular test analysis and doubt sessions.',
      ],
      coverageTitle: 'JEE Subjects Covered',
      coverageDetails: [
        { name: 'Mathematics', focus: 'Calculus, Coordinate Geometry, Algebra, and Vectors.' },
        { name: 'Physics', focus: 'Mechanics, rotational motion, electromagnetism, and optics.' },
        { name: 'Chemistry', focus: 'Physical numericals, Organic pathways, and Inorganic trends.' },
      ],
      methodology: [
        { title: 'First-Principles Solving', description: 'Deriving concepts so unfamiliar twists are manageable.' },
        { title: 'Tiered Problem Sheets', description: 'Graded transition from basics to JEE integer and MCQ problems.' },
        { title: 'Doubt Clinics', description: 'Dedicated time for tough numericals step by step.' },
      ],
      assessmentApproach: [
        'Chapter-wise MCQ and numerical-value tests.',
        'Timed cumulative NTA-pattern mock tests.',
        'Speed vs. accuracy review after major tests.',
      ],
      faqs: [
        {
          question: 'Can JEE students also prepare for MHT-CET?',
          answer: 'Yes, PCM syllabus overlaps strongly and CET speed drills can be aligned.',
        },
        {
          question: 'How do I check fees and batch timings?',
          answer: 'Submit an enquiry or ask on WhatsApp for current Academic Year schedules.',
        },
      ],
    },
  },
  {
    slug: 'bcom-coaching',
    title: 'B.Com Coaching (FY / SY / TY)',
    shortTitle: 'B.Com (BCOM)',
    levelLabel: 'BCOM • Graduation',
    categoryTag: 'BCOM',
    image: juniorCollegeImg,
    imageAlt: 'Illustrative photo of commerce degree students reviewing accountancy and finance ledgers',
    shortDescription:
      'University-aligned FY, SY, and TY B.Com coaching for Accounting, Costing, Tax, and Law.',
    subjectsOrExams: ['Financial & Cost Accounting', 'Taxation', 'Economics', 'Business Law'],
    enquiryCourseOption: 'B.Com',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about B.Com (BCOM) coaching in Thane.',
    seo: {
      title: 'B.Com Coaching in Thane, Maharashtra | Nico Coaching Classes',
      description:
        'Structured B.Com coaching in Thane, Maharashtra for FY, SY, and TY B.Com students covering Financial Accounting, Costing, Taxation, and Commerce.',
    },
    detail: {
      introduction:
        'Semester-focused FY, SY, and TY B.Com coaching in Thane covering practical Accounting, Costing, Taxation, Economics, and Business Law.',
      suitableFor: [
        'FY, SY, and TY B.Com students needing clarity in practical papers.',
        'Students balancing college, articleship, or CA preparation.',
        'Learners wanting regular solved-sum practice before semester exams.',
      ],
      coverageTitle: 'Core B.Com Subjects',
      coverageDetails: [
        { name: 'Financial & Corporate Accounting', focus: 'Final accounts, amalgamation, and standard formats.' },
        { name: 'Cost & Management Accounting', focus: 'Cost sheets, process costing, and variance sums.' },
        { name: 'Direct & Indirect Tax', focus: 'Income tax heads, deductions, and GST basics.' },
        { name: 'Economics & Business Law', focus: 'Concise semester notes and structured theory answers.' },
      ],
      methodology: [
        { title: 'Working-Note Clarity', description: 'Clean ledger and adjustment walkthroughs.' },
        { title: 'University Paper Drills', description: 'Practice aligned to semester mark weightage.' },
        { title: 'Pre-Exam Revisions', description: 'Focused revision blocks before semester exams.' },
      ],
      assessmentApproach: [
        'Topic-wise practical problem tests.',
        'Semester-pattern mock papers for time pacing.',
        'Working-note and format checking.',
      ],
      faqs: [
        {
          question: 'Which B.Com years are covered?',
          answer: 'Support runs for FY, SY, and TY B.Com semesters based on batch availability.',
        },
        {
          question: 'Can B.Com students combine CA preparation?',
          answer: 'Yes. Mention both interests in the enquiry form.',
        },
      ],
    },
  },
  {
    slug: 'ca-coaching',
    title: 'CA Coaching (Foundation & Inter)',
    shortTitle: 'CA Coaching',
    levelLabel: 'CA • Chartered Accountancy',
    categoryTag: 'CA',
    image: competitiveImg,
    imageAlt: 'Illustrative photo of a student practicing Chartered Accountancy financial and law papers',
    shortDescription:
      'CA Foundation & Intermediate guidance covering Accounting, Law, Costing, and Taxation.',
    subjectsOrExams: ['CA Foundation', 'CA Intermediate', 'Accounting & Law', 'Taxation & Costing'],
    enquiryCourseOption: 'CA',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about CA (Chartered Accountancy) coaching in Thane.',
    seo: {
      title: 'CA Coaching in Thane, Maharashtra | Nico Coaching Classes',
      description:
        'Structured CA Foundation and Intermediate coaching in Thane, Maharashtra covering Accounting, Business Laws, Quantitative Aptitude, Costing, and Taxation.',
    },
    detail: {
      introduction:
        'Disciplined CA Foundation and CA Intermediate coaching in Thane aligned with ICAI modules, written law presentation, and regular mock evaluations.',
      suitableFor: [
        'Std. 12th pass-outs and graduates starting CA Foundation.',
        'CA Foundation qualifiers preparing for CA Intermediate papers.',
        'Aspirants wanting small-batch test evaluation in Thane.',
      ],
      coverageTitle: 'CA Levels & Papers',
      coverageDetails: [
        { name: 'CA Foundation', focus: 'Accounting, Business Laws, Maths/Stats/LR, and Economics.' },
        { name: 'CA Intermediate', focus: 'Advanced Accounting, Corporate Laws, Tax, Costing, and FM.' },
        { name: 'ICAI Module & RTP/MTP', focus: 'Study module sums, revision papers, and written case answers.' },
      ],
      methodology: [
        { title: 'Provision & Logic Clarity', description: 'Accounting logic and statutory sections taught cleanly.' },
        { title: 'Written Answer Framing', description: 'Case-law structure, section citations, and working notes.' },
        { title: 'Cumulative Revisions', description: 'Planned revision loops across large papers.' },
      ],
      assessmentApproach: [
        'Chapter-level subjective and MCQ tests.',
        'Mock papers modeled on ICAI exam standards.',
        'Detailed checking for step-marking.',
      ],
      faqs: [
        {
          question: 'When can a student start CA Foundation prep?',
          answer: 'Students commonly begin alongside or right after Class 12th board exams.',
        },
        {
          question: 'Does the institute guarantee CA exam clearance?',
          answer: 'No. We focus on thorough syllabus teaching, mock tests, and honest feedback.',
        },
      ],
    },
  },
  {
    slug: 'foundation-courses',
    title: 'Foundation Courses (Concept & Reasoning)',
    shortTitle: 'Foundation Courses',
    levelLabel: 'Foundation • Reasoning & Basics',
    categoryTag: 'Foundation',
    image: foundationImg,
    imageAlt: 'Illustrative photo of a young student learning math and science fundamentals',
    shortDescription:
      'Early Maths, Science, and logical reasoning skill-building for lasting clarity.',
    subjectsOrExams: [
      'Mathematics fundamentals',
      'Science fundamentals',
      'Logical reasoning',
      'Concept development',
    ],
    enquiryCourseOption: 'Foundation Courses',
    whatsappMessage:
      'Hello Nico Coaching Classes, I would like to enquire about Foundation Courses in Thane.',
    seo: {
      title: 'Foundation Courses Thane | Maths & Science Fundamentals',
      description:
        'Foundation courses in Thane for Maths tuition, Science tuition, logical reasoning, and early preparation for SSC, HSC, JEE, and NEET.',
    },
    detail: {
      introduction:
        'Early skill-building in Mathematics, Science, and logical reasoning to build analytical comfort before higher secondary classes.',
      suitableFor: [
        'Students wanting stronger Maths and Science fundamentals beyond rote learning.',
        'Learners interested in logical reasoning and non-routine puzzles.',
        'Students preparing early for SSC, HSC, JEE, or NEET.',
      ],
      coverageTitle: 'Core Focus Areas',
      coverageDetails: [
        { name: 'Mathematics Fundamentals', focus: 'Number sense, algebraic thinking, and visual geometry.' },
        { name: 'Science Fundamentals', focus: 'Core physics, matter, and biology reasoning models.' },
        { name: 'Logical Reasoning', focus: 'Pattern recognition, puzzles, and multi-step deduction.' },
        { name: 'Concept Application', focus: 'Connecting school topics to independent problem-solving.' },
      ],
      methodology: [
        { title: 'Why-First Learning', description: 'Understanding why methods work instead of blind shortcuts.' },
        { title: 'Guided Reasoning', description: 'Hands-on exercises that build patience with tricky problems.' },
        { title: 'Gradual Challenge', description: 'Stepping steadily from basics to multi-concept questions.' },
      ],
      assessmentApproach: [
        'Low-stress diagnostic worksheets.',
        'Short concept quizzes and reasoning exercises.',
        'Individual feedback on problem-solving habits.',
      ],
      faqs: [
        {
          question: 'Who should consider Foundation Courses?',
          answer: 'Students wishing to strengthen Maths, Science, and reasoning alongside regular school.',
        },
        {
          question: 'How do parents check suitability for their child?',
          answer: 'Submit an enquiry with the student’s current class for batch guidance.',
        },
      ],
    },
  },
];

export const enquiryCourseOptions = [
  'Classes 1st–9th (1-9)',
  'SSC (Class 10th)',
  'HSC (11th–12th Science)',
  'HSC (11th–12th Commerce)',
  'MHT-CET',
  'NEET',
  'JEE',
  'B.Com',
  'CA',
  'Foundation Courses',
] as const;

const legacySlugMap: Record<string, string> = {
  'school-coaching': 'classes-1-to-9',
  'junior-college': 'hsc-coaching',
  'competitive-exams': 'mht-cet-coaching',
};

export function getCourseBySlug(slug: string | undefined): CourseCategory | undefined {
  if (!slug) return undefined;
  const normalizedSlug = legacySlugMap[slug] ?? slug;
  return coursesData.find((course) => course.slug === normalizedSlug);
}
