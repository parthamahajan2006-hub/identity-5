/**
 * ============================================================================
 * IDENTITY 5.0 — CENTRALIZED CONTENT CONFIGURATION
 * ============================================================================
 * Edit this single file to update all 5 student profiles, projects, hobbies,
 * ambitions, and academic metadata across the entire website.
 *
 * Replace any "[EDIT ...]" placeholder with your actual team information.
 * To use real photos, place them in `public/assets/` and update `avatar` or
 * `image` paths (e.g., "/assets/student-1.jpg").
 * ============================================================================
 */

export interface StudentProject {
  id: string;
  title: string;
  category: 'Academic' | 'Technical' | 'Creative';
  status: 'Concept / Placeholder' | 'In Progress' | 'Academic Demo';
  description: string;
  techStack: string[];
  image: string;
  highlights: string[];
}

export interface StudentProfile {
  id: string;
  code: string;
  name: string;
  role: string;
  accentHex: string;
  avatar: string;
  linkedinUrl?: string;
  shortIntro: string;
  interests: string[];
  skills: string[];
  hobbies: string[];
  achievements: string[];
  ambition: string;
  digitalHabit: string;
  projects: StudentProject[];
}

export interface LifestyleItem {
  id: string;
  category: 'Hobbies' | 'Sports' | 'Photography' | 'Music' | 'Gaming' | 'Reading' | 'Creativity';
  title: string;
  memberCode: string;
  caption: string;
  image: string;
  span: 'tall' | 'wide' | 'square';
}

export interface TechTopicContent {
  id: 'cloud' | 'iot' | 'ai';
  badge: string;
  title: string;
  subtitle: string;
  simpleExplanation: string;
  realWorldScenario: string;
  everydayExamples: string[];
  benefits: string[];
  challenges: string[];
  howStudentsUseIt: string[];
}

export const SITE_META = {
  brandName: 'IDENTITY 5.0',
  projectTitle: 'MY DIGITAL PRESENCE',
  tagline: 'THE HUMAN BEHIND THE DIGITAL WORLD.',
  subTagline: 'Five identities. Infinite possibilities.',
  heroHeading: 'WE EXIST IN TWO WORLDS.',
  heroSubheading:
    'One is the world we live in. The other is the digital world we create.',
  futureHeading:
    'THE FUTURE IS NOT SOMETHING WE WAIT FOR. IT IS SOMETHING WE BUILD.',
  academicInfo: {
    course: '[EDIT: Course / Subject Name — e.g., Digital Presence & Emerging Tech]',
    institution: '[EDIT: College / University Name]',
    semester: '[EDIT: Semester / Academic Year]',
    teamLabel: 'Created by a team of five students.',
  },
};

export const STUDENTS: StudentProfile[] = [
  {
    id: 'member-01',
    code: 'ID-01',
    name: 'Premanand Mahajan',
    role: 'VLSI, IoT & AI Web Developer',
    accentHex: '#38BDF8',
    avatar: '/assets/student-1.png',
    linkedinUrl:
      'https://www.linkedin.com/in/parth-mahajan-10514938a?utm_source=share_via&utm_content=profile&utm_medium=member_android',
    shortIntro:
      'I am Premanand Mahajan, an aspiring technology professional with a keen interest in VLSI, semiconductor technology, IoT, and web development. Passionate about innovation and problem-solving, I aim to develop intelligent AI-driven solutions and build impactful technologies.',
    interests: [
      'Technology and Emerging Innovations',
      'VLSI Design and Semiconductor Technology',
      'Artificial Intelligence and Web Development',
    ],
    skills: [
      'Internet of Things (IoT)',
      'Problem-Solving and Analytical Thinking',
      'Web Development',
      'Technical Research and Innovation',
    ],
    hobbies: [
      'Playing and Following Sports',
      'Gaming',
      'Reading Books and Exploring New Ideas',
    ],
    achievements: [
      'Participated in the Smart India Hackathon (SIH), gaining exposure to innovation, teamwork, and real-world problem-solving.',
      'Demonstrated a strong interest in continuous learning by actively exploring emerging technologies, AI innovations, and advancements in the semiconductor industry.',
    ],
    ambition:
      'To design and develop innovative websites and intelligent AI agents inspired by JARVIS, combining web technologies and artificial intelligence to create smart, user-friendly solutions.',
    digitalHabit:
      'Staying updated with the latest developments, trends, and innovations in the technology industry.',
    projects: [
      {
        id: 'proj-01-a',
        title: 'Sanrakshan — IoT Smart Helmet & Telemetry System',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          'An ESP32-based rider safety system integrating helmet-mounted MPU and IR sensors with BLE, live GPS tracking, and an automated SOS Android and web dashboard.',
        techStack: ['Embedded Systems / IoT & Mobile', 'ESP32', 'BLE & GPS', 'Android / Web UI'],
        image: '/assets/placeholder-project-1.svg',
        highlights: [
          'Category: Embedded Systems / IoT & Mobile',
          'Helmet-mounted MPU and IR sensors integrated with ESP32',
          'Live GPS tracking, BLE connectivity, and automated SOS Android and web dashboard',
        ],
      },
    ],
  },
  {
    id: 'member-02',
    code: 'ID-02',
    name: 'Manmath Narayan Sangave',
    role: 'Embedded Systems, IoT & Full-Stack Developer',
    accentHex: '#C4F82A',
    avatar: '/assets/student-2.png',
    linkedinUrl: 'https://www.linkedin.com/in/mreng-manmath-sangave',
    shortIntro:
      'I am Manmath Narayan Sangave, an Electronics and Computer Engineering student with a keen interest in embedded systems, IoT hardware, full-stack web development, and AI. Passionate about innovation and problem-solving, I aim to engineer intelligent, real-world safety systems and impactful civic technologies.',
    interests: [
      'Embedded Systems & IoT Hardware',
      'Full-Stack Web & Android Development',
      'Artificial Intelligence & Cloud Infrastructure',
    ],
    skills: [
      'ESP32 & Embedded Systems',
      'BLE & Live GPS Telemetry',
      'Full-Stack Web & Android UI',
      'C/C++ DSA & Proteus Simulation',
    ],
    hobbies: [
      'Designing Digital Posters & Infographics',
      'Exploring Open-Source Dev & Simulation Tools',
      'Competing in Hackathons & Tech Quizzes',
    ],
    achievements: [
      'Built crowd load-balancing and emergency volunteer dispatch solutions for Smart India Hackathon (SIH) 2026.',
      'Earned credentials in Oracle Cloud AI Foundations, Google AI Essentials, and MindSpark technical challenges (ELECTRADE, FOX HUNT, CIRCUIT FIXER).',
    ],
    ambition:
      'To engineer intelligent, zero-cost IoT safety hardware and full-stack civic platforms that solve real-world community and emergency challenges.',
    digitalHabit:
      'Starts every day building full-stack web apps, simulating microcontroller circuits in Proteus, and practicing DSA in C/C++.',
    projects: [
      {
        id: 'proj-02-a',
        title: 'Sanrakshan — IoT Smart Helmet & Telemetry System',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          'An ESP32-based rider safety system integrating helmet-mounted MPU and IR sensors with BLE, live GPS tracking, and an automated SOS Android and web dashboard.',
        techStack: ['ESP32', 'BLE & GPS', 'Android / Web UI'],
        image: '/assets/placeholder-project-2.svg',
        highlights: [
          'Helmet-mounted MPU and IR sensors integrated with ESP32',
          'Live GPS tracking, BLE connectivity, and automated SOS Android/web dashboard',
        ],
      },
    ],
  },
  {
    id: 'member-03',
    code: 'ID-03',
    name: 'Tejas Kishorkumar Mahajan',
    role: 'AI, PC Automation & Embedded Systems',
    accentHex: '#2563EB',
    avatar: '/assets/student-3.jpg',
    shortIntro:
      'I am Tejas Kishorkumar Mahajan, an ambitious Electronics and Computer Engineering student driven by a passion for emerging technologies, intelligent automation, embedded systems, IoT innovations, full-stack development, and Artificial Intelligence. With a strong enthusiasm for exploring advanced concepts and transforming creative ideas into practical solutions, I aspire to develop next-generation smart systems, autonomous AI-powered applications, and innovative technologies that solve real-world challenges through engineering and automation.',
    interests: [
      'Electronics and hardware-based projects',
      'Software development and technology-based innovation',
      'Playing physical sports and outdoor games',
    ],
    skills: [
      'Website Development (HTML, CSS, JavaScript)',
      'Basic Electronics & Microcontrollers',
      'Python & AI Automation',
      'Voice Recognition & Software Development',
    ],
    hobbies: [
      'Learning and exploring new software',
      'Experimenting with new ideas and technologies',
      'Playing Snooker',
    ],
    achievements: [
      'Secured 1st Position in a Running Race.',
      'Secured 3rd Position in a Skating Race.',
    ],
    ambition:
      'To develop ALTRON, an advanced PC automation system that can control the entire computer through voice commands and user instructions, creating smart technology that makes computer interaction easier, faster, and more efficient.',
    digitalHabit:
      'Regularly explores new software, experiments with different technologies, builds new ideas, and learns practical skills by working on personal projects.',
    projects: [
      {
        id: 'proj-03-a',
        title: 'ALTRON – Advanced PC Automation System',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          'Developed an advanced PC-controllable automation system named ALTRON, designed to control the entire PC by understanding voice commands and typed instructions to make human-computer interaction smarter and more efficient.',
        techStack: ['Python', 'AI', 'Voice Recognition', 'PC Automation', 'Software Development'],
        image: '/assets/placeholder-project-3.svg',
        highlights: [
          'Category: AI | PC Automation | Software Development',
          'Controls computer operations via voice commands and typed user instructions',
        ],
      },
    ],
  },
  {
    id: 'member-04',
    code: 'ID-04',
    name: '[EDIT: Student 04 Name]',
    role: '[EDIT: Role — e.g., Visual & Creative Direction]',
    accentHex: '#A855F7',
    avatar: '/assets/placeholder-member-4.svg',
    shortIntro:
      '[EDIT: Short personal introduction for Student 04. Describe your creative eye, design sensibilities, and life outside the screen.]',
    interests: [
      '[EDIT: Interest 1 — e.g., Editorial Design]',
      '[EDIT: Interest 2 — e.g., Motion Graphics]',
      '[EDIT: Interest 3 — e.g., Contemporary Art]',
    ],
    skills: [
      '[EDIT: Skill 1 — e.g., Visual Composition]',
      '[EDIT: Skill 2 — e.g., Color & Typography]',
      '[EDIT: Skill 3 — e.g., Photo Editing]',
      '[EDIT: Skill 4 — e.g., Storyboarding]',
    ],
    hobbies: [
      '[EDIT: Hobby 1 — e.g., Portrait & Urban Photography]',
      '[EDIT: Hobby 2 — e.g., Guitar / Music Production]',
      '[EDIT: Hobby 3 — e.g., Journaling]',
    ],
    achievements: [
      '[EDIT: Achievement Placeholder — e.g., Curated visual direction for IDENTITY 5.0]',
      '[EDIT: Achievement Placeholder — e.g., Created digital poster series]',
    ],
    ambition:
      '[EDIT: Student 04 Future Ambition — e.g., To craft digital experiences that feel unmistakably human, emotional, and timeless.]',
    digitalHabit: 'Collects visual references and typography inspiration in shared cloud moodboards.',
    projects: [
      {
        id: 'proj-04-a',
        title: '[EDIT: Project 04 Title — Visual Identity System]',
        category: 'Creative',
        status: 'In Progress',
        description:
          '[EDIT: Placeholder description. Replace with your actual design, photography, or creative project.]',
        techStack: ['Editorial Grid', 'Art Direction', 'Digital Media'],
        image: '/assets/placeholder-project-4.svg',
        highlights: [
          '[EDIT: Key feature or learning outcome 1]',
          '[EDIT: Key feature or learning outcome 2]',
        ],
      },
    ],
  },
  {
    id: 'member-05',
    code: 'ID-05',
    name: '[EDIT: Student 05 Name]',
    role: '[EDIT: Role — e.g., Full-Stack & Interactive Media]',
    accentHex: '#10B981',
    avatar: '/assets/placeholder-member-5.svg',
    shortIntro:
      '[EDIT: Short personal introduction for Student 05. Highlight how you bring ideas to life through code, interactivity, and teamwork.]',
    interests: [
      '[EDIT: Interest 1 — e.g., Interactive Web]',
      '[EDIT: Interest 2 — e.g., Game Mechanics]',
      '[EDIT: Interest 3 — e.g., Open Learning]',
    ],
    skills: [
      '[EDIT: Skill 1 — e.g., Frontend Prototyping]',
      '[EDIT: Skill 2 — e.g., Responsive Layouts]',
      '[EDIT: Skill 3 — e.g., Debugging & Testing]',
      '[EDIT: Skill 4 — e.g., Collaboration]',
    ],
    hobbies: [
      '[EDIT: Hobby 1 — e.g., Competitive Gaming]',
      '[EDIT: Hobby 2 — e.g., Basketball / Running]',
      '[EDIT: Hobby 3 — e.g., Sci-Fi Cinema]',
    ],
    achievements: [
      '[EDIT: Achievement Placeholder — e.g., Integrated interactive components for group showcase]',
      '[EDIT: Achievement Placeholder — e.g., Completed foundational coding exercises]',
    ],
    ambition:
      '[EDIT: Student 05 Future Ambition — e.g., To build fast, accessible, and joyful web software that connects communities globally.]',
    digitalHabit: 'Collaborates in real time with teammates using cloud repositories and live previews.',
    projects: [
      {
        id: 'proj-05-a',
        title: '[EDIT: Project 05 Title — Interactive Portfolio Engine]',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          '[EDIT: Placeholder description. Replace with your actual coding or interactive media project.]',
        techStack: ['React', 'TypeScript', 'Motion Design'],
        image: '/assets/placeholder-project-5.svg',
        highlights: [
          '[EDIT: Key feature or learning outcome 1]',
          '[EDIT: Key feature or learning outcome 2]',
        ],
      },
    ],
  },
];

export const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    id: 'life-1',
    category: 'Photography',
    title: '[EDIT: Golden Hour & Urban Geometry]',
    memberCode: 'ID-01 & ID-04',
    caption: '[EDIT: Replace with your team photography notes or actual camera shots.]',
    image: '/assets/placeholder-life-1.svg',
    span: 'tall',
  },
  {
    id: 'life-2',
    category: 'Music',
    title: '[EDIT: Late-Night Study Playlists & Beats]',
    memberCode: 'ID-04',
    caption: '[EDIT: Soundtracks that fuel our coding and design sessions.]',
    image: '/assets/placeholder-life-2.svg',
    span: 'wide',
  },
  {
    id: 'life-3',
    category: 'Sports',
    title: '[EDIT: Campus Courts & Morning Runs]',
    memberCode: 'ID-02 & ID-05',
    caption: '[EDIT: Staying active offline to stay sharp online.]',
    image: '/assets/placeholder-life-3.svg',
    span: 'square',
  },
  {
    id: 'life-4',
    category: 'Gaming',
    title: '[EDIT: Co-Op Strategy & Digital Worlds]',
    memberCode: 'ID-02 & ID-05',
    caption: '[EDIT: Where teamwork, reflexes, and storytelling intersect.]',
    image: '/assets/placeholder-life-4.svg',
    span: 'square',
  },
  {
    id: 'life-5',
    category: 'Reading',
    title: '[EDIT: Design Essays, Sci-Fi & Tech]',
    memberCode: 'ID-03',
    caption: '[EDIT: Books and articles shaping how we think about the future.]',
    image: '/assets/placeholder-life-5.svg',
    span: 'wide',
  },
  {
    id: 'life-6',
    category: 'Creativity',
    title: '[EDIT: Sketchbooks & Analog Ideas]',
    memberCode: 'ALL 5',
    caption: '[EDIT: Every digital project starts as ink on paper.]',
    image: '/assets/placeholder-life-6.svg',
    span: 'square',
  },
];

export const TECH_TOPICS: Record<'cloud' | 'iot' | 'ai', TechTopicContent> = {
  cloud: {
    id: 'cloud',
    badge: '01 // CLOUD COMPUTING — OUR DIGITAL WORLD',
    title: 'Always-On Access Across Every Device',
    subtitle: 'How remote servers power storage, collaboration, streaming, and learning.',
    simpleExplanation:
      'Cloud computing means storing files and running software on remote servers accessed over the internet instead of relying only on a single device’s hard drive.',
    realWorldScenario:
      'Imagine creating a college presentation on your laptop, saving it to Google Drive, and continuing to edit it from your phone on the bus.',
    everydayExamples: [
      'Online storage & automatic backups (Google Drive, iCloud, OneDrive)',
      'Real-time document collaboration with classmates in Google Docs or Slides',
      'Streaming music and movies (Spotify, Netflix, YouTube) without downloading gigabytes',
      'Online learning platforms (LMS, recorded lectures, shared assignment folders)',
    ],
    benefits: [
      'Access your work anytime from laptop, tablet, or smartphone',
      'Automatic version history protects against accidental file loss',
      'Instant teamwork without emailing file attachments back and forth',
    ],
    challenges: [
      'Requires a reliable internet connection for live syncing',
      'Privacy and account security depend on strong passwords and 2FA',
      'Free storage tiers can fill up quickly with high-res media',
    ],
    howStudentsUseIt: [
      'Co-editing group project slides simultaneously before class deadlines',
      'Backing up notes, PDFs, and code repositories across devices',
      'Submitting assignments and attending virtual study rooms from anywhere',
    ],
  },
  iot: {
    id: 'iot',
    badge: '02 // INTERNET OF THINGS — WHEN OBJECTS BECOME SMART',
    title: 'Everyday Objects Connected to Intelligence',
    subtitle: 'Sensors, wearables, and smart home systems working quietly in the background.',
    simpleExplanation:
      'The Internet of Things (IoT) connects everyday physical objects—like watches, lights, thermostats, and cameras—to the internet so they can sense data and respond automatically.',
    realWorldScenario:
      'Your smartwatch tracks your heart rate during a run, while your smart home adjusts room lighting and climate before you walk through the door.',
    everydayExamples: [
      'Smartwatches & fitness bands tracking steps, sleep, and heart rate',
      'Smart lighting bulbs controlled by schedules or voice commands',
      'Connected appliances, smart fans, and automated climate control',
      'Smart security cameras and doorbells sending mobile alerts',
    ],
    benefits: [
      'Saves energy through automated schedules and occupancy sensors',
      'Improves personal health awareness via continuous fitness tracking',
      'Adds convenience and home security monitoring from anywhere',
    ],
    challenges: [
      'Connected devices must be kept updated to prevent security vulnerabilities',
      'Incompatible ecosystems can make setup confusing across brands',
      'Continuous sensor data raises important privacy questions',
    ],
    howStudentsUseIt: [
      'Using smartwatches for focus timers, alarms, and daily fitness goals',
      'Automating desk lighting for late-night study vs. daytime reading',
      'Learning how sensors and microcontrollers bridge software and hardware',
    ],
  },
  ai: {
    id: 'ai',
    badge: '03 // ARTIFICIAL INTELLIGENCE — THE INTELLIGENCE AROUND US',
    title: 'Software That Understands, Assists, and Adapts',
    subtitle: 'From personalized feeds and instant translation to interactive study support.',
    simpleExplanation:
      'Artificial Intelligence (AI) refers to computer systems trained to recognize patterns, understand language, make recommendations, and assist humans with complex tasks.',
    realWorldScenario:
      'AI helps us understand difficult topics, organize notes, generate ideas, and improve our productivity—while human judgment stays in charge.',
    everydayExamples: [
      'Personalized recommendations on YouTube, Spotify, and learning apps',
      'Voice assistants setting reminders and answering quick questions',
      'Instant language translation for reading international articles',
      'AI image generation, smart photo search, and grammar/writing assistants',
    ],
    benefits: [
      'Breaks down complex concepts into simpler, step-by-step explanations',
      'Speeds up brainstorming, note organization, and study scheduling',
      'Removes language barriers through real-time translation',
    ],
    challenges: [
      'AI can make confident mistakes ("hallucinations") — facts must be verified',
      'Over-reliance can weaken independent critical thinking if misused',
      'Academic integrity requires transparent, ethical use of AI tools',
    ],
    howStudentsUseIt: [
      'Summarizing long readings and creating practice quiz questions',
      'Debugging code errors and exploring alternative explanations',
      'Organizing project outlines and polishing presentation clarity',
    ],
  },
};

export const FOOTPRINT_CHAIN = [
  {
    id: 'personality',
    step: '01',
    label: 'PERSONALITY',
    detail: 'Curiosity, empathy, and individual perspectives from five unique students.',
  },
  {
    id: 'interests',
    step: '02',
    label: 'INTERESTS',
    detail: 'Design, smart systems, music, photography, gaming, and storytelling.',
  },
  {
    id: 'skills',
    step: '03',
    label: 'SKILLS',
    detail: 'Web fundamentals, visual composition, research, and collaborative workflows.',
  },
  {
    id: 'projects',
    step: '04',
    label: 'PROJECTS',
    detail: 'Academic prototypes, creative experiments, and team-built digital artifacts.',
  },
  {
    id: 'technology',
    step: '05',
    label: 'TECHNOLOGY',
    detail: 'Cloud Computing, Internet of Things (IoT), and Artificial Intelligence (AI).',
  },
  {
    id: 'future',
    step: '06',
    label: 'FUTURE',
    detail: 'Building ethical, human-centered digital worlds that empower everyday life.',
  },
];
