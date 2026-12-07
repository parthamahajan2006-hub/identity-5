/**
 * ============================================================================
 * IDENTITY 6.0 — CENTRALIZED CONTENT CONFIGURATION
 * ============================================================================
 * Edit this single file to update all 6 student profiles, projects, hobbies,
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
  brandName: 'IDENTITY 6.0',
  projectTitle: 'MY DIGITAL PRESENCE',
  tagline: 'THE HUMAN BEHIND THE DIGITAL WORLD.',
  subTagline: 'Six identities. Infinite possibilities.',
  heroHeading: 'WE EXIST IN TWO WORLDS.',
  heroSubheading:
    'One is the world we live in. The other is the digital world we create.',
  futureHeading:
    'THE FUTURE IS NOT SOMETHING WE WAIT FOR. IT IS SOMETHING WE BUILD.',
  academicInfo: {
    course: 'Electronics and Communication Engineering (ECE) — Division A',
    institution: 'Zeal College of Engineering and Research, Pune',
    semester: 'Academic Year 2026–27',
    teamLabel: 'Created by a team of six students.',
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
        image: '/assets/project-sanrakshan.jpg',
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
        image: '/assets/project-sanrakshan.jpg',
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
        image: '/assets/project-altron.jpg',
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
    name: 'Prajwal Mukkawar',
    role: 'Python, Electronics & Web Builder',
    accentHex: '#A855F7',
    avatar: '/assets/student-4.jpg',
    shortIntro:
      'I am Prajwal Mukkawar, a student exploring Python programming, basic electronics, embedded systems, and emerging AI technologies—combining practical software skills with campus-focused problem solving.',
    interests: [
      'Python Programming and Software Development',
      'Electronics and Embedded Systems',
      'Artificial Intelligence and Emerging Technologies',
    ],
    skills: [
      'Basic Python Programming',
      'Basic Electronics',
      'Basic Computer Skills',
    ],
    hobbies: [
      'Photography',
      'Gaming',
      'Listening to Music',
    ],
    achievements: [
      'Developed a College Resource Sharing Hub website to help students borrow, buy, sell, and rent academic and electronic products.',
    ],
    ambition:
      'To grow my skills in Python, embedded systems, and AI to build practical software and campus platforms that make learning and everyday student life easier.',
    digitalHabit:
      'Balances daily coding practice in Python with exploring electronics concepts, photography edits, and music playlists.',
    projects: [
      {
        id: 'proj-04-a',
        title: 'Campus Resource Sharing Hub',
        category: 'Academic',
        status: 'Academic Demo',
        description:
          'Developed a College Resource Sharing Hub website to help students borrow, buy, sell, and rent academic and electronic products.',
        techStack: ['Web Development', 'Python', 'Student Marketplace'],
        image: '/assets/project-campus-hub.jpg',
        highlights: [
          'Enables students to borrow, buy, sell, and rent academic and electronic products',
          'Built to improve campus resource accessibility and peer sharing',
        ],
      },
    ],
  },
  {
    id: 'member-05',
    code: 'ID-05',
    name: 'Sarthak Mane',
    role: 'ECE • Embedded C, 8051 & DSA Builder',
    accentHex: '#10B981',
    avatar: '/assets/student-5.png',
    shortIntro:
      'I am Sarthak Mane (ZPRN: 125UEC1158, Roll No: EC2135), an Electronics and Communication Engineering (Division A) student at Zeal College of Engineering and Research, Pune. Passionate about 8051 microcontrollers, Embedded C, Data Structures in C, digital electronics, IoT, and AI-powered web systems.',
    interests: [
      '8051 Microcontroller Systems and Embedded C Programming',
      'Data Structures and Algorithms in C',
      'Digital Electronics and Circuit Simulation (Proteus & Cirkit Designer)',
      'VLSI Design, Semiconductor Technology, AI & Web Development',
    ],
    skills: [
      'Embedded C & 8051 Simulation (Proteus, Cirkit Designer)',
      'C Programming & DSA (Linked Lists, Stacks, Queues, BST)',
      'Digital Electronics & Breadboard Circuit Implementation',
      'Internet of Things (IoT) & Web Development',
      'Problem-Solving & Technical Research',
    ],
    hobbies: [
      'Playing and Following Sports',
      'Gaming',
      'Reading Books and Exploring New Ideas',
    ],
    achievements: [
      'Participated in the Smart India Hackathon (SIH), gaining exposure to innovation, teamwork, and real-world problem-solving.',
      'Selected in 2026 as an Internshala Student Partner (ISP) representing Zeal College of Engineering and Research.',
      'Qualified for the essay writing round of Viksit Bharat Young Leaders Dialogue (VBYLD) 2027 via MY Bharat Portal.',
      'Demonstrated continuous learning in emerging technologies, AI innovations, and semiconductor advancements.',
    ],
    ambition:
      'To design and develop innovative websites and intelligent AI agents inspired by JARVIS, combining web technologies and artificial intelligence to create smart, user-friendly solutions.',
    digitalHabit:
      'Stays updated with technology trends while managing and hosting C programming source files and coursework repositories on GitHub.',
    projects: [
      {
        id: 'proj-05-a',
        title: '8051 Automatic Railway Crossing Gate Controller',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          'Built and simulated in Proteus using an 8-step half-stepping stepper motor, ULN2003A driver, LEDs, and audio/buzzer alert system, along with an individual case study report.',
        techStack: ['8051 Microcontroller', 'Embedded C', 'Proteus', 'ULN2003A'],
        image: '/assets/project-railway-8051.jpg',
        highlights: [
          '8-step half-stepping stepper motor control with ULN2003A driver',
          'Integrated LEDs, buzzer alert system, and documented case study report',
        ],
      },
      {
        id: 'proj-05-b',
        title: '"Cross Me" Game Challenge & BST Student Record System in C',
        category: 'Academic',
        status: 'Academic Demo',
        description:
          'Implemented "Cross Me" using stack and queue data structures in C (GitHub-hosted), plus a Binary Search Tree Student Record Management System with algorithm, pseudocode, and academic poster.',
        techStack: ['C Programming', 'Stacks & Queues', 'Binary Search Tree', 'GitHub'],
        image: '/assets/project-dsa-iot.jpg',
        highlights: [
          'Stack & Queue implementation for DSA Activity 4 ("Cross Me" Game)',
          'Binary Search Tree algorithm, pseudocode, and poster for DSA Activity 5',
        ],
      },
      {
        id: 'proj-05-c',
        title: 'Autonomous Health Pod, Smart Street Lighting & GUARDIAN',
        category: 'Technical',
        status: 'Concept / Placeholder',
        description:
          'Urban healthcare infrastructure concept ("Fund My Crazy 2026"), IoT smart street lighting simulation, sequential logic breadboard circuits, and GUARDIAN IoT-based smart helmet safety concept.',
        techStack: ['IoT Simulation', 'Digital Logic ICs', 'Cirkit Designer', 'Breadboard'],
        image: '/assets/project-dsa-iot.jpg',
        highlights: [
          'Autonomous Neighborhood Health Pod concept for Fund My Crazy 2026',
          'Smart Street Lighting IoT simulation & sequential breadboard logic circuits',
        ],
      },
    ],
  },
  {
    id: 'member-06',
    code: 'ID-06',
    name: 'Pranav Kurule',
    role: 'Cloud, IoT & Embedded Systems Explorer',
    accentHex: '#F59E0B',
    avatar: '/assets/student-6.jpg',
    shortIntro:
      'I am Pranav Kurule, an Electronics and Computer Engineering student with a strong interest in cloud-connected IoT systems, embedded electronics, and modern web development. I enjoy turning practical campus and community problems into clean, reliable digital prototypes.',
    interests: [
      'Cloud-Connected IoT Architectures',
      'Embedded Microcontrollers & Sensor Networks',
      'Full-Stack Web Interfaces & UI Design',
    ],
    skills: [
      'HTML, CSS, JavaScript & React Basics',
      'Microcontroller Interfacing & Circuit Testing',
      'Cloud Sync & Collaborative Workflows',
      'Analytical Problem-Solving & Documentation',
    ],
    hobbies: [
      'Cricket & Outdoor Fitness',
      'Tech Podcasts & Hardware Teardowns',
      'Strategic Mobile & PC Gaming',
    ],
    achievements: [
      'Collaborated on group engineering prototypes and interactive web presentations at Zeal College of Engineering and Research, Pune.',
      'Completed hands-on coursework in digital electronics, C programming, and cloud-based team collaboration.',
    ],
    ambition:
      'To build scalable cloud-and-IoT solutions that make campus infrastructure, energy usage, and everyday student workflows smarter and more sustainable.',
    digitalHabit:
      'Organizes engineering notes in cloud workspaces and experiments daily with web layouts and microcontroller simulations.',
    projects: [
      {
        id: 'proj-06-a',
        title: 'Smart Campus Energy & Lab Monitor',
        category: 'Technical',
        status: 'Academic Demo',
        description:
          'An IoT-and-cloud concept designed to monitor classroom lighting, fan usage, and lab equipment status through a live web dashboard to reduce unnecessary power consumption.',
        techStack: ['IoT Sensors', 'Cloud Dashboard', 'Web UI', 'Embedded Logic'],
        image: '/assets/project-dsa-iot.jpg',
        highlights: [
          'Tracks simulated room occupancy and power usage in real time',
          'Demonstrates how IoT sensors and cloud analytics improve campus sustainability',
        ],
      },
    ],
  },
];

export const LIFESTYLE_ITEMS: LifestyleItem[] = [
  {
    id: 'life-1',
    category: 'Photography',
    title: 'Framing Everyday Stories & Visuals',
    memberCode: 'ID-04 • PRAJWAL',
    caption: 'Capturing campus moments, composition, and light beyond the code editor.',
    image: '/assets/life-photography.jpg',
    span: 'tall',
  },
  {
    id: 'life-2',
    category: 'Music',
    title: 'Soundtracks for Deep Focus & Late-Night Builds',
    memberCode: 'ID-04 • PRAJWAL',
    caption: 'Music playlists that keep energy high during circuit simulations and web sprints.',
    image: '/assets/life-music.jpg',
    span: 'wide',
  },
  {
    id: 'life-3',
    category: 'Sports',
    title: 'Track Sprints, Skating & Outdoor Games',
    memberCode: 'ID-01 • ID-03 • ID-05',
    caption: '1st place running, 3rd place skating, and team sports that build discipline.',
    image: '/assets/life-sports.jpg',
    span: 'square',
  },
  {
    id: 'life-4',
    category: 'Gaming',
    title: 'Competitive Gaming & Snooker Strategy',
    memberCode: 'ID-01 • ID-03 • ID-04 • ID-05',
    caption: 'Sharp reflexes, tactical thinking, and friendly campus matches.',
    image: '/assets/life-gaming.svg',
    span: 'square',
  },
  {
    id: 'life-5',
    category: 'Reading',
    title: 'Books, Semiconductors & Emerging Tech Ideas',
    memberCode: 'ID-01 • ID-05',
    caption: 'Exploring VLSI, AI agents, and essays on innovation, culture, and leadership.',
    image: '/assets/life-reading.svg',
    span: 'wide',
  },
  {
    id: 'life-6',
    category: 'Creativity',
    title: 'Hackathons, Poster Design & Tech Quizzes',
    memberCode: 'ALL 5 • ZCOER',
    caption: 'SIH challenges, MindSpark contests, digital posters, and hands-on prototyping.',
    image: '/assets/life-hackathons.svg',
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
    detail: 'Curiosity, empathy, and individual perspectives from six unique students.',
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
