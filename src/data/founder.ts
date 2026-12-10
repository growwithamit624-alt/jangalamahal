/**
 * Central Founder / Trainer Profile Data
 * Verified details for Amit Biswas, Founder & Lead Trainer, Jangalmahal Digital Academy.
 */

export type ExpertiseIconKey = 'monitor' | 'sparkles' | 'layers' | 'trending';

export interface FounderExpertiseItem {
  title: string;
  icon: ExpertiseIconKey;
}

export const founderData = {
  /**
   * Set photoUrl to the official photograph path (e.g. '/amit-biswas.jpg')
   * once supplied in /public. When empty, a clean executive portrait placeholder is rendered.
   */
  photoUrl: '/assets/aistudio/1000133504_b44a15e3.png',
  photoAlt: 'Amit Biswas — Founder & Lead Trainer, Jangalmahal Digital Academy',

  eyebrow: 'GUIDED MENTORSHIP',
  sectionHeading: 'Meet Your Trainer',

  name: 'Amit Biswas',
  role: 'Founder & Lead Trainer, Jangalmahal Digital Academy',
  location: 'Jhargram, West Bengal',
  designation: 'Founder & Lead Trainer, Jangalmahal Digital Academy · Jhargram, West Bengal',

  experienceBadgeValue: '~8 Years',
  experienceBadgeLabel: 'Industry Experience',

  shortIntroduction:
    'Amit Biswas is a Digital Marketing Professional, Performance Marketer and AI Video Creator with approximately 8 years of industry experience. His professional expertise includes Meta Ads, digital advertising, lead generation, marketing strategy and AI-powered content creation. Through Jangalmahal Digital Academy, he aims to make modern computer education, Artificial Intelligence and digital technology accessible to learners in Jhargram and across the Jangalmahal region.',

  fullIntroduction: [
    'Amit Biswas is a Digital Marketing Professional, Performance Marketer and AI Video Creator with approximately 8 years of industry experience. His professional expertise includes Meta Ads, digital advertising, lead generation, marketing strategy and AI-powered content creation.',
    'Through Jangalmahal Digital Academy, he aims to make modern computer education, Artificial Intelligence and digital technology accessible to learners in Jhargram and across the Jangalmahal region.',
  ],

  experienceSummary:
    'Approximately 8 years of professional experience in digital marketing, performance advertising, lead generation, digital strategy and AI-powered content creation.',

  teachingPhilosophy: [
    {
      title: 'Clarity Before Complexity',
      description:
        'Complex digital and AI concepts are broken down into calm, understandable steps so beginners never feel overwhelmed.',
    },
    {
      title: 'Structured Practice Over Rote Learning',
      description:
        'Learners build lasting capability when every concept is reinforced through guided hands-on computer practice rather than memorization.',
    },
    {
      title: 'Responsible Modern Technology Literacy',
      description:
        'Students learn not only how to use computers and AI tools, but also how to think critically and apply technology thoughtfully in education and everyday life.',
    },
  ],

  areasOfExpertise: [
    {
      title: 'Computer Education & Digital Fundamentals',
      icon: 'monitor',
    },
    {
      title: 'Artificial Intelligence (AI) Tools & Literacy',
      icon: 'sparkles',
    },
    {
      title: 'Digital Productivity & Modern Office Workflows',
      icon: 'layers',
    },
    {
      title: 'Digital Marketing Foundations',
      icon: 'trending',
    },
  ] as FounderExpertiseItem[],

  academyVisionNote:
    'To bring thoughtful, modern computer and AI education to Jhargram and the wider Jangalmahal region—ensuring local learners have access to structured, forward-looking technology education close to home.',
};
