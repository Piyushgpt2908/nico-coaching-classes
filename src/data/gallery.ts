import classroomImg from '../assets/gallery-classroom.jpg';
import learningImg from '../assets/gallery-learning.jpg';
import eventsImg from '../assets/gallery-events.jpg';
import activitiesImg from '../assets/gallery-activities.jpg';
import heroImg from '../assets/hero-classroom.jpg';
import schoolImg from '../assets/course-school.jpg';

export type GalleryCategory =
  | 'All'
  | 'Classroom'
  | 'Learning Activities'
  | 'Events'
  | 'Student Activities';

export interface GalleryItem {
  id: string;
  category: Exclude<GalleryCategory, 'All'>;
  title: string;
  caption: string;
  image: string;
  alt: string;
  isIllustrative: boolean;
}

export const galleryCategories: GalleryCategory[] = [
  'All',
  'Classroom',
  'Learning Activities',
  'Events',
  'Student Activities',
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    category: 'Classroom',
    title: 'Main Classroom Seating',
    caption: '[PLACEHOLDER: Replace with real photo of your Thane classroom benches and whiteboard.]',
    image: classroomImg,
    alt: 'Illustrative placeholder photo of classroom seating and whiteboard',
    isIllustrative: true,
  },
  {
    id: 'gal-2',
    category: 'Learning Activities',
    title: 'After-Class Doubt Desk',
    caption: '[PLACEHOLDER: Replace with real photo of a teacher checking student notebooks after class.]',
    image: learningImg,
    alt: 'Illustrative placeholder photo of a teacher reviewing notebooks with two students',
    isIllustrative: true,
  },
  {
    id: 'gal-3',
    category: 'Events',
    title: 'Parent Orientation & Batch Briefing',
    caption: '[PLACEHOLDER: Replace with real photo from an SSC/HSC parent orientation session.]',
    image: eventsImg,
    alt: 'Illustrative placeholder photo of a parent and student orientation session',
    isIllustrative: true,
  },
  {
    id: 'gal-4',
    category: 'Student Activities',
    title: 'Weekly Practice & Group Revision',
    caption: '[PLACEHOLDER: Replace with real photo of students solving weekly practice sheets.]',
    image: activitiesImg,
    alt: 'Illustrative placeholder photo of students working on practice sheets at a table',
    isIllustrative: true,
  },
  {
    id: 'gal-5',
    category: 'Classroom',
    title: 'Live Board Explanation',
    caption: '[PLACEHOLDER: Replace with real photo of a live Maths or Science lecture in Thane.]',
    image: heroImg,
    alt: 'Illustrative placeholder photo of a whiteboard lecture in a classroom',
    isIllustrative: true,
  },
  {
    id: 'gal-6',
    category: 'Learning Activities',
    title: 'School & Board Practice',
    caption: '[PLACEHOLDER: Replace with real photo of students during a supervised written test.]',
    image: schoolImg,
    alt: 'Illustrative placeholder photo of students studying textbooks at a desk',
    isIllustrative: true,
  },
];
