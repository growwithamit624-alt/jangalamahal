/**
 * Central Course Catalog (6 Courses)
 * Update confirmed fees, durations, syllabus modules, eligibility, and certificate
 * information here. All pages read from this central catalog.
 */

export type CourseIconName = 'monitor' | 'cpu' | 'megaphone' | 'layers' | 'sparkles' | 'bot';
export type CourseStatus = 'available' | 'coming_soon';

export interface SyllabusSection {
  moduleNumber: string;
  title: string;
  statusNote: string;
}

export interface CourseItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  categoryLabel: string;
  status: CourseStatus;
  icon: CourseIconName;
  hasAiVisualAccent?: boolean;
  shortDescription: string;
  overview: string;
  whoCanJoin: string[];
  eligibility: string;
  duration: string;
  fees: string;
  certificateInfo: string;
  learningMethod: string[];
  learningOutcomes: string[];
  practicalActivities: string[];
  syllabus: SyllabusSection[];
}

export const coursesData: CourseItem[] = [
  {
    id: 'basic-computer',
    slug: 'basic-computer-application',
    number: '01',
    title: 'Basic Computer Application',
    shortTitle: 'Basic Computer',
    categoryLabel: 'Foundation Program',
    status: 'available',
    icon: 'monitor',
    shortDescription:
      'A structured foundation program designed to help beginners build comfort, accuracy, and confidence in everyday computer operation and digital literacy.',
    overview:
      'Basic Computer Application introduces learners to essential computer concepts, operating system navigation, everyday office documentation, and responsible internet usage in a clear, step-by-step format suited for first-time learners.',
    whoCanJoin: [
      'School students building foundational computer literacy',
      'Higher Secondary and college students starting from scratch',
      'Complete beginners with no prior computer exposure',
      'Adults wishing to operate computers independently for everyday tasks',
    ],
    eligibility: '[Editable Placeholder — Exact eligibility criteria to be confirmed by JDA]',
    duration: '[Editable Placeholder — Course duration to be confirmed by JDA]',
    fees: '[Editable Placeholder — Course fee structure available upon enquiry at JDA]',
    certificateInfo:
      '[Editable Placeholder — Certificate details will be published here once officially verified by Jangalmahal Digital Academy]',
    learningMethod: [
      'Guided classroom instruction with clear explanations in simple language',
      'Structured hands-on computer practice on essential daily tasks',
      'Step-by-step progression designed specifically for beginners',
      'Doubt-clearing support with personal attention during practice sessions',
    ],
    learningOutcomes: [
      'Understand core computer hardware, software, and file management concepts',
      'Navigate modern operating systems and digital interfaces confidently',
      'Prepare structured documents, spreadsheets, and basic presentations',
      'Use internet tools, email, and digital safety practices responsibly',
    ],
    practicalActivities: [
      '[Editable Placeholder — Structured practical exercises and guided lab assignments to be updated by JDA]',
      '[Editable Placeholder — Everyday digital documentation and file organization tasks]',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Computer Fundamentals & Operating System Basics',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Document Creation & Everyday Office Applications',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Internet Fundamentals, Email & Digital Safety',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Guided Practical Exercises & Revision',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
    ],
  },
  {
    id: 'advanced-computer-ai-office',
    slug: 'advanced-computer-ai-office-productivity',
    number: '02',
    title: 'Advanced Computer & AI Office Productivity',
    shortTitle: 'Computer & AI Productivity',
    categoryLabel: 'Modern Productivity',
    status: 'available',
    icon: 'cpu',
    shortDescription:
      'Combines strong intermediate-to-advanced computer skills with modern Artificial Intelligence tools for smarter office workflows, study, and documentation.',
    overview:
      'Advanced Computer & AI Office Productivity is designed for learners who want to move beyond routine computer usage. The program focuses on structured office software proficiency paired with practical, responsible use of modern AI productivity tools.',
    whoCanJoin: [
      'College students and graduates improving academic and technical productivity',
      'Learners who already know basic computer operations or want a comprehensive track',
      'Working adults seeking modern AI-assisted office workflows',
      'Anyone aiming to work faster and more thoughtfully with digital tools',
    ],
    eligibility: '[Editable Placeholder — Exact eligibility criteria to be confirmed by JDA]',
    duration: '[Editable Placeholder — Course duration to be confirmed by JDA]',
    fees: '[Editable Placeholder — Course fee structure available upon enquiry at JDA]',
    certificateInfo:
      '[Editable Placeholder — Certificate details will be published here once officially verified by Jangalmahal Digital Academy]',
    learningMethod: [
      'Concept-first teaching explaining both traditional software and AI workflows',
      'Practical guided sessions applying tools to real documentation and data tasks',
      'Clear instruction on responsible, accurate review of AI-assisted outputs',
      'Structured assignments to reinforce everyday digital independence',
    ],
    learningOutcomes: [
      'Work efficiently with advanced document formatting, spreadsheets, and presentations',
      'Understand how modern AI tools assist research, writing, organization, and analysis',
      'Structure clear prompts and verify AI outputs critically',
      'Organize cloud files, collaborative workflows, and modern digital routines',
    ],
    practicalActivities: [
      '[Editable Placeholder — Office workflow assignments and AI-assisted documentation exercises to be confirmed by JDA]',
      '[Editable Placeholder — Structured spreadsheet and presentation practice tasks]',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Advanced Office Documentation & Data Organization',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Introduction to Artificial Intelligence for Everyday Productivity',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 03',
        title: 'AI-Assisted Writing, Research & Presentation Workflows',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Cloud Collaboration & Applied Productivity Practice',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
    ],
  },
  {
    id: 'ai-digital-marketing',
    slug: 'ai-digital-marketing-professional',
    number: '03',
    title: 'AI & Digital Marketing Professional',
    shortTitle: 'AI & Digital Marketing',
    categoryLabel: 'Digital Communication & Growth',
    status: 'available',
    icon: 'megaphone',
    shortDescription:
      'Explores modern digital marketing foundations alongside AI-assisted content planning, audience understanding, and structured online presence building.',
    overview:
      'AI & Digital Marketing Professional introduces learners to how organizations, local businesses, and creators communicate online today. It brings together foundational digital marketing principles and modern AI tools in a structured educational setting.',
    whoCanJoin: [
      'College students and graduates interested in digital communication and marketing',
      'Learners curious about how online platforms, search, and digital content work',
      'Small business owners or adults wanting to understand modern digital channels',
      'Students seeking practical skills combining technology and communication',
    ],
    eligibility: '[Editable Placeholder — Exact eligibility criteria to be confirmed by JDA]',
    duration: '[Editable Placeholder — Course duration to be confirmed by JDA]',
    fees: '[Editable Placeholder — Course fee structure available upon enquiry at JDA]',
    certificateInfo:
      '[Editable Placeholder — Certificate details will be published here once officially verified by Jangalmahal Digital Academy]',
    learningMethod: [
      'Clear conceptual lessons on how digital channels and audiences work',
      'Guided practical demonstrations using modern digital and AI planning tools',
      'Structured exercises focused on clarity, ethics, and measurable understanding',
      'Interactive discussions connecting digital concepts to real local and regional contexts',
    ],
    learningOutcomes: [
      'Understand core principles of digital marketing and online audience communication',
      'Explore search visibility, social media strategy, and structured content planning',
      'Use modern AI tools responsibly to assist ideation, copy drafting, and planning',
      'Read basic digital performance indicators and organize structured campaigns',
    ],
    practicalActivities: [
      '[Editable Placeholder — Practical campaign planning and content structuring exercises to be confirmed by JDA]',
      '[Editable Placeholder — Guided AI workflow demonstrations for digital communication]',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Foundations of Digital Marketing & Online Channels',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Content Strategy & AI-Assisted Communication Tools',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Search Visibility, Social Media & Audience Understanding',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Applied Planning & Practical Review',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
    ],
  },
  {
    id: 'advanced-ai-digital-tech',
    slug: 'advanced-ai-digital-marketing-technology',
    number: '04',
    title: 'Advanced AI, Digital Marketing & Technology',
    shortTitle: 'Advanced AI & Tech',
    categoryLabel: 'Comprehensive Modern Track',
    status: 'available',
    icon: 'layers',
    shortDescription:
      'An integrated modern technology learning path uniting deeper AI concepts, digital marketing systems, and contemporary digital tools for serious learners.',
    overview:
      'Advanced AI, Digital Marketing & Technology is crafted for learners ready to build a deeper, well-rounded understanding of modern digital systems—combining applied Artificial Intelligence, structured digital marketing workflows, and contemporary technology tools.',
    whoCanJoin: [
      'College students and graduates aiming for comprehensive modern technology literacy',
      'Learners looking to combine AI workflows with digital marketing and modern tools',
      'Motivated beginners willing to follow a deeper, structured learning roadmap',
      'Adults and independent learners preparing for an AI-enabled digital future',
    ],
    eligibility: '[Editable Placeholder — Exact eligibility criteria to be confirmed by JDA]',
    duration: '[Editable Placeholder — Course duration to be confirmed by JDA]',
    fees: '[Editable Placeholder — Course fee structure available upon enquiry at JDA]',
    certificateInfo:
      '[Editable Placeholder — Certificate details will be published here once officially verified by Jangalmahal Digital Academy]',
    learningMethod: [
      'Progressive multi-stage curriculum connecting foundational concepts to applied tools',
      'Hands-on guided practice across AI workflows, digital platforms, and modern tools',
      'Structured review sessions focused on independent problem-solving',
      'Project-oriented practice aligned with current technology practices',
    ],
    learningOutcomes: [
      'Build integrated fluency across AI tools, digital marketing concepts, and modern software',
      'Design structured workflows that combine multiple digital and AI tools thoughtfully',
      'Understand emerging technology trends and how to keep learning independently',
      'Apply modern digital skills to academic, organizational, or personal technology goals',
    ],
    practicalActivities: [
      '[Editable Placeholder — Integrated multi-tool practical exercises to be confirmed by JDA]',
      '[Editable Placeholder — Capstone-style guided digital workflow activity]',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Modern Digital Ecosystem & Core Technology Foundations',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Applied Artificial Intelligence Workflows & Automation Concepts',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Integrated Digital Marketing Strategy & Toolsets',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Structured Practical Implementation & Evaluation',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
    ],
  },
  {
    id: 'advanced-generative-ai',
    slug: 'advanced-generative-ai',
    number: '05',
    title: 'Advanced Generative AI',
    shortTitle: 'Advanced Generative AI',
    categoryLabel: 'Specialized AI Program',
    status: 'available',
    icon: 'sparkles',
    hasAiVisualAccent: true,
    shortDescription:
      'A focused, structured program dedicated to understanding modern Generative AI systems, structured prompting, multimodal creative tools, and practical everyday AI workflows.',
    overview:
      'Advanced Generative AI helps learners move beyond casual experimentation to develop disciplined fluency with modern Generative AI tools across text, visual ideation, research assistance, and structured digital productivity.',
    whoCanJoin: [
      'College students and graduates eager to build deeper Generative AI literacy',
      'Learners interested in structured prompting and modern multimodal AI workflows',
      'Professionals and educators wanting to integrate Generative AI responsibly into their work',
      'Technology enthusiasts seeking guided, practical Generative AI training in Jhargram',
    ],
    eligibility: '[Editable Placeholder — Exact eligibility criteria to be confirmed by JDA]',
    duration: '[Editable Placeholder — Course duration to be confirmed by JDA]',
    fees: '[Editable Placeholder — Course fee structure available upon enquiry at JDA]',
    certificateInfo:
      '[Editable Placeholder — Certificate details will be published here once officially verified by Jangalmahal Digital Academy]',
    learningMethod: [
      'Clear conceptual walkthroughs explaining how Generative AI systems operate',
      'Hands-on guided practice designing structured prompts and multi-step workflows',
      'Focus on critical evaluation, accuracy checking, and responsible AI habits',
      'Practical demonstrations tailored to academic, creative, and everyday digital tasks',
    ],
    learningOutcomes: [
      'Understand core principles, capabilities, and limitations of modern Generative AI',
      'Structure clear, repeatable prompts for writing, analysis, and ideation',
      'Explore multimodal Generative AI tools for structured digital content and productivity',
      'Verify outputs critically and apply Generative AI ethically and effectively',
    ],
    practicalActivities: [
      '[Editable Placeholder — Structured Generative AI workflow exercises to be confirmed by JDA]',
      '[Editable Placeholder — Guided multimodal prompting and evaluation activities]',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Foundations of Modern Generative AI',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Structured Prompt Design & Iterative Reasoning',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Multimodal AI Tools & Applied Digital Workflows',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Responsible Usage, Verification & Practical Exercises',
        statusNote: '[Detailed topic list editable in src/data/courses.ts]',
      },
    ],
  },
  {
    id: 'agentic-ai',
    slug: 'agentic-ai',
    number: '06',
    title: 'Agentic AI',
    shortTitle: 'Agentic AI',
    categoryLabel: 'Future Launch Program',
    status: 'coming_soon',
    icon: 'bot',
    hasAiVisualAccent: true,
    shortDescription:
      'Planned for a future launch at Jangalmahal Digital Academy—an upcoming forward-looking program exploring autonomous AI workflows, multi-step reasoning agents, and next-generation digital systems.',
    overview:
      'Agentic AI is currently in curriculum planning for a future launch at Jangalmahal Digital Academy. Once finalized, it will introduce learners to the emerging world of goal-driven AI systems, structured tool-use concepts, and multi-step automated workflows.',
    whoCanJoin: [
      'Learners who wish to be notified as soon as the Agentic AI curriculum launches',
      'Students and technology enthusiasts following next-generation AI education in Jhargram',
    ],
    eligibility: '[Coming Soon — Eligibility details will be announced upon program launch]',
    duration: '[Coming Soon — Duration will be announced upon program launch]',
    fees: '[Coming Soon — Fee details will be announced upon program launch]',
    certificateInfo:
      '[Coming Soon — Program structure and verified certificate details will be shared upon official launch]',
    learningMethod: [
      'Curriculum currently under development by Jangalmahal Digital Academy',
      'Register your interest via Get Notified to receive updates when admissions open',
    ],
    learningOutcomes: [
      'Detailed learning outcomes will be published prior to official batch launch',
      'Focus areas planned around modern agentic workflows and structured AI systems',
    ],
    practicalActivities: [
      '[Coming Soon — Practical lab activities will be announced at launch]',
    ],
    syllabus: [
      {
        moduleNumber: 'Planned Track',
        title: 'Curriculum Under Preparation — Launching Soon',
        statusNote: '[Detailed syllabus will be published ahead of official launch]',
      },
    ],
  },
];

export const courseInterestOptions = [
  ...coursesData
    .filter((c) => c.status === 'available')
    .map((c) => c.title),
  'Agentic AI (Notify on Launch)',
  'Not Decided / Need Guidance',
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return coursesData.find((course) => course.slug === slug);
}
