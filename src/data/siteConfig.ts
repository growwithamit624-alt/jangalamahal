/**
 * Central Academy Configuration
 * Verified academy contact details, WhatsApp integration, and editorial visuals.
 */

export interface SocialLink {
  platform: 'facebook' | 'instagram';
  name: string;
  handle: string;
  url: string;
  isConfigured: boolean;
}

export const siteConfig = {
  brandName: 'Jangalmahal Digital Academy',
  shortName: 'JDA',
  category: 'Modern Computer & AI Education Institute',
  sloganBn: 'শুধু কম্পিউটার শিক্ষা নয়, AI ও আধুনিক প্রযুক্তির পথে আগামীর প্রস্তুতি।',
  heroSubtitleBn:
    'Modern Computer Education, Artificial Intelligence ও Digital Marketing—শিখুন সহজভাবে, বাস্তব প্রয়োগের মাধ্যমে।',
  locationShort: 'Jhargram, West Bengal, India',
  serviceArea: 'Jhargram and the wider Jangalmahal region, West Bengal',

  /**
   * OFFICIAL JDA LOGO ASSET
   */
  logoUrl: '/assets/aistudio/Untitled_Design__1___1__30b4ee0d.png',

  /**
   * VERIFIED CONTACT DETAILS
   */
  contact: {
    phoneDisplay: '7001189925',
    phoneHref: 'tel:+917001189925',
    emailDisplay: 'contact@jangalmahaldigitalacademy.com',
    emailHref: 'mailto:contact@jangalmahaldigitalacademy.com',
    addressLine1: 'Bachurdoba (Near Jolsha Lodge),',
    addressLine2: 'Jhargram, West Bengal – 721507, India.',
    addressShort: 'Bachurdoba (Near Jolsha Lodge), Jhargram, West Bengal – 721507',
    pinCode: '721507',
    officeHours: '8:00 AM – 9:00 PM',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Bachurdoba+Near+Jolsha+Lodge+Jhargram+West+Bengal+721507+India',
  },

  /**
   * WHATSAPP CONFIGURATION (Live Verified Number)
   */
  whatsapp: {
    numberDigits: '917001189925',
    displayNumber: '+91 7001189925',
    prefilledMessage:
      'Hello Jangalmahal Digital Academy, I would like to know more about your courses and admission process.',
  },

  /**
   * SOCIAL MEDIA LINKS (Verified Official Channels)
   */
  socialLinks: [
    {
      platform: 'facebook',
      name: 'Facebook',
      handle: '@jangalmahaldigitalacademy',
      url: 'https://www.facebook.com/jangalmahaldigitalacademy/',
      isConfigured: true,
    },
    {
      platform: 'instagram',
      name: 'Instagram',
      handle: '@jangalmahaldigitalacademy',
      url: 'https://www.instagram.com/jangalmahaldigitalacademy/',
      isConfigured: true,
    },
  ] as SocialLink[],

  /**
   * EDITORIAL VISUAL ASSETS
   */
  visuals: {
    heroLab: '/src/assets/images/hero_jda_learning_lab_1796898008440.jpg',
    aiTechnology: '/src/assets/images/ai_modern_tech_interface_1796898005654.jpg',
    aboutWorkstation: '/src/assets/images/about_computer_workstation_1796898006744.jpg',
    whyJdaCurriculum: '/src/assets/images/why_jda_structured_learning_1796898008108.jpg',
  },
};

export function getWhatsAppUrl(customMessage?: string): string {
  const digits = siteConfig.whatsapp.numberDigits.replace(/[^0-9]/g, '');
  const text = encodeURIComponent(customMessage || siteConfig.whatsapp.prefilledMessage);
  return `https://wa.me/${digits}?text=${text}`;
}
