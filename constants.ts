import { Project, Skill, TimelineItem, Certificate } from './types';

export const SOCIAL_LINKS = {
  linkedinProfile: "https://www.linkedin.com/in/mohammed-affan-79648934a",
  github: "https://github.com/mohd-affan16",
  email: "affan@example.com",
  
  energySwaraj: "https://www.linkedin.com/posts/mohammed-affan-79648934a_energyliteracy-sustainability-renewableenergy-activity-7300147115190546434-XlpU",
  typingCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_typingskills-achievementunlocked-continuouslearning-activity-7307436901085470721-RCJM",
  cppCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_i-have-completed-c-course-learn-the-essentials-activity-7312119336322654208-jgHC",
  awsCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_aws-cloudcomputing-learningjourney-activity-7323957159686258689-Qs30",
  iotMedicineBox: "https://www.linkedin.com/posts/mohammed-affan-79648934a_iot-embeddedsystems-esp8266-activity-7342576530817966080-4OwG",
  cSpokenCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_cprogramming-spokentutorial-iitbombay-activity-7345001903325351936-l99E",
  pythonOopHotel: "https://www.linkedin.com/posts/mohammed-affan-79648934a_python-programming-oop-activity-7349434225256738818-TZXs",
  htmlCssIntroCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_html-css-webdevelopment-activity-7364907578486616064-HElQ",
  nauticalHorizonsPost: "https://www.linkedin.com/posts/mohammed-affan-79648934a_webdevelopment-html5-css3-activity-7366082927547387907-PyYs",
  jsCert: "https://www.linkedin.com/posts/mohammed-affan-79648934a_javascript-webdevelopment-html-activity-7373366550281658368-hnfE",
  fusionHackathon: "https://www.linkedin.com/posts/mohammed-affan-79648934a_firsthackathon-leadership-fusionxai-activity-7376630499571666944-sM-v",
  ieee3dWorkshop: "https://www.linkedin.com/posts/mohammed-affan-79648934a_ieeeworkshop-3dmodeling-fusion360-activity-7383162669245214720-21X-",
  glimmerGridPost: "https://www.linkedin.com/posts/mohammed-affan-79648934a_webdevelopment-htmlcssjs-glimmergrid-activity-7388938222770307072-eVbt"
};

export const PROJECTS: Project[] = [
  {
    title: "GlimmerGrid v2.1.0",
    description: "A flagship e-commerce interface showcasing advanced vanilla CSS & JS. This project evolved from simple certification tasks into a full-scale premium storefront with dynamic grid logic.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive"],
    liveLink: "https://mohd-affan16.github.io/GlimmerGrid/",
    repoLink: "https://github.com/mohd-affan16/GlimmerGrid",
    linkedinPost: SOCIAL_LINKS.glimmerGridPost,
    image: "./images/glimmergrid.jpeg",
    highlight: true,
    category: "Web Dev",
    features: ["Dynamic Product Engine", "Custom Modal System", "Zero-bloat performance"],
    achievements: ["Integrated 14 milestones", "Mobile-first optimization"],
    lessons: "Strict modularity is key for UI scalability."
  },
  {
    title: "Smart Medicine Reminder Box",
    description: "An IoT healthcare prototype designed to tackle medication non-adherence using ESP8266 and ThingSpeak.",
    tags: ["ESP8266", "IoT", "C++", "ThingSpeak"],
    repoLink: "https://github.com/mohd-Affan16/SMART_MEDICINAL_BOX",
    linkedinPost: SOCIAL_LINKS.iotMedicineBox,
    image: "./images/medicine-box.jpeg",
    category: "Embedded / IoT",
    features: ["Real-time buzzer alerts", "IR Sensor Verification", "Cloud Data Logging"],
    achievements: ["Real-world hardware build", "ThingSpeak API integration"]
  },
  {
    title: "Hotel Menu Billing System",
    description: "A Python application leveraging OOP principles for restaurant menu automation.",
    tags: ["Python", "OOP", "Logic"],
    repoLink: "https://github.com/mohd-Affan16/HOTEL_MENU_PROJECT",
    linkedinPost: SOCIAL_LINKS.pythonOopHotel,
    image: "./images/hotel-billing.jpeg",
    category: "Python",
    features: ["Recursive ordering", "Automated total calculation", "Class inheritance structures"]
  },
  {
    title: "Nautical Horizons",
    description: "Debut landing page exploring semantic HTML and themed UI for a cruise line.",
    tags: ["HTML", "CSS", "Frontend"],
    repoLink: "https://github.com/mohd-Affan16/Nautical_Horizons",
    linkedinPost: SOCIAL_LINKS.nauticalHorizonsPost,
    image: "./images/nautical-horizons.jpeg",
    category: "Web Dev"
  },
  {
    title: "ExamGuardian AI",
    description: "Anti-cheat platform concept designed to use behavior monitoring for remote exam integrity.",
    tags: ["AI", "Pitching", "Concept"],
    linkedinPost: SOCIAL_LINKS.fusionHackathon,
    image: "./images/exam-guardian.jpeg",
    category: "Conceptual"
  }
];

export const CERTIFICATES: Certificate[] = [
  {
    title: "Intro to HTML & CSS",
    issuer: "SoloLearn",
    date: "Oct 2025",
    description: "Mastered semantic structures and complex styling—the foundation of my frontend journey.",
    image: "./images/html-css-cert.jpeg",
    skills: ["HTML5", "CSS3", "Semantics"],
    link: SOCIAL_LINKS.htmlCssIntroCert
  },
  {
    title: "JavaScript Tutorial",
    issuer: "MindLuster",
    date: "Sep 2025",
    description: "Advanced DOM manipulation and ES6 functions used to build interactive UI engines.",
    image: "./images/js-cert.jpeg",
    skills: ["JavaScript", "ES6+", "Async JS"],
    link: SOCIAL_LINKS.jsCert
  },
  {
    title: "C Programming",
    issuer: "IIT Bombay / Spoken Tutorial",
    date: "Sep 2025",
    description: "Detailed study of memory management, pointers, and performance-oriented coding.",
    image: "./images/c-cert.jpeg",
    skills: ["C Language", "Pointers", "Memory"],
    link: SOCIAL_LINKS.cSpokenCert
  },
  {
    title: "AWSome Day",
    issuer: "AWS",
    date: "Aug 2025",
    description: "Comprehensive introduction to cloud infrastructure, S3, EC2, and global services.",
    image: "./images/aws-cert.jpeg",
    skills: ["Cloud Computing", "AWS Core Services"],
    link: SOCIAL_LINKS.awsCert
  },
  {
    title: "C++ Essentials",
    issuer: "Scaler Topics",
    date: "July 2025",
    description: "Strengthened foundations for hardware-software projects with object-oriented C++.",
    image: "./images/cpp-cert.jpeg",
    skills: ["C++", "STL", "Problem Solving"],
    link: SOCIAL_LINKS.cppCert
  },
  {
    title: "Energy Literacy",
    issuer: "Energy Swaraj Foundation",
    date: "July 2025",
    description: "Training in sustainability, carbon footprint reduction, and renewable energy solutions.",
    image: "./images/energy-cert.jpeg",
    skills: ["Sustainability", "Renewable Energy"],
    link: SOCIAL_LINKS.energySwaraj
  },
  {
    title: "Typing Mastery",
    issuer: "Typing.com",
    date: "July 2025",
    description: "Consistent practice resulting in 13 WPM @ 97% accuracy—essential for clean coding.",
    image: "./images/typing-cert.jpg",
    skills: ["Touch Typing", "Efficiency"],
    link: SOCIAL_LINKS.typingCert
  }
];

export const EXPERIENCE_TIMELINE: TimelineItem[] = [
  {
    date: "Nov 2025",
    title: "GlimmerGrid v2.1.0 (Advanced JS)",
    description: "Released the highly optimized grid system with dynamic category logic.",
    type: "milestone",
    relatedProjectTitle: "GlimmerGrid v2.1.0"
  },
  {
    date: "Nov 2025",
    title: "GlimmerGrid v1.0.0 (Launch)",
    description: "Debut of the purple-yellow storefront—my first large-scale UI build.",
    type: "milestone",
    image: "/images/glimmergrid-launch.jpeg"
  },
  {
    date: "Oct 2025",
    title: "IEEE Fusion 360 Workshop",
    description: "Mechanical modeling workshop—designing for 3D printing and engineering.",
    type: "workshop",
    image: "/images/fusion-workshop.jpeg"
  },
  {
    date: "Oct 2025",
    title: "Nautical Horizons Launch",
    description: "Deployed the travel-themed cruise landing page project.",
    type: "milestone",
    relatedProjectTitle: "Nautical Horizons"
  },
  {
    date: "Oct 2025",
    title: "SoloLearn HTML/CSS Certification",
    description: "Certified in frontend fundamentals—beginning of web mastery.",
    type: "certification",
    image: "/images/html-css-cert.jpeg"
  },
  {
    date: "Sep 2025",
    title: "MindLuster JS Completion",
    description: "Mastered ES6 logic to bring interactivity to my web projects.",
    type: "certification",
    image: "/images/js-cert.jpeg"
  },
  {
    date: "Sep 2025",
    title: "Hotel Menu Billing Project",
    description: "Built the Python-based automated ordering and billing tool.",
    type: "milestone",
    relatedProjectTitle: "Hotel Menu Billing System"
  },
  {
    date: "Sep 2025",
    title: "IIT Bombay C Programming Cert",
    description: "Completed Spoken Tutorial exam with high honors.",
    type: "certification",
    image: "/images/c-cert.jpeg"
  },
  {
    date: "Sep 2025",
    title: "Smart Medicine Reminder Build",
    description: "Finalized the ESP8266 IoT hardware and cloud integration.",
    type: "milestone",
    relatedProjectTitle: "Smart Medicine Reminder Box"
  },
  {
    date: "Sep 2025",
    title: "FusionXAI Hackathon Debut",
    description: "Led Team Zephyrus in our first competitive AI pitch.",
    type: "milestone",
    relatedProjectTitle: "ExamGuardian AI"
  },
  {
    date: "Aug 2025",
    title: "AWSome Day Cloud Training",
    description: "Official AWS introduction to scalable global infrastructure.",
    type: "certification",
    image: "/images/aws-cert.jpeg"
  },
  {
    date: "July 2025",
    title: "Scaler Topics C++ Certification",
    description: "Completed intensive C++ training for hardware/software synergy.",
    type: "certification",
    image: "/images/cpp-cert.jpeg"
  },
  {
    date: "July 2025",
    title: "Typing Mastery (13 WPM)",
    description: "Attained certification in typing accuracy and professional speed.",
    type: "certification",
    image: "/images/typing-cert.jpeg"
  },
  {
    date: "July 2025",
    title: "Energy Literacy Training",
    description: "Mastered 12 modules on sustainable energy and carbon reduction.",
    type: "certification",
    image: "/images/energy-cert.jpeg"
  }
];

export const SKILLS: Skill[] = [
  { name: "HTML5", category: "Front-End" },
  { name: "CSS3", category: "Front-End" },
  { name: "JavaScript (ES6+)", category: "Front-End" },
  { name: "Python / OOP", category: "Back-End/Hardware" },
  { name: "C / C++", category: "Back-End/Hardware" },
  { name: "IoT / ESP8266", category: "Back-End/Hardware" },
  { name: "AWS Basics", category: "Tools" },
  { name: "Fusion 360", category: "Tools" },
  { name: "Leadership", category: "Soft Skills" },
  { name: "Touch Typing", category: "Soft Skills" }
];

export const ABOUT_TEXT = "I'm a second-year Computer Engineering student at P.A. College of Engineering. I specialize in bridging the gap between embedded hardware (IoT) and high-performance frontend interfaces. From building smart medical devices to crafting premium CSS experiences, I am a builder who ships real updates constantly.";