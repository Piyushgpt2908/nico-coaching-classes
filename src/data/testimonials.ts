export interface TestimonialItem {
  id: string;
  label: string;
  roleLabel: string;
  courseContext: string;
  quote: string;
  isDemo: boolean;
}

export const testimonialsData: TestimonialItem[] = [
  {
    id: 'placeholder-testimonial-1',
    label: '[PLACEHOLDER: Parent Name]',
    roleLabel: 'Parent of [PLACEHOLDER: Class / SSC Student]',
    courseContext: 'SSC / Classes 1–9',
    quote:
      '[PLACEHOLDER: Add a real parent quote naming the specific subject or weekly test habit that helped their child.]',
    isDemo: true,
  },
  {
    id: 'placeholder-testimonial-2',
    label: '[PLACEHOLDER: Student Name]',
    roleLabel: 'Student ([PLACEHOLDER: HSC / NEET / JEE Batch])',
    courseContext: 'HSC / Entrance',
    quote:
      '[PLACEHOLDER: Add a verified student review after completion of board or entrance examinations.]',
    isDemo: true,
  },
];
