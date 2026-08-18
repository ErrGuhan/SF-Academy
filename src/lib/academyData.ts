export interface Program {
  id: string;
  title: string;
  category: "Higher Secondary" | "Academic Foundation" | "Skill Mastery" | "Value Added";
  stream?: string;
  badge: string;
  description: string;
  tagline: string;
  curriculum: string[];
  outcomes: string[];
  careerRoadmap: string[];
  faculty: { name: string; role: string; bio?: string }[];
  accentColor: string;
  image: string;
}

export interface FacultyMember {
  name: string;
  role: string;
  department: string;
  qualification: string;
  image: string;
  quote: string;
}

export interface Testimonial {
  name: string;
  role: string;
  text: string;
  image: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: "Campus" | "Laboratories" | "Languages" | "Events & Athletics";
  image: string;
  description: string;
}

export interface AcademyEvent {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  type: "Workshop" | "Seminar" | "Exhibition";
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  image: string;
  excerpt: string;
}

export interface CareerPosition {
  id: number;
  role: string;
  type: "Full-time" | "Part-time";
  location: string;
  description: string;
  requirements: string[];
}

export interface AcademyDataSet {
  institution: {
    name: string;
    acronym: string;
    tagline: string;
    mission: string;
    vision: string;
    location: string;
    addressDetail: string;
    email: string;
    supportEmail: string;
    phone: string;
    secondaryPhone: string;
    landline: string;
    affiliation: string;
    academicYear: string;
    heroImage: string;
  };
  director: {
    title: string;
    subtitle: string;
    image: string;
    paragraphs: string[];
  };
  stats: { value: string; label: string; detail: string }[];
  programs: Program[];
  skillModules: { title: string; category: string; description: string; tag: string; image: string; icon: string }[];
  facultyList: FacultyMember[];
  testimonials: Testimonial[];
  gallery: GalleryItem[];
  events: AcademyEvent[];
  blogPosts: BlogPost[];
  careers: CareerPosition[];
  faqs: { question: string; answer: string }[];
}

export const ACADEMY_DATA: AcademyDataSet = {
  institution: {
    name: "SF Academy of Excellence",
    acronym: "SFAE",
    tagline: "Shaping Future Leaders",
    mission: "Offer student-focused learning with high academic standards. Integrate real-world skills with classroom education. Empower students through guidance, mentoring, and confidence building. Foster a supportive environment that encourages growth and innovation.",
    vision: "To nurture excellence in every student by combining strong academics, practical skills, and character development for a successful and meaningful future.",
    location: "No 116, M G Road, Muthialpet, Pondicherry-605003 (1st Floor of Anand Studio)",
    addressDetail: "No 116, M G Road, Muthialpet, Pondicherry-605003 (1st Floor of Anand Studio)",
    email: "sfacademy.2026@gmail.com",
    supportEmail: "admissions@sfae.in",
    phone: "+91 9443440135",
    secondaryPhone: "+91 94883 83333",
    landline: "0413 222 3333",
    affiliation: "SSLC & CBSE Integrated Curriculum · Skill & AI-Powered Pedagogy",
    academicYear: "2026–2027",
    heroImage: "https://lh3.googleusercontent.com/aida-public/AB6AXuD9mrkfYbA6rdZX8ooF9Dux_tpj65bAJrUU7Y1SaTsJclc3p3q5LEP2rYOUYuCKf61phbk5INxfGEQwm4mJs06yGlea4d_7PvdrSFfvON8mUsVRS7CJQvXKShL2b2x7aPvqG_UYweVrUmt5V9OngS2Lz22RUBz3uB5XeWv5Y_RtJ-Po6-R8v3Cdo7a5sS53XD3f22iVkdIKRpOZMhLuQ4pFz2kir703-voFe3Dd1PGvL0AdXr53NuO0sMrtgwKmpiMh2xjZtQhGtgc",
  },
  director: {
    title: "Director",
    subtitle: "Transforming Learning into an Art",
    image: "https://picsum.photos/seed/director/600/600",
    paragraphs: [
      "Education is a beautiful art. However, the art of learning with deep understanding has, unfortunately, become a burden for students today. One of the main reasons is the pressure from parents who expect their children to always come out on top. Wanting them to succeed is not wrong—but the confusion lies in how to help them achieve it.",
      "Group learning in schools alone is not enough. Students need personalized attention, where each subject is taught with focus and care, helping them stay engaged and excel.",
      "At SF Academy, we bridge this gap by providing structured learning, personal guidance, and high-impact skills that help every student master their subjects with clarity, confidence, and passion."
    ]
  },
  stats: [
    { value: "100%", label: "Board Pass Rate", detail: "Exemplary Academic Distinction" },
    { value: "15:1", label: "Student-Faculty Ratio", detail: "Personalized Mentorship & Care" },
    { value: "4+", label: "Global Languages", detail: "English, French, Hindi & Tamil" },
    { value: "2026-27", label: "Admissions Open", detail: "Grades 3 to 12 & Specializations" },
  ],
  programs: [
    {
      id: "science-medical",
      title: "Science & Medical Pathway (Group A)",
      category: "Higher Secondary",
      stream: "Physics · Chemistry · Mathematics · Biology",
      badge: "NEET & Medical Research Ready",
      tagline: "Rigorous scientific inquiry and laboratory-first discovery for future doctors and researchers.",
      description: "A rigorous stream for students aspiring for careers in medicine, research, and pure sciences. Covers Physics, Chemistry, Maths, and Biology with high-level conceptual clarity, hands-on lab experiments, and competitive entrance exam foundation.",
      curriculum: [
        "Physics: Mechanics, Thermodynamics, Electromagnetism & Modern Physics",
        "Chemistry: Organic Synthesis, Inorganic Analysis & Physical Chemistry",
        "Mathematics: Calculus, Analytical Geometry, Algebra & Trigonometry",
        "Biology: Botany, Advanced Zoology, Genetics & Molecular Physiology",
        "Practical Advanced Laboratory Sessions & Experimental Verification",
        "NEET / CUET / Olympiad Problem-Solving Masterclasses"
      ],
      outcomes: [
        "Readiness for Medical & Science Entrance Exams (NEET, IISER, CUET)",
        "Strong Analytical Reasoning and Empirical Deduction Skills",
        "Rigorous Foundation for Higher Education in Pure & Applied Sciences",
        "Practical Laboratory Instrument Proficiency and Safety Discipline"
      ],
      careerRoadmap: [
        "MBBS / BDS / Veterinary Medicine",
        "Biotechnology & Genetic Engineering",
        "Pharmaceutical Sciences & Pure Physics Research",
        "Bioinformatics & Neuroscience"
      ],
      faculty: [
        { name: "Dr. Aruna Iyer", role: "Head of Sciences & Medical Research" },
        { name: "Mr. Rajesh Kumar", role: "Science Coordinator" }
      ],
      accentColor: "#10B981",
      image: "https://picsum.photos/seed/campus2/800/600"
    },
    {
      id: "technology-computing",
      title: "Technology & Computing Pathway (Group B)",
      category: "Higher Secondary",
      stream: "Physics · Chemistry · Mathematics · Computer Science",
      badge: "AI & Engineering Fast-Track",
      tagline: "Equipping next-generation software architects, AI builders, and engineers.",
      description: "Tailored for future tech innovators. Focuses on Physics, Chemistry, Maths, and Computer Science to prepare students for engineering, software development, artificial intelligence, and technology-driven global careers.",
      curriculum: [
        "Physics: Applied Electronics, Semiconductor Devices & Wave Optics",
        "Chemistry: Materials Science, Nanotechnology & Chemical Engineering Basics",
        "Mathematics: Advanced Calculus, Linear Algebra, Probability & Statistics",
        "Computer Science: Python, C++, Data Structures, Algorithms & SQL",
        "Artificial Intelligence, Machine Learning & Web Architecture Fundamentals",
        "Project-Based Collaborative Software Development in our Modern Lab"
      ],
      outcomes: [
        "Proficiency in High-Level Programming Languages & Code Architecture",
        "Algorithmic Thinking & Complex Problem-Solving Agility",
        "Comprehensive Preparation for Engineering Entrances (JEE Main / Advanced / BITSAT)",
        "Deep Understanding of Modern Cloud, AI, and Digital Ecosystems"
      ],
      careerRoadmap: [
        "Computer Science & Artificial Intelligence Engineering",
        "Robotics, IoT & Embedded Systems",
        "Data Science, Cybersecurity & Cloud Architecture",
        "Full-Stack Web & Mobile App Development"
      ],
      faculty: [
        { name: "Mr. Rajesh Kumar", role: "Lead Computer Science Faculty & Tech Innovation" },
        { name: "Dr. Aruna Iyer", role: "Head of Sciences" }
      ],
      accentColor: "#06B6D4",
      image: "https://picsum.photos/seed/campus3/800/600"
    },
    {
      id: "commerce-business",
      title: "Commerce & Business Pathway (Group C)",
      category: "Higher Secondary",
      stream: "Accountancy · Commerce · Business Maths · Economics",
      badge: "Finance & Entrepreneurship",
      tagline: "Fostering strategic financial acumen and entrepreneurial leadership for the modern global economy.",
      description: "Designed for future entrepreneurs, corporate executives, and business leaders. Provides deep analytical insights into Accounts, Commerce, Business Mathematics, and Economics with case studies on global market dynamics.",
      curriculum: [
        "Accountancy: Corporate Financial Statements, Auditing & Taxation",
        "Commerce: Business Management Principles, Marketing & Global Trade",
        "Business Mathematics & Applied Statistical Analytics",
        "Economics: Microeconomic Principles, Macroeconomic Policies & Monetary Systems",
        "Financial Literacy, Stock Markets, Investment Portfolios & Valuation",
        "Startup Incubation Drills & Real-World Business Pitch Simulations"
      ],
      outcomes: [
        "Strong Financial Modeling & Balance Sheet Mastery",
        "Understanding of Global Market Dynamics and Fiscal Policies",
        "Robust Foundation for Professional Qualifications (CA, CS, CMA, CFA, MBA)",
        "Proactive Entrepreneurial Mindset & Strategic Decision-Making"
      ],
      careerRoadmap: [
        "Chartered Accountancy (CA) / Company Secretary (CS)",
        "Investment Banking, Fintech & Wealth Management",
        "Business Analytics, Management Consulting & Corporate Law",
        "Startup Venture Creation & International Trade"
      ],
      faculty: [
        { name: "Ms. Elena Rodriguez", role: "Humanities & Commerce Lead" },
        { name: "Prof. Samuel David", role: "Dean of Admissions & Mentorship" }
      ],
      accentColor: "#F59E0B",
      image: "https://picsum.photos/seed/education/800/600"
    },
    {
      id: "foundation-schooling",
      title: "Foundation Schooling (Grades 3–8)",
      category: "Academic Foundation",
      stream: "Primary & Middle School Excellence",
      badge: "Core Literacy & Numeracy",
      tagline: "Igniting curiosity, structured discipline, and joyful exploratory learning during formative years.",
      description: "Covers Primary & Middle School following SSLC & CBSE patterns. Nurturing young minds with core literacy, numeracy, experiential science, languages, and physical development in a safe, caring environment.",
      curriculum: [
        "SSLC & CBSE Integrated Comprehensive Curriculum",
        "Core Literacy, Phonics, Creative Writing & Speed Reading",
        "Mathematical Reasoning, Mental Math & Spatial Geometry",
        "Integrated Environmental Science & Social Studies Inquiry",
        "Creative Arts, Music, Movement & Physical Fitness Drills",
        "Early Multilingual Exposure: English, French, Hindi & Tamil"
      ],
      outcomes: [
        "Strong Foundational Academic and Conceptual Knowledge",
        "Well-Balanced Social, Emotional, and Moral Character Development",
        "Inquisitive Curiosity-Driven Learning Mindset",
        "Poised Confidence in Self-Expression and Classroom Collaboration"
      ],
      careerRoadmap: [
        "Seamless Transition to High School Board Rigor",
        "Early Talent Discovery in STEM, Languages & Sports",
        "Lifelong Habits of Inquisitiveness and Discipline"
      ],
      faculty: [
        { name: "Ms. Sarah Thompson", role: "Primary Education Specialist" }
      ],
      accentColor: "#8B5CF6",
      image: "https://picsum.photos/seed/campus1/800/600"
    },
    {
      id: "board-excellence",
      title: "Board Exam Excellence (Grades 9–10)",
      category: "Academic Foundation",
      stream: "Secondary Level Board Intensive",
      badge: "100% Distinction Track",
      tagline: "Precision exam preparation, deep conceptual mastery, and personalized diagnostic feedback.",
      description: "Focused Secondary Level Preparation to ensure students excel in their 10th-grade board examinations with conceptual clarity, speed, time management, and rigorous mock test routines.",
      curriculum: [
        "Intensive Subject-by-Subject Syllabus Deep-Dive",
        "Systematic Board Exam Question Bank Drills & Marking Schemes",
        "Weekly Full-Length Proctored Mock Examinations with Analytics",
        "One-on-One Doubt Resolution Clinics & Customized Feedback",
        "Stress Management, Concentration Techniques & Exam Blueprinting"
      ],
      outcomes: [
        "Outstanding Board Examination Marks and Top Percentiles",
        "Flawless Conceptual Mastery in Science, Mathematics & Languages",
        "Efficient Exam-Taking Strategies and High Speed Accuracy",
        "Smooth, Confident Readiness for Higher Secondary Stream Selection"
      ],
      careerRoadmap: [
        "Stream Selection with High Confidence and Merit Standing",
        "Solid Grounding for Senior Secondary Entrance Tests"
      ],
      faculty: [
        { name: "Dr. Aruna Iyer", role: "Head of Sciences" },
        { name: "Ms. Elena Rodriguez", role: "Humanities Lead" }
      ],
      accentColor: "#EC4899",
      image: "https://picsum.photos/seed/achievement/800/600"
    },
    {
      id: "language-mastery",
      title: "Multilingual Communication Training",
      category: "Skill Mastery",
      stream: "Hindi · English · French · Tamil",
      badge: "Pondicherry Multilingual Heritage",
      tagline: "Fostering polyglot fluency, cross-cultural appreciation, and articulate international diplomacy.",
      description: "Comprehensive language training in Hindi, English, French, and Tamil to foster global communication skills, phonetics, and conversational mastery.",
      curriculum: [
        "Hindi, English, French, Tamil Training",
        "Conversational Skills & Phonetics Accent Lab",
        "Grammar & Vocabulary Building Systems",
        "Professional Communication & Public Speaking"
      ],
      outcomes: [
        "Fluency in Multiple Regional and International Languages",
        "Cross-Cultural Communication Skills",
        "Global Career & Higher Study Opportunities",
        "Confidence in Social & Professional Settings"
      ],
      careerRoadmap: [
        "International Diplomacy, Translation & Global Relations",
        "Corporate Communications & Global Media",
        "Higher Studies Abroad in France, Europe & English-speaking Countries"
      ],
      faculty: [
        { name: "Ms. Elena Rodriguez", role: "Language Lead" },
        { name: "Mr. Jean-Pierre", role: "French Expert" }
      ],
      accentColor: "#38BDF8",
      image: "https://picsum.photos/seed/language/800/600"
    },
    {
      id: "value-added-courses",
      title: "Value Added Courses",
      category: "Value Added",
      stream: "Photography · AI & ML · Web Design · Media",
      badge: "Future-Ready 2026",
      tagline: "Professional courses to enhance creative and technical skills in the modern world.",
      description: "Photography, Videography, Designing, Editing, AI & Machine Learning, Web Designing with practical hands-on projects.",
      curriculum: [
        "Photography & Videography Techniques",
        "Graphic Designing & Video Editing",
        "AI & Machine Learning Fundamentals",
        "Web Designing & Frontend Development",
        "Practical Hands-on Capstone Projects"
      ],
      outcomes: [
        "Industry-Relevant Professional Skills",
        "Creative & Technical Proficiency",
        "Portfolio Development for Careers & College",
        "Career Readiness in Digital & AI Fields"
      ],
      careerRoadmap: [
        "AI Research, Web Architecture & Digital Media",
        "Creative Direction, UI/UX Design & Content Creation",
        "Tech Entrepreneurship"
      ],
      faculty: [
        { name: "Mr. Rajesh Kumar", role: "Technology Lead" }
      ],
      accentColor: "#D4AF37",
      image: "https://picsum.photos/seed/campus3/800/600"
    }
  ],
  skillModules: [
    {
      title: "Academic Excellence Skills",
      category: "Academic",
      icon: "BookOpen",
      description: "Reading & Writing Techniques, Note-taking Strategies, Exam Strategies, Effective Study Habits.",
      tag: "Core Learning",
      image: "https://picsum.photos/seed/education/800/600"
    },
    {
      title: "Cognitive Development Skills",
      category: "Cognitive",
      icon: "Brain",
      description: "Critical Thinking & Problem Solving, Memory Enhancement Techniques, Decision Making, Logical Reasoning.",
      tag: "Intellect",
      image: "https://picsum.photos/seed/campus2/800/600"
    },
    {
      title: "Communication & Presentation Skills",
      category: "Communication",
      icon: "Mic",
      description: "Speaking & Listening Skills, Public Speaking Mastery, Presentation Techniques, Body Language & Confidence.",
      tag: "Leadership",
      image: "https://picsum.photos/seed/language/800/600"
    },
    {
      title: "Self-Management & Discipline",
      category: "Personal",
      icon: "Compass",
      description: "Time Management Strategies, Goal Setting & Achievement, Stress Management, Self-Discipline & Motivation.",
      tag: "Discipline",
      image: "https://picsum.photos/seed/campus5/800/600"
    },
    {
      title: "Digital & Technology Skills",
      category: "Technology",
      icon: "Code",
      description: "Computer Basics, Internet & Web Navigation, Typing Proficiency, Coding Fundamentals.",
      tag: "Tech Fluent",
      image: "https://picsum.photos/seed/campus3/800/600"
    },
    {
      title: "Creative Expression Skills",
      category: "Creative",
      icon: "HeartHandshake",
      description: "Drawing & Visual Arts, Creative Writing, Music Appreciation & Basics, Dance & Movement.",
      tag: "Creativity",
      image: "https://picsum.photos/seed/achievement/800/600"
    },
    {
      title: "Life Skills & Discipline",
      category: "Holistic",
      icon: "HeartHandshake",
      description: "Health & Wellness, Hygiene Practices, Life Readiness Skills, Personal Discipline.",
      tag: "Life Readiness",
      image: "https://picsum.photos/seed/campus4/800/600"
    }
  ],
  facultyList: [
    {
      name: "Dr. Aruna Iyer",
      role: "Head of Sciences & Medical Research",
      department: "Science & Innovation",
      qualification: "Ph.D. in Biophysical Sciences, 18+ Years Academic Leadership",
      image: "https://picsum.photos/seed/aruna/300/300",
      quote: "Our mission is to replace rote memorization with empirical curiosity, turning every classroom into a living scientific discovery center."
    },
    {
      name: "Mr. Rajesh Kumar",
      role: "Lead Computer Science Faculty & Tech Innovation",
      department: "Technology & Computing",
      qualification: "M.Tech in Computer Science, AI Systems Specialist",
      image: "https://picsum.photos/seed/rajesh/300/300",
      quote: "We don’t just teach students how to write code; we teach them how to engineer solutions that transform communities."
    },
    {
      name: "Ms. Elena Rodriguez",
      role: "Language & Humanities Lead",
      department: "Languages & Global Culture",
      qualification: "M.A. in Linguistics & French Literature, DELF Certified",
      image: "https://picsum.photos/seed/elena/300/300",
      quote: "Languages bridge worlds. In Pondicherry's unique multicultural landscape, our students become articulate global citizens."
    },
    {
      name: "Ms. Sarah Thompson",
      role: "Primary Education Specialist",
      department: "Foundation Schooling",
      qualification: "M.Ed. in Child Psychology & Foundational Learning",
      image: "https://picsum.photos/seed/sarah/300/300",
      quote: "Nurturing young minds requires a delicate balance of boundless encouragement, structure, and joy in daily learning."
    },
    {
      name: "Prof. Samuel David",
      role: "Dean of Admissions & Mentorship",
      department: "Admissions & Counseling",
      qualification: "M.Phil, Former Academic Registrar",
      image: "https://picsum.photos/seed/samuel/300/300",
      quote: "Every child possesses a unique constellation of talents. Our admissions process is designed to uncover and elevate that potential."
    }
  ],
  testimonials: [
    {
      name: "Rev. Sr. Dr. A. Fathima",
      role: "Secretary & Principal, Idhaya College",
      text: "SF Academy of Excellence is a commendable initiative that promotes holistic education and skill enrichment. Such platforms play an important role in guiding students to discover their potential with confidence and clarity. I appreciate this effort in nurturing disciplined, capable, and future-ready individuals.",
      image: "https://picsum.photos/seed/fathima/200/200"
    },
    {
      name: "Vigneshwaran P",
      role: "Senior Software Architect",
      text: "SFAE provides a fantastic platform for students to gain the technical skills needed in today's fast-paced IT industry. Their focus on practical learning and modern technologies like AI and Web Design is exactly what the future workforce needs.",
      image: "https://picsum.photos/seed/vignesh/200/200"
    },
    {
      name: "Lawrence Jaykumar SS",
      role: "Former HOD, Loyola College",
      text: "SF Academy of Excellence focuses on empowering students through skill-based learning. A great platform to discover talent, creativity, and confidence. Shaping individuals to become future-ready with excellence.",
      image: "https://picsum.photos/seed/lawrence/200/200"
    }
  ],
  gallery: [
    {
      id: "campus-main",
      title: "Main Campus & Smart Classrooms",
      category: "Campus",
      image: "https://picsum.photos/seed/campus1/800/600",
      description: "Ergonomic interactive classrooms equipped with 4K digital teaching panels."
    },
    {
      id: "science-labs",
      title: "Advanced Science & Research Laboratories",
      category: "Laboratories",
      image: "https://picsum.photos/seed/campus2/800/600",
      description: "Dedicated physics, chemistry, and biology workstations for hands-on experiment verification."
    },
    {
      id: "ai-lab",
      title: "AI, Robotics & Computing Workstations",
      category: "Laboratories",
      image: "https://picsum.photos/seed/campus3/800/600",
      description: "High-performance coding suites with Python, robotics, and web development infrastructure."
    },
    {
      id: "sports-arena",
      title: "Athletics, Fitness & Sports Complex",
      category: "Events & Athletics",
      image: "https://picsum.photos/seed/campus4/800/600",
      description: "Multi-sport arena fostering physical endurance, teamwork, and athletic distinction."
    },
    {
      id: "library-hub",
      title: "Digital Library & E-Learning Resource Center",
      category: "Campus",
      image: "https://picsum.photos/seed/campus5/800/600",
      description: "Thousands of reference texts, digital research journals, and quiet reading alcoves."
    },
    {
      id: "language-center",
      title: "Indo-French & Multilingual Language Lab",
      category: "Languages",
      image: "https://picsum.photos/seed/language/800/600",
      description: "Acoustic audio consoles for English, French (DELF), Hindi, and Tamil phonetics training."
    }
  ],
  events: [
    {
      id: 1,
      title: "Annual Science & Innovation Fair",
      date: "April 25, 2026",
      time: "10:00 AM - 4:00 PM",
      location: "Main Campus Hall",
      description: "Showcasing creative projects, robotics prototypes, and innovative STEM solutions developed by our students.",
      type: "Workshop"
    },
    {
      id: 2,
      title: "Open House & Admissions Seminar",
      date: "May 12, 2026",
      time: "11:00 AM - 1:00 PM",
      location: "Seminar Room A",
      description: "A detailed session for parents and students about our academic programs, stream pathways, and admission process.",
      type: "Seminar"
    },
    {
      id: 3,
      title: "Multilingual Communication Workshop",
      date: "June 05, 2026",
      time: "2:00 PM - 5:00 PM",
      location: "Indo-French Language Lab",
      description: "Enhance public speaking, conversational debate, and phonetic presentation skills in English, French, Hindi, and Tamil.",
      type: "Workshop"
    }
  ],
  blogPosts: [
    {
      id: 1,
      title: "Celebrating Our 2024–2025 Board Exam Achievers",
      date: "March 15, 2026",
      category: "Achievement",
      image: "https://picsum.photos/seed/achievement/800/600",
      excerpt: "We are proud to announce that our students have achieved a 100% pass rate in the recent board examinations with top regional percentiles."
    },
    {
      id: 2,
      title: "The Importance of Holistic Development in Modern Education",
      date: "February 28, 2026",
      category: "Education",
      image: "https://picsum.photos/seed/education/800/600",
      excerpt: "Education is more than just textbooks. Discover how we integrate practical skill-based learning and character formation into our daily curriculum."
    },
    {
      id: 3,
      title: "New French Language Mastery & DELF Program Launched",
      date: "January 10, 2026",
      category: "Program Update",
      image: "https://picsum.photos/seed/language/800/600",
      excerpt: "Our new multilingual communication training now includes advanced French language modules with interactive audio phonetics consoles."
    }
  ],
  careers: [
    {
      id: 1,
      role: "Senior Science & Physics Faculty (Higher Secondary)",
      type: "Full-time",
      location: "Pondicherry Main Campus",
      description: "Looking for an inspiring educator to lead Physics and NEET/JEE problem-solving masterclasses for Grades 11 & 12.",
      requirements: ["M.Sc. / Ph.D. in Physics", "5+ years of teaching experience", "Passion for student-centered mentoring"]
    },
    {
      id: 2,
      role: "Computer Science & AI Instructor",
      type: "Full-time",
      location: "Pondicherry Main Campus",
      description: "Lead Python programming, web design, and AI literacy courses in our modern computing and robotics labs.",
      requirements: ["B.Tech / M.Tech in CS or IT", "Hands-on proficiency with Python, Web Tech & AI tools", "Strong communication skills"]
    },
    {
      id: 3,
      role: "French Language & Phonetics Specialist",
      type: "Part-time",
      location: "Pondicherry Main Campus",
      description: "Conduct conversational French workshops and DELF certificate preparation in our dedicated language lab.",
      requirements: ["DELF B2 / C1 / C2 Certification or M.A. in French", "Fluency in French phonetics", "Engaging communicative teaching style"]
    }
  ],
  faqs: [
    {
      question: "What grades are offered at SF Academy of Excellence?",
      answer: "We offer comprehensive programs starting from Foundation Schooling (Grades 3–8), Secondary Board Exam Excellence (Grades 9–10), and specialized Higher Secondary Streams (Grades 11–12 in Science & Medical, Technology & Computing, and Commerce & Business)."
    },
    {
      question: "How does SFAE integrate both SSLC and CBSE curriculum patterns?",
      answer: "Our curriculum blends the conceptual rigor and national entrance readiness of CBSE with the syllabus depth of SSLC, supplemented by practical lab experiments, multilingual mastery, and regular diagnostic testing."
    },
    {
      question: "What makes the multilingual communication program unique in Pondicherry?",
      answer: "Honoring Pondicherry's rich Indo-French heritage, we provide comprehensive training in English, French (with DELF exam preparation), Hindi, and Tamil with dedicated phonetic audio consoles."
    },
    {
      question: "How do I apply for Admissions for the 2026–2027 academic year?",
      answer: "Parents and students can submit an online application via our Admissions Portal or visit our campus at No 116, M G Road, Muthialpet, Pondicherry. Our counseling team will contact you within 24 hours to schedule an interaction."
    },
    {
      question: "Are there skill-building courses available alongside regular schooling?",
      answer: "Yes! SFAE provides value-added modules in AI & Machine Learning, Web Design, Photography & Video Editing, Public Speaking, Memory Enhancement, and Self-Management."
    }
  ]
};
