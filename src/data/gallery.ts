/**
 * Central Student Projects & Academy Gallery Data
 * Curated visual showcase of Jangalmahal Digital Academy learning environments,
 * computer labs, AI workflows, and digital marketing practice setups.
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
  slotType: 'Academy Environment' | 'Project Showcase';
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
    slotType: 'Academy Environment',
    caption:
      'Focused, ergonomic desktop workstations and structured lab seating designed for practical instruction in Jhargram.',
    imageUrl: '/src/assets/images/hero_jda_learning_lab_1796898008440.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-computer-01',
    title: 'Guided Computer Learning Session',
    category: 'Computer Education',
    slotType: 'Academy Environment',
    caption:
      'Hands-on computer literacy and office productivity sessions with step-by-step mentor guidance.',
    imageUrl: '/src/assets/images/gallery_computer_session_1797600513621.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-ai-01',
    title: 'AI Productivity & Workflow Exploration',
    category: 'AI Projects',
    slotType: 'Project Showcase',
    caption:
      'Applied Generative AI prompting, structured spreadsheet dashboards, and automated multi-step productivity workflows.',
    imageUrl: '/src/assets/images/gallery_ai_workflow_1797600512020.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-marketing-01',
    title: 'Digital Marketing Planning Showcase',
    category: 'Digital Marketing',
    slotType: 'Project Showcase',
    caption:
      'Campaign performance analytics, content strategy calendars, and structured Meta Ads planning exercises.',
    imageUrl: '/src/assets/images/gallery_digital_marketing_1797600515286.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-events-01',
    title: 'Academy Workshops & Orientation Events',
    category: 'Academy Activities',
    slotType: 'Academy Environment',
    caption:
      'Interactive classroom seminars introducing students to modern Artificial Intelligence and practical digital tools.',
    imageUrl: '/src/assets/images/gallery_academy_workshop_1797600513466.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: true,
  },
  {
    id: 'gal-computer-02',
    title: 'Structured Practical Lab Exercises',
    category: 'Computer Education',
    slotType: 'Project Showcase',
    caption:
      'Individual workstation practice covering business documentation, spreadsheet modeling, and presentation skills.',
    imageUrl: '/src/assets/images/about_computer_workstation_1796898006744.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
  {
    id: 'gal-ai-02',
    title: 'Modern AI Tools Demonstration',
    category: 'AI Projects',
    slotType: 'Project Showcase',
    caption:
      'Multimodal Generative AI production spanning image synthesis, video editing timelines, and web UI design.',
    imageUrl: '/src/assets/images/gallery_generative_ai_studio_1797600513748.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
  {
    id: 'gal-marketing-02',
    title: 'Digital Branding & Content Practice',
    category: 'Digital Marketing',
    slotType: 'Project Showcase',
    caption:
      'Structured curriculum exercises focused on digital branding, creative storytelling, and online presence.',
    imageUrl: '/src/assets/images/why_jda_structured_learning_1796898008108.jpg',
    aspectClass: 'aspect-[4/3]',
    featuredOnHome: false,
  },
];
