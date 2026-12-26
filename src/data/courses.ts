/**
 * Central Course Catalog (6 Courses)
 * Preserves all existing course names, durations, syllabus structures, and practical focus,
 * with detailed expandable modules, recommended backgrounds, career guidance, and
 * verification-safe per-course certificate configuration.
 */

export type CourseIconName = 'monitor' | 'cpu' | 'megaphone' | 'layers' | 'sparkles' | 'bot';
export type CourseStatus = 'available' | 'coming_soon';
export const ADMISSION_STATUS_LABEL = 'ADMISSION GOING ON';

export type CareerAreaIcon =
  | 'briefcase'
  | 'file-text'
  | 'table'
  | 'mail'
  | 'clipboard-check'
  | 'layout-dashboard'
  | 'sparkles'
  | 'workflow'
  | 'pen-tool'
  | 'image'
  | 'video'
  | 'globe'
  | 'folder-kanban'
  | 'handshake'
  | 'megaphone'
  | 'compass';

export interface SyllabusSection {
  moduleNumber: string;
  title: string;
  summary: string;
  topics: string[];
  practicalProject?: string;
}

export interface CareerFocusHighlight {
  summary: string;
  focusAreas: string[];
}

export interface CareerApplicationGroup {
  title: string;
  subtitle: string;
  icon: CareerAreaIcon;
  items: string[];
}

export interface CareerDevelopmentPhase {
  phaseLabel: string;
  title: string;
  summary: string;
  topics: string[];
}

export interface CourseCareerGuidance {
  sectionTitle: string;
  durationBadge?: string;
  introduction: string;
  skillToWorkSummary: string;
  applicationGroups?: CareerApplicationGroup[];
  phases?: CareerDevelopmentPhase[];
  phasesConnectionNote?: string;
  positioningTitle: string;
  positioningBadge: string;
  positioningDescription: string;
  portfolioOrReadinessTitle: string;
  portfolioOrReadinessPoints: string[];
}

/**
 * Per-course Certificate & Recognition configuration.
 * Keep unverified fields as empty strings ('') — empty fields remain strictly
 * unpublished on the public website until official verified documents are added.
 */
export interface CourseCertificateConfig {
  title: string;
  imageUrl: string;
  imageAlt: string;
  issuingAuthority: string;
  recognitionDetails: string;
  verificationInfo: string;
  publicSummary: string;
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
  recommendedBackground: string;
  duration: string;
  fees: string;
  certificate: CourseCertificateConfig;
  careerFocus?: CareerFocusHighlight;
  learningMethod: string[];
  learningOutcomes: string[];
  practicalActivities: string[];
  syllabus: SyllabusSection[];
  careerGuidance?: CourseCareerGuidance;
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
    recommendedBackground: 'Beginner-friendly. No prior computer knowledge required.',
    duration: '6 Months',
    fees: 'Shared upon admission enquiry at JDA',
    certificate: {
      title: 'Course Completion Certificate — Basic Computer Application',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'Basic Computer Application illustrative course completion certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Learners who complete the 6-month structured training and guided practical exercises receive course completion documentation from Jangalmahal Digital Academy. Illustrative sample preview shown; verified certificate details are shared during admission counselling.',
    },
    careerFocus: {
      summary:
        'Build foundational workplace readiness through computer operations, office documentation, data entry and essential digital skills.',
      focusAreas: [
        'Computer Operations',
        'Office Documentation',
        'Data Entry',
        'Basic Job Readiness',
      ],
    },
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
      'Guided lab assignments covering folder organization, keyboard accuracy, and operating system settings',
      'Hands-on preparation of formatted letters, CVs, resumes, official documents, and basic Excel record sheets',
      'Structured email composition, attachment handling, and digital workplace practice sessions',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Computer Fundamentals & Operating System Basics',
        summary:
          'Introduces core hardware components, software concepts, desktop navigation, and clean file management for complete beginners.',
        topics: [
          'Core computer hardware, input/output devices, and essential software concepts',
          'Navigating modern desktop interfaces, windows, and system settings confidently',
          'Structured file and folder organization, copying, renaming, and safe storage habits',
          'Keyboard familiarity, typing discipline, and everyday computer operation routines',
        ],
        practicalProject:
          'Organizing a structured personal and office directory tree with guided file management exercises.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Document Creation & Everyday Office Applications',
        summary:
          'Builds everyday accuracy in MS Word document formatting, basic Excel spreadsheets, and introductory slide presentations.',
        topics: [
          'MS Word document preparation, page layout, formatting, tables, and printing essentials',
          'Drafting CVs, resumes, applications, and neat official documents',
          'Basic Excel spreadsheet navigation, data entry, simple calculations, and record tables',
          'Creating clean, readable introductory presentations for study or office tasks',
        ],
        practicalProject:
          'Preparing a formatted personal CV, an official letter, and a structured Excel record sheet.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Internet Fundamentals, Email & Digital Safety',
        summary:
          'Develops confident web browsing, formal email communication, and responsible online safety habits.',
        topics: [
          'Effective web browsing, online information search, and safe file downloads',
          'Professional email account usage, writing clear messages, and managing attachments',
          'Digital workplace etiquette, password hygiene, and recognizing common online risks',
          'Responsible everyday use of online forms and essential digital services',
        ],
        practicalProject:
          'Drafting and formatting structured workplace emails with properly named document attachments.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Guided Practical Exercises & Revision',
        summary:
          'Consolidates all computer, office, and communication skills through structured lab practice and job-readiness guidance.',
        topics: [
          'End-to-end revision of operating system navigation, Word, Excel, and email tasks',
          'Timed accuracy exercises for data entry and structured office documentation',
          'Basic job application preparation and introductory interview readiness guidance',
          'Personal doubt-clearing and practical confidence review with trainer feedback',
        ],
        practicalProject:
          'Complete foundation practical assessment combining formatted documentation, spreadsheet records, and workplace communication.',
      },
    ],
    careerGuidance: {
      sectionTitle: 'Career Foundation & Job Readiness',
      durationBadge: '6 Months',
      introduction:
        'This program builds reliable everyday computer fluency and workplace readiness. Learners understand how foundational document, spreadsheet, and email skills translate directly into entry-level office support and administrative environments.',
      skillToWorkSummary:
        'Connect classroom practice in operating systems, MS Word, basic Excel, and email directly to structured office routines, accurate record handling, and confident job preparation.',
      applicationGroups: [
        {
          title: 'Office Support & Data Entry Work',
          subtitle: 'Entry-level administrative and operational tasks',
          icon: 'briefcase',
          items: [
            'Basic computer operator and office assistant work',
            'Data entry and documentation-related work',
          ],
        },
        {
          title: 'Document & Record Preparation',
          subtitle: 'Structured day-to-day office file handling',
          icon: 'file-text',
          items: [
            'MS Word document preparation',
            'Basic Excel spreadsheet and record management',
            'CV, resume and official document preparation',
          ],
        },
        {
          title: 'Workplace Communication & Job Readiness',
          subtitle: 'Practical preparation for office environments',
          icon: 'mail',
          items: [
            'Email communication and digital workplace readiness',
            'Basic job application and interview preparation guidance',
          ],
        },
      ],
      positioningTitle: 'Realistic Scope on Independent Work',
      positioningBadge: 'Introductory Perspective Only',
      positioningDescription:
        'Basic Computer Application is structured as a foundational computer literacy and job-readiness program—not a professional freelancing course. Simple computer-based independent work (such as basic typing, formatting, or straightforward data entry tasks) is introduced strictly as an introductory possibility alongside core office readiness.',
      portfolioOrReadinessTitle: 'Demonstrating Your Foundation Skills',
      portfolioOrReadinessPoints: [
        'Prepare a clean personal CV/resume and sample formatted official letters in MS Word.',
        'Maintain neat sample record sheets in Excel demonstrating accuracy and organization.',
        'Practice clear professional email etiquette and structured responses for entry-level interviews.',
      ],
    },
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
    recommendedBackground: 'Basic computer knowledge is recommended.',
    duration: '6 Months',
    fees: 'Shared upon admission enquiry at JDA',
    certificate: {
      title: 'Course Completion Certificate — Advanced Computer & AI Office Productivity',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'Advanced Computer & AI Office Productivity illustrative course completion certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Learners who complete the 6-month structured productivity curriculum and applied lab assignments receive course completion documentation from Jangalmahal Digital Academy. Illustrative sample preview shown; verified certificate details are shared during admission counselling.',
    },
    careerFocus: {
      summary:
        'Develop practical skills for digital office operations, spreadsheet management, AI-assisted productivity and data-related services.',
      focusAreas: [
        'Digital Office Management',
        'Advanced Excel & Google Sheets',
        'AI-powered Productivity',
        'Data Management Services',
      ],
    },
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
      'Advanced Excel data organization, formula-driven trackers, and dashboard preparation exercises',
      'AI-assisted report drafting, document structuring, and presentation workflow assignments',
      'Google Sheets collaboration, cloud file organization, and repetitive office task streamlining tasks',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Advanced Office Documentation & Data Organization',
        summary:
          'Deepens proficiency in professional document layouts, structured Excel spreadsheets, dashboards, and clean data management.',
        topics: [
          'Advanced document formatting, styles, headers, tables, and structured report layouts',
          'Advanced Excel formulas, sorting, filtering, data validation, and dashboard-related work',
          'Spreadsheet-based record management for office administration and reporting',
          'Organizing clean, error-checked datasets for day-to-day operational clarity',
        ],
        practicalProject:
          'Building a multi-sheet Excel tracker and visual summary dashboard for structured office records.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Introduction to Artificial Intelligence for Everyday Productivity',
        summary:
          'Explains how modern AI tools work in everyday study and office routines, focusing on clarity, accuracy, and verification.',
        topics: [
          'Understanding practical Artificial Intelligence capabilities and limitations in office work',
          'Structuring clear, goal-oriented prompts for accurate productivity assistance',
          'Critical review, fact-checking, and responsible human editing of AI-assisted outputs',
          'Identifying repetitive office tasks suited for AI-supported streamlining',
        ],
        practicalProject:
          'Designing a reusable prompt toolkit for routine summaries, correspondence, and structured checklists.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'AI-Assisted Writing, Research & Presentation Workflows',
        summary:
          'Combines office suites with modern AI tools to produce structured reports, polished documents, and clear presentations faster.',
        topics: [
          'AI-assisted drafting, outlining, and editing for professional reports and office documents',
          'Structured research organization, note synthesis, and document summarization',
          'Designing clear, well-paced slide presentations supported by AI planning workflows',
          'Maintaining consistent tone, formatting, and factual accuracy across deliverables',
        ],
        practicalProject:
          'Producing an end-to-end AI-assisted office report paired with an executive summary presentation.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Cloud Collaboration & Applied Productivity Practice',
        summary:
          'Integrates Google Sheets, cloud storage, shared documentation, and repetitive workflow automation for modern digital offices.',
        topics: [
          'Google Sheets data management, sharing permissions, and live collaborative editing',
          'Cloud file organization, version hygiene, and digital office management routines',
          'Practical streamlining of repetitive documentation and record-keeping workflows',
          'Preparing sample work for office administration roles and independent document/sheet services',
        ],
        practicalProject:
          'Creating a collaborative Google Sheets data system paired with a streamlined cloud document folder.',
      },
    ],
    careerGuidance: {
      sectionTitle: 'Professional Skills & Work Opportunities',
      durationBadge: '6 Months',
      introduction:
        'Designed for modern office environments, this pathway shows how advanced spreadsheet proficiency, cloud collaboration, and AI-assisted documentation elevate learners into efficient, well-organized workplace contributors.',
      skillToWorkSummary:
        'Apply Excel dashboards, Google Sheets organization, and AI-supported drafting and automation to handle administrative reporting, structured data workflows, and routine productivity tasks with greater clarity.',
      applicationGroups: [
        {
          title: 'Data & Spreadsheet Management',
          subtitle: 'Structured reporting and analytical organization',
          icon: 'layout-dashboard',
          items: [
            'Advanced Excel and dashboard-related work',
            'Google Sheets and data management',
            'Spreadsheet-based record management',
          ],
        },
        {
          title: 'AI-Assisted Office Workflows',
          subtitle: 'Faster documentation and smarter routine execution',
          icon: 'workflow',
          items: [
            'Office productivity and digital office management',
            'AI-assisted reports, documents and presentations',
            'Repetitive office task automation',
          ],
        },
        {
          title: 'Workplace Roles & Independent Services',
          subtitle: 'Practical career preparation and service exploration',
          icon: 'briefcase',
          items: [
            'Office administration and data management job preparation',
            'Introduction to independent Excel, Google Sheets and document-based services',
          ],
        },
      ],
      positioningTitle: 'Independent Productivity & Data Services',
      positioningBadge: 'Realistic Course-Level Guidance',
      positioningDescription:
        'Alongside preparing for office administration and data management roles, learners are guided on how they may explore independent Excel, Google Sheets, spreadsheet structuring, and professional document services. Guidance remains grounded, realistic, and matched strictly to the office productivity skills developed in this program.',
      portfolioOrReadinessTitle: 'Building Practical Proof of Capability',
      portfolioOrReadinessPoints: [
        'Compile sample Excel dashboards and clean Google Sheets trackers created during lab practice.',
        'Organize sample AI-assisted reports and polished presentations demonstrating structured editing and verification.',
        'Document practical workflow improvements that reduce manual repetition in office documentation.',
      ],
    },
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
    recommendedBackground: 'Basic computer and internet familiarity is recommended.',
    duration: 'Shared upon admission enquiry',
    fees: 'Shared upon admission enquiry at JDA',
    certificate: {
      title: 'Course Completion Certificate — AI & Digital Marketing Professional',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'AI & Digital Marketing Professional illustrative course completion certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Learners who complete the structured curriculum and guided campaign planning exercises receive course completion documentation from Jangalmahal Digital Academy. Illustrative sample preview shown; verified certificate details are shared during admission counselling.',
    },
    careerFocus: {
      summary:
        'Build structured foundations in digital marketing channels, AI-assisted content planning, search visibility and audience communication.',
      focusAreas: [
        'Digital Marketing Foundations',
        'AI-Assisted Content Planning',
        'Search & Social Visibility',
        'Campaign Organization',
      ],
    },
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
      'Structured campaign planning and monthly social media content calendar exercises',
      'Guided AI workflow demonstrations for audience research, ideation, and copy structuring',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Foundations of Digital Marketing & Online Channels',
        summary:
          'Covers how modern online channels connect organizations, regional businesses, and audiences.',
        topics: [
          'Core digital marketing landscape and key online communication channels',
          'Understanding target audiences, customer intent, and regional market context',
          'Structuring a clear online brand presence with ethical communication standards',
        ],
        practicalProject:
          'Mapping a digital channel overview and audience profile for a sample local business.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Content Strategy & AI-Assisted Communication Tools',
        summary:
          'Teaches disciplined content planning paired with responsible AI assistance for ideation and drafting.',
        topics: [
          'Structured content calendars, messaging pillars, and post formatting',
          'Using modern AI tools responsibly for topic ideation and clear copy drafting',
          'Reviewing and refining AI-assisted messaging to match brand voice and accuracy',
        ],
        practicalProject:
          'Building a 30-day AI-assisted content calendar with drafted copy and audience goals.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Search Visibility, Social Media & Audience Understanding',
        summary:
          'Explores how search visibility and social platforms support organic discoverability and engagement.',
        topics: [
          'Search visibility fundamentals, keyword relevance, and clear page structure',
          'Social media platform dynamics, consistency, and meaningful audience interaction',
          'Reading basic engagement and reach indicators to evaluate what resonates',
        ],
        practicalProject:
          'Conducting a structured keyword and social visibility review for a sample organization.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Applied Planning & Practical Review',
        summary:
          'Brings together digital channels, content planning, and basic performance metrics into a cohesive plan.',
        topics: [
          'Organizing structured campaign plans with realistic goals and schedules',
          'Interpreting core digital performance indicators calmly and accurately',
          'Practical review sessions and trainer feedback on campaign organization',
        ],
        practicalProject:
          'Presenting a complete starter digital marketing and content communication plan.',
      },
    ],
    careerGuidance: {
      sectionTitle: 'Digital Communication & Career Pathways',
      introduction:
        'Learners explore how structured digital marketing foundations and AI-assisted content planning support local businesses, organizations, and entry-level digital communication roles.',
      skillToWorkSummary:
        'Translate audience research, structured content calendars, search visibility fundamentals, and performance review into organized campaign planning exercises.',
      applicationGroups: [
        {
          title: 'Online Presence & Content Planning',
          subtitle: 'Structured communication across digital platforms',
          icon: 'megaphone',
          items: [
            'Social media content calendar planning and drafting',
            'AI-assisted ideation and structured copy drafting',
            'Brand communication basics for regional and local businesses',
          ],
        },
        {
          title: 'Search & Campaign Understanding',
          subtitle: 'Reading digital signals and organizing efforts',
          icon: 'compass',
          items: [
            'Search visibility fundamentals and keyword organization',
            'Structured campaign planning and basic performance metric review',
            'Entry-level digital marketing assistant readiness',
          ],
        },
      ],
      positioningTitle: 'Practical Direction & Independent Exploration',
      positioningBadge: 'Foundation to Applied Practice',
      positioningDescription:
        'Students understand how to support small businesses, personal brands, or entry-level digital teams through clear content planning and campaign structure—always grounded in ethical marketing practice rather than exaggerated promises.',
      portfolioOrReadinessTitle: 'Demonstrating Your Marketing Practice',
      portfolioOrReadinessPoints: [
        'Organize sample social media content plans and audience outlines created during class.',
        'Maintain documented campaign planning exercises showing clear objectives and structure.',
      ],
    },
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
    recommendedBackground: 'Basic computer and internet familiarity is recommended.',
    duration: '12 Months',
    fees: 'Shared upon admission enquiry at JDA',
    certificate: {
      title: 'Course Completion Certificate — Advanced AI, Digital Marketing & Technology',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'Advanced AI, Digital Marketing & Technology illustrative course completion certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Learners who complete the 12-month comprehensive program—including Months 1–10 technical modules and the Months 11–12 professional evaluation—receive course completion documentation from Jangalmahal Digital Academy. Illustrative sample preview shown; verified certificate details are shared during admission counselling.',
    },
    careerFocus: {
      summary:
        'Develop professional capabilities across digital marketing, performance advertising, website development, marketing automation, client services and freelancing.',
      focusAreas: [
        'Digital Marketing',
        'Meta Ads & Lead Generation',
        'Website Development',
        'AI Automation',
        'Freelancing & Client Acquisition',
      ],
    },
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
      'Integrated multi-tool practical projects uniting AI workflows, website building, and digital marketing systems',
      'Capstone client project simulation, proposal documentation, and evaluated final presentation in Months 11–12',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Modern Digital Ecosystem & Core Technology Foundations',
        summary:
          'Establishes strong modern digital fluency, website development fundamentals, and structured technology workflows.',
        topics: [
          'Core digital ecosystem architecture and modern web & cloud productivity foundations',
          'Website and landing page development fundamentals for digital presence',
          'Structuring organized digital assets, documentation, and technical problem-solving habits',
          'Connecting foundational technology tools with real business and organizational workflows',
        ],
        practicalProject:
          'Planning and building a clean structured website or landing page prototype for a digital brand.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Applied Artificial Intelligence Workflows & Automation Concepts',
        summary:
          'Explores applied AI workflows, creative content production, and marketing automation systems.',
        topics: [
          'Applied Artificial Intelligence workflows for research, content creation, and productivity',
          'Designing repeatable multi-step AI workflows and marketing automation concepts',
          'Quality verification, structured prompting, and responsible AI deployment',
          'Integrating AI tools smoothly into everyday digital operations',
        ],
        practicalProject:
          'Designing an applied AI-assisted workflow connecting content generation and routine task automation.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Integrated Digital Marketing Strategy & Toolsets',
        summary:
          'Covers digital marketing systems, Meta Ads & lead generation fundamentals, and measurable campaign workflows.',
        topics: [
          'Comprehensive digital marketing strategy, audience funnels, and online channel alignment',
          'Meta Ads, digital advertising fundamentals, and structured lead generation workflows',
          'Content strategy, conversion-focused landing pages, and campaign tracking fundamentals',
          'Evaluating campaign performance data and refining strategy systematically',
        ],
        practicalProject:
          'Creating an integrated digital marketing and lead generation campaign blueprint with sample creatives.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Structured Practical Implementation & Evaluation',
        summary:
          'Culminates in Months 11–12 freelancing fundamentals, client project simulations, portfolio case studies, and formal evaluation.',
        topics: [
          'Connecting Months 1–10 AI, marketing, and technology skills into clear professional services',
          'Month 11: Freelancing fundamentals, profile setup, service packaging, outreach, and proposals',
          'Month 12: Client project simulation, quotations, case studies, and interview preparation',
          'Final project presentation and structured professional evaluation with mentor feedback',
        ],
        practicalProject:
          'End-to-end simulated client capstone project, documented case study portfolio, and final evaluated presentation.',
      },
    ],
    careerGuidance: {
      sectionTitle: 'Freelancing & Career Development',
      durationBadge: '12 Months',
      introduction:
        'Following ten months of applied training across Artificial Intelligence, Digital Marketing, and Modern Technology, the final two-month professional development phase bridges technical execution with structured freelancing workflows, portfolio building, and career readiness.',
      skillToWorkSummary:
        'Connect every technical, AI, and digital marketing capability learned across Months 1–10 into packaged services, documented case studies, simulated client projects, and confident professional presentation.',
      phasesConnectionNote:
        'Months 11 & 12 directly synthesize the AI workflows, digital marketing systems, and technology projects completed during Months 1–10—turning practical classroom outputs into structured portfolio proof and professional readiness.',
      phases: [
        {
          phaseLabel: 'MONTH 11',
          title: 'Freelancing Fundamentals & Client Acquisition',
          summary:
            'Establishing a clear professional identity, service scope, portfolio foundation, and structured outreach habits.',
          topics: [
            'Introduction to freelancing and online work opportunities',
            'Identifying relevant skills and professional services',
            'Freelancing platform introduction',
            'Professional profile creation',
            'Portfolio development',
            'Service packaging and pricing fundamentals',
            'Client research and outreach',
            'Proposal writing',
            'Client communication',
            'Understanding client requirements',
          ],
        },
        {
          phaseLabel: 'MONTH 12',
          title: 'Practical Freelancing & Career Development',
          summary:
            'Applying professional project management, client simulations, documentation, and formal career evaluation.',
          topics: [
            'Client acquisition strategies',
            'Client communication and negotiation fundamentals',
            'Project planning and management',
            'Quotation and professional documentation',
            'Practical client project simulation',
            'Portfolio and case study development',
            'Freelancing profile improvement',
            'Interview and professional presentation preparation',
            'Final project presentation and professional evaluation',
          ],
        },
      ],
      positioningTitle: 'Structured Path to Independent & Entry-Level Opportunities',
      positioningBadge: 'Months 11–12 Capstone Track',
      positioningDescription:
        'Rather than treating freelancing as an isolated shortcut, this 12-month program dedicates Months 11 and 12 to turning real technical and marketing work from Months 1–10 into clear proposals, realistic quotations, simulated client projects, and refined interviews—preparing learners to explore both independent services and digital career roles responsibly.',
      portfolioOrReadinessTitle: 'Key Outputs Completed in the Final Phase',
      portfolioOrReadinessPoints: [
        'A structured digital portfolio and documented case studies grounded in Months 1–10 practical work.',
        'Ready-to-refine service descriptions, proposal templates, and professional quotation documentation.',
        'Completed practical client project simulation, interview readiness practice, and final evaluated presentation.',
      ],
    },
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
    recommendedBackground: 'Basic computer and internet familiarity is recommended.',
    duration: '6 Months',
    fees: 'Shared upon admission enquiry at JDA',
    certificate: {
      title: 'Course Completion Certificate — Advanced Generative AI',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'Advanced Generative AI illustrative course completion certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Learners who complete the 6-month structured Generative AI program and final creative portfolio receive course completion documentation from Jangalmahal Digital Academy. Illustrative sample preview shown; verified certificate details are shared during admission counselling.',
    },
    careerFocus: {
      summary:
        'Explore creative opportunities in AI content production, image generation, video creation, portfolio development and creative services.',
      focusAreas: [
        'AI Creative Production',
        'AI Video & Advertisement Creation',
        'Graphic Design',
        'Creative Portfolio & Freelancing',
      ],
    },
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
      'Guided multimodal AI production exercises spanning copywriting, ad scripts, product visuals, and short AI video ads',
      'Curated creative portfolio assembly combining visual design, presenter/avatar videos, and AI landing page prototypes',
    ],
    syllabus: [
      {
        moduleNumber: 'Module 01',
        title: 'Foundations of Modern Generative AI',
        summary:
          'Builds clear conceptual fluency in how modern Generative AI models generate text, visuals, audio, and video.',
        topics: [
          'Core principles, capabilities, and real-world limitations of modern Generative AI systems',
          'Overview of text, image, audio, video, and web creation AI tools',
          'Understanding creative briefs, brand alignment, and structured digital workflows',
        ],
        practicalProject:
          'Mapping a multi-format Generative AI creative concept from brief to structured asset plan.',
      },
      {
        moduleNumber: 'Module 02',
        title: 'Structured Prompt Design & Iterative Reasoning',
        summary:
          'Teaches disciplined, repeatable prompting for high-clarity AI copywriting, scripts, and visual direction.',
        topics: [
          'Structured prompt engineering frameworks for consistent, high-quality outputs',
          'AI copywriting, storytelling frameworks, and advertisement script creation',
          'Iterative refinement techniques for precise visual styling and creative control',
        ],
        practicalProject:
          'Writing a complete multi-format campaign copy and advertisement script set using structured prompts.',
      },
      {
        moduleNumber: 'Module 03',
        title: 'Multimodal AI Tools & Applied Digital Workflows',
        summary:
          'Hands-on creation across AI imagery, product visuals, video ads, avatars, animation, and AI landing pages.',
        topics: [
          'AI image generation, graphic design assets, AI model creation, and product photography',
          'AI video advertisements, UGC-style video production, and AI avatar/presenter videos',
          'AI animation, short-film visual storytelling, and AI website & landing page creation',
        ],
        practicalProject:
          'Producing a sample AI product visual suite, short promotional video ad, and landing page prototype.',
      },
      {
        moduleNumber: 'Module 04',
        title: 'Responsible Usage, Verification & Practical Exercises',
        summary:
          'Focuses on ethical AI standards, output verification, creative portfolio curation, and client readiness.',
        topics: [
          'Critical output verification, copyright awareness, and ethical Generative AI practices',
          'Assembling a curated creative portfolio showcasing scripts, visuals, videos, and web pages',
          'Practical client project preparation, creative service packaging, and clear client communication',
        ],
        practicalProject:
          'Final curated Generative AI Creative Portfolio presentation ready to showcase practical capabilities.',
      },
    ],
    careerGuidance: {
      sectionTitle: 'Creative Portfolio & Freelancing',
      durationBadge: '6 Months',
      introduction:
        'Focused on creative AI content production and portfolio-driven independent work, this track helps learners organize their practical creative projects—from scripts and visuals to AI video ads and landing pages—into a showcase ready for creative exploration.',
      skillToWorkSummary:
        'Connect hands-on multimodal Generative AI projects directly to creative content production, client-ready presentation, and a curated portfolio that demonstrates tangible visual and storytelling capability.',
      applicationGroups: [
        {
          title: 'Copywriting, Visual Design & Product Imagery',
          subtitle: 'AI-assisted creative messaging and visual production',
          icon: 'image',
          items: [
            'AI copywriting and advertisement script creation',
            'AI image generation and creative design',
            'AI model creation and product photography',
          ],
        },
        {
          title: 'AI Video, Avatar & Animation Production',
          subtitle: 'Modern short-form visual storytelling workflows',
          icon: 'video',
          items: [
            'AI video advertisements and UGC video production',
            'AI avatar and presenter videos',
            'AI animation and short film creation',
          ],
        },
        {
          title: 'AI Web Creation & Portfolio Readiness',
          subtitle: 'Presenting creative work for independent projects',
          icon: 'folder-kanban',
          items: [
            'AI website and landing page creation',
            'Creative portfolio development',
            'Practical client project preparation',
            'Introduction to creative service packaging and client communication',
          ],
        },
      ],
      positioningTitle: 'Portfolio-Based Creative Services & Freelancing',
      positioningBadge: 'Creative Portfolio Track',
      positioningDescription:
        'Career guidance in this program centers on creative services, AI content production, and portfolio-based independent work. Every creative project produced during the course feeds directly into your final portfolio—helping you understand how to present visual deliverables, structure creative service packages, and communicate clearly with prospective clients.',
      portfolioOrReadinessTitle: 'Building Your Final Creative Showcase',
      portfolioOrReadinessPoints: [
        'Assemble a curated portfolio combining ad scripts, AI product visuals, UGC/presenter video samples, and landing page prototypes.',
        'Organize practical client-style sample projects showing concept brief, creative execution, and refined final output.',
        'Learn clear, realistic fundamentals of creative service packaging and professional client communication.',
      ],
    },
  },
  {
    id: 'agentic-ai',
    slug: 'agentic-ai',
    number: '06',
    title: 'Agentic AI',
    shortTitle: 'Agentic AI',
    categoryLabel: 'Future Launch Program',
    status: 'available',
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
    recommendedBackground: 'Recommended learning background will be announced prior to launch.',
    duration: 'To be announced at launch',
    fees: 'To be announced at launch',
    certificate: {
      title: 'Agentic AI Program — Upcoming Certification Details',
      imageUrl: '/src/assets/images/jda_certificate_mockup_1797600512478.jpg',
      imageAlt: 'Agentic AI upcoming program illustrative certificate preview',
      issuingAuthority: '',
      recognitionDetails: '',
      verificationInfo: '',
      publicSummary:
        'Program structure, completion certification, and official launch details for Agentic AI will be published ahead of the first batch announcement. Illustrative sample certificate preview shown.',
    },
    learningMethod: [
      'Curriculum currently under development by Jangalmahal Digital Academy',
      'Register your interest via Get Notified to receive updates when admissions open',
    ],
    learningOutcomes: [
      'Detailed learning outcomes will be published prior to official batch launch',
      'Focus areas planned around modern agentic workflows and structured AI systems',
    ],
    practicalActivities: [
      'Hands-on agentic workflow lab activities will be published alongside the official launch syllabus',
    ],
    syllabus: [
      {
        moduleNumber: 'Planned Track',
        title: 'Curriculum Under Preparation — Launching Soon',
        summary:
          'The detailed module roadmap for Agentic AI is currently being structured for a future launch at Jangalmahal Digital Academy.',
        topics: [
          'Core concepts behind autonomous and goal-driven AI workflows',
          'Multi-step reasoning, structured tool use, and safe workflow supervision',
          'Full module breakdown and project details will be published ahead of launch',
        ],
      },
    ],
  },
];

export const courseInterestOptions = [
  ...coursesData
    .filter((c) => c.status === 'available')
    .map((c) => c.title),
  ...coursesData
    .filter((c) => c.status === 'coming_soon')
    .map((c) => `${c.title} (Notify on Launch)`),
  'Not Decided / Need Guidance',
];

export function getCourseBySlug(slug: string): CourseItem | undefined {
  return coursesData.find((course) => course.slug === slug);
}
