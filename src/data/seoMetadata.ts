export interface PageSeoEntry {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

export const seoMetadata = {
  home: {
    title: 'Coaching Classes in Thane, Maharashtra | Nico Coaching Classes',
    description:
      'Tuition and coaching classes in Thane, Maharashtra for school students (1–9 & SSC), 11th–12th HSC Science & Commerce, MHT-CET, JEE, NEET, B.Com, and CA.',
    canonicalPath: '/',
  },
  about: {
    title: 'About Nico Coaching Classes | Tuition Classes in Thane',
    description:
      'Learn how classroom batches, weekly written tests, and doubt checks run at Nico Coaching Classes in Thane, Maharashtra.',
    canonicalPath: '/about',
  },
  courses: {
    title: 'Courses in Thane: School, HSC, MHT-CET, JEE & NEET | Nico Coaching',
    description:
      'Explore school coaching classes in Thane (1–9, SSC), 11th–12th HSC Science & Commerce, MHT-CET, JEE, NEET, B.Com, CA, and Foundation courses.',
    canonicalPath: '/courses',
  },
  faculty: {
    title: 'Subject Teachers & Faculty | Nico Coaching Classes Thane',
    description:
      'Browse subject mentor slots for Maths, Science, Commerce, NEET, JEE, MHT-CET, B.Com, and CA batches in Thane, Maharashtra.',
    canonicalPath: '/faculty',
  },
  results: {
    title: 'Board & Entrance Result Slots | Nico Coaching Classes Thane',
    description:
      'Academic result showcase layout for SSC, HSC, MHT-CET, JEE, NEET, B.Com, and CA batches at Nico Coaching Classes, Thane.',
    canonicalPath: '/results',
  },
  resources: {
    title: 'Textbooks, Notes, Papers & Gallery | Nico Coaching Classes Thane',
    description:
      'Study material slots for textbooks, revision notes, question papers, and classroom gallery photos across 1–9, SSC, HSC, NEET, JEE, B.Com, and CA.',
    canonicalPath: '/resources',
  },
  gallery: {
    title: 'Classroom & Activity Gallery | Nico Coaching Classes Thane',
    description:
      'Preview classroom and study-session photo slots for Nico Coaching Classes in Thane, Maharashtra.',
    canonicalPath: '/gallery',
  },
  contact: {
    title: 'Contact Nico Coaching Classes | Tuition Centre in Thane',
    description:
      'Contact Nico Coaching Classes in Thane, Maharashtra for Maths, Science, Commerce, HSC, MHT-CET, JEE, and NEET batch enquiries.',
    canonicalPath: '/contact',
  },
  admissions: {
    title: 'Admission Enquiry | Coaching Classes in Thane, Maharashtra',
    description:
      'Submit an admission enquiry for 1–9 school coaching, SSC, 11th–12th HSC, MHT-CET, JEE, NEET, B.Com, CA, or Foundation courses in Thane.',
    canonicalPath: '/admissions',
  },
  notFound: {
    title: 'Page Not Found (404) | Nico Coaching Classes',
    description:
      'The requested page does not exist. Explore courses or submit an admission enquiry at Nico Coaching Classes in Thane, Maharashtra.',
    canonicalPath: '/404',
    robots: 'noindex, follow',
  },
} as const satisfies Record<string, PageSeoEntry>;
