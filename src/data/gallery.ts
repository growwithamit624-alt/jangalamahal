/**
 * Central Student Projects & Academy Gallery Data
 * Replace placeholder items with real photographs and verified student project entries
 * once actual academy media is available. Never represent placeholder slots as real student work.
 */

export type GalleryCategory =
  | 'Computer Education'
  | 'AI Projects'
  | 'Digital Marketing'
  | 'Academy Activities';

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  slotType: 'Academy Photograph Placeholder' | 'Project Showcase Placeholder';
  caption: string;
  imageUrl: string;
  aspectClass: string;
  featuredOnHome: boolean;
}

export const galleryCategories: Array<'All' | GalleryCategory> = [
  'All',
  'Computer Education',
  'AI Projects',
  'Digital Marketing',
  'Academy Activities',
];

export const galleryItems: GalleryItem[] = [
  {
    id: 'gal-classroom-01',
    title: 'Classroom & Computer Lab Setup',
    category: 'Academy Activities',
    slotType: 'Academy Photograph Placeholder',
    caption:
      'Reserved for actual photographs of the Jangalmahal Digital Academy classroom and computer workstations in Jhargram.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-computer-01',
    title: 'Guided Computer Learning Session',
    category: 'Computer Education',
    slotType: 'Academy Photograph Placeholder',
    caption:
      'Reserved for real photographs of hands-on computer literacy and office productivity practice sessions.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-ai-01',
    title: 'AI Productivity & Workflow Exploration',
    category: 'AI Projects',
    slotType: 'Project Showcase Placeholder',
    caption:
      'Reserved for verified AI-assisted documentation, research, and technology workflows created during JDA training.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-marketing-01',
    title: 'Digital Marketing Planning Showcase',
    category: 'Digital Marketing',
    slotType: 'Project Showcase Placeholder',
    caption:
      'Reserved for future student-created digital communication plans, content layouts, and campaign exercises.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-events-01',
    title: 'Academy Workshops & Orientation Events',
    category: 'Academy Activities',
    slotType: 'Academy Photograph Placeholder',
    caption:
      'Reserved for official photographs from JDA workshops, technology awareness sessions, and academy events in Jhargram.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-computer-02',
    title: 'Structured Practical Lab Exercises',
    category: 'Computer Education',
    slotType: 'Project Showcase Placeholder',
    caption:
      'Reserved for verified learner documents, spreadsheet workbooks, and structured presentation assignments.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
  {
    id: 'gal-ai-02',
    title: 'Modern AI Tools Demonstration',
    category: 'AI Projects',
    slotType: 'Project Showcase Placeholder',
    caption:
      'Reserved for real visual captures of AI concepts, prompt design exercises, and modern digital project work.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
  {
    id: 'gal-marketing-02',
    title: 'Digital Branding & Content Practice',
    category: 'Digital Marketing',
    slotType: 'Project Showcase Placeholder',
    caption:
      'Reserved for authentic learner exercises exploring digital content structure and online presence fundamentals.',
    imageUrl: '',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
];
