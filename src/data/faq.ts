/**
 * Central FAQ Data
 * Updated with verified address, opening hours, and the 6-course lineup.
 */

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  context: 'home' | 'courses' | 'both';
}

export const faqData: FaqItem[] = [
  {
    id: 'faq-location',
    question: 'Where is Jangalmahal Digital Academy located?',
    answer:
      'Jangalmahal Digital Academy (JDA) is located at Bachurdoba (Near Jolsha Lodge), Jhargram, West Bengal – 721507, India, serving students and learners across Jhargram and the wider Jangalmahal region. Opening hours are 8:00 AM – 9:00 PM.',
    context: 'both',
  },
  {
    id: 'faq-who-can-join',
    question: 'Who can join the courses?',
    answer:
      'Our programs are designed for school students, Higher Secondary students, college students, college graduates, beginners interested in learning computers from the ground up, and adults who want to understand modern technology and AI.',
    context: 'both',
  },
  {
    id: 'faq-courses-available',
    question: 'What courses are available?',
    answer:
      'Jangalmahal Digital Academy currently offers five programs for course information and admission enquiry: (1) Basic Computer Application, (2) Advanced Computer & AI Office Productivity, (3) AI & Digital Marketing Professional, (4) Advanced AI, Digital Marketing & Technology, and (5) Advanced Generative AI. A sixth program, Agentic AI, is Coming Soon and open for launch notifications.',
    context: 'both',
  },
  {
    id: 'faq-beginners',
    question: 'Do beginners need previous computer knowledge?',
    answer:
      'No prior computer knowledge is required to begin learning at JDA. Beginners can start with our Basic Computer Application program, which is structured step-by-step in a supportive, beginner-friendly environment.',
    context: 'both',
  },
  {
    id: 'faq-admission-enquiry',
    question: 'How can I enquire about admission?',
    answer:
      'You can submit an enquiry through our online Admission & Contact form, call us directly at 7001189925, email contact@jangalmahaldigitalacademy.com, or message us via the WhatsApp button available on every page.',
    context: 'both',
  },
  {
    id: 'faq-fees-duration',
    question: 'How can I know the course fees and duration?',
    answer:
      'Exact course fees, batch schedules, and program durations are shared directly during admission enquiry and counselling. [Editable Placeholder — Confirmed fee schedules and batch durations can also be updated in src/data/courses.ts.]',
    context: 'both',
  },
  {
    id: 'faq-syllabus-cert',
    question: 'Where can I review the detailed syllabus and certificate information?',
    answer:
      'Each course page outlines the core learning areas and outcomes. Detailed module breakdowns and verified certificate information are provided during admission counselling and updated directly in our official course catalog once confirmed.',
    context: 'courses',
  },
];
