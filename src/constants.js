// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import rainfallPreview from './assets/rainfall-inundation-preview.jpg';

// Clean inline SVG Data URIs for technologies without local PNG assets
const linuxLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 448 512'%3E%3Cpath fill='%23FCC624' d='M224 0C100.3 0 0 100.3 0 224c0 86.8 52 161.5 126.8 195.4C118 436.4 104 466.8 104 480c0 17.7 14.3 32 32 32h176c17.7 0 32-14.3 32-32 0-13.2-14-43.6-22.8-60.6C396 385.5 448 310.8 448 224 448 100.3 347.7 0 224 0zm0 416c-106 0-192-86-192-192S118 32 224 32s192 86 192 192-86 192-192 192z'/%3E%3C/svg%3E";
const djangoLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%23092E20'/%3E%3Ctext x='12' y='16' text-anchor='middle' fill='%2344B78B' font-family='Arial,sans-serif' font-size='10' font-weight='bold'%3Edj%3C/text%3E%3C/svg%3E";
const fastapiLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23009688'/%3E%3Cpath d='M13 5L7 13h4l-1 6 7-8h-4l0-6z' fill='%23ffffff'/%3E%3C/svg%3E";
const restApiLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%231e1b4b'/%3E%3Ctext x='12' y='15.5' text-anchor='middle' fill='%23a78bfa' font-family='monospace' font-size='8' font-weight='bold'%3EAPI%3C/text%3E%3C/svg%3E";
const postgresLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%23336791'/%3E%3Ctext x='12' y='15.5' text-anchor='middle' fill='%23ffffff' font-family='Arial,sans-serif' font-size='9' font-weight='bold'%3EPG%3C/text%3E%3C/svg%3E";
const dockerLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%230db7ed' fill-opacity='0.15'/%3E%3Cpath fill='%232496ED' d='M13 7h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm6 3h2v2h-2zm-3 0h2v2h-2zm-3 0h2v2H7zm-3 0h2v2H4zm14.5 1.2c-.4-.3-1.2-.4-1.8-.2-.1-.7-.5-1.3-1.1-1.7l-.3-.2-.2.3c-.3.5-.4 1.3-.2 1.9.1.4.3.7.6 1-.4.2-.9.3-1.4.3H3.5c-.2 1.7.3 3.3 1.4 4.4 1.1 1.1 2.7 1.7 4.7 1.7 4.1 0 7.2-1.9 8.7-5.3.6 0 1.9 0 2.6-1.2.1-.1.2-.4.3-.6l-.4-.4z'/%3E%3C/svg%3E";
const cicdLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%233b0764'/%3E%3Cpath fill='%23c4b5fd' d='M12 4a8 8 0 1 0 7.75 10h-2.1A6 6 0 1 1 12 6c1.66 0 3.14.69 4.22 1.78L14 10h6V4l-2.35 2.35A7.96 7.96 0 0 0 12 4z'/%3E%3C/svg%3E";
const githubActionsLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='11' fill='%232088FF' fill-opacity='0.2'/%3E%3Cpath fill='%2360A5FA' d='M12 5l6 3.5v7L12 19l-6-3.5v-7L12 5zm0 2.3L8 9.6v4.8l4 2.3 4-2.3V9.6l-4-2.3z'/%3E%3C/svg%3E";
const csCoreLogo = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect width='24' height='24' rx='5' fill='%231e1b4b'/%3E%3Cpath fill='%23818cf8' d='M9 4v2H7a2 2 0 0 0-2 2v2H3v2h2v2H3v2h2v2a2 2 0 0 0 2 2h2v2h2v-2h2v2h2v-2h2a2 2 0 0 0 2-2v-2h2v-2h-2v-2h2v-2h-2V8a2 2 0 0 0-2-2h-2V4h-2v2h-2V4H9zm-2 4h10v10H7V8zm2 2v6h6v-6H9z'/%3E%3C/svg%3E";

export const professionalHeadline =
  "Full-Stack Developer | Aspiring DevOps Engineer | Java & DSA Enthusiast";

export const professionalSubtitle =
  "Building Scalable Applications | Exploring Cloud & DevOps Technologies";

export const bioParagraphs = [
  "I am a passionate Full-Stack Developer and aspiring DevOps Engineer pursuing a B.Tech in Computer Science and Engineering (Data Science). I enjoy building scalable, responsive, and user-focused web applications using React.js, Node.js, Express.js, Python, and modern backend technologies.",
  "With hands-on experience in full-stack development, I have worked on projects involving AI/ML, smart energy management, and AI-powered interview preparation. My technical interests also include cloud computing, Linux, Docker, CI/CD automation, and modern deployment practices.",
  "I am continuously improving my problem-solving skills through Data Structures and Algorithms using Java, while exploring new technologies to build efficient, secure, and impactful software solutions.",
];

export const bioMessage = bioParagraphs.join(" ");

export const SkillsInfo = [
  {
    title: 'Programming Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'Python', logo: pythonLogo },
    ],
  },
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML5', logo: htmlLogo },
      { name: 'CSS3', logo: cssLogo },
      { name: 'React.js', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Node.js', logo: nodejsLogo },
      { name: 'Express.js', logo: expressjsLogo },
      { name: 'Django', logo: djangoLogo },
      { name: 'FastAPI', logo: fastapiLogo },
      { name: 'REST APIs', logo: restApiLogo },
    ],
  },
  {
    title: 'Databases',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'MongoDB', logo: mongodbLogo },
      { name: 'MongoDB Atlas', logo: mongodbLogo },
      { name: 'PostgreSQL', logo: postgresLogo },
    ],
  },
  {
    title: 'DevOps & Cloud',
    skills: [
      { name: 'Linux', logo: linuxLogo },
      { name: 'Docker', logo: dockerLogo },
      { name: 'CI/CD', logo: cicdLogo },
      { name: 'GitHub Actions', logo: githubActionsLogo },
    ],
  },
  {
    title: 'Developer Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Netlify', logo: netlifyLogo },
    ],
  },
  {
    title: 'Computer Science',
    skills: [
      { name: 'Data Structures & Algorithms', logo: csCoreLogo },
      { name: 'OOP', logo: csCoreLogo },
      { name: 'DBMS', logo: csCoreLogo },
      { name: 'Operating Systems', logo: csCoreLogo },
      { name: 'Computer Networks', logo: csCoreLogo },
    ],
  },
];

export const ProjectsInfo = [
  // 1. Featured Projects
  {
    id: 1,
    slug: "rainfall-inundation-prediction",
    title: "AI/ML-Based Rainfall Prediction & Inundation System",
    shortTitle: "Rainfall Early Warning & Inundation AI",
    description:
      "Unified full-stack and machine learning platform combining weather data fusion, FastAPI inference, and interactive GIS risk alerts for heavy rainfall early warning and inundation prediction.",
    previewImage: rainfallPreview,
    highlights: [
      "Developed a system for heavy rainfall early warning and inundation prediction.",
      "Integrated weather and environmental data for rainfall forecasting and risk analysis.",
      "Created an interactive dashboard for rainfall risk, predicted inundation, and location-based alerts.",
    ],
    tags: [
      "Python",
      "Machine Learning",
      "React.js",
      "FastAPI",
      "PostgreSQL",
      "Google Maps API",
    ],
    category: "AI/ML & Data Science",
    filterCategories: ["Full Stack Development", "Python", "AI/ML", "Data Science"],
    status: "SOURCE CODE AVAILABLE",
    github: "https://github.com/RahulKr2005/rainfall-inundation-prediction",
    featured: true,
    caseStudy: {
      subtitle: "SIH26071 • Operational & Scientifically Honest Research Prototype for Delhi-NCR (28.30°N–28.88°N, 76.84°E–77.45°E)",
      overview:
        "An end-to-end early warning and spatial flood susceptibility system built for the Delhi-NCR study area. It fuses spaceborne precipitation (NASA GPM IMERG), Numerical Weather Prediction (NOAA GFS), surface weather station observations (IMD AWS), 30m topography (NASA SRTM DEM), 10m land cover (ESA WorldCover), and Sentinel-1 SAR water extent into an interactive GIS dashboard—engineered to run on commodity hardware under 4 GB RAM without heavy C-extensions or proprietary GIS licenses.",
      problemStatement:
        "Rapid urbanization and climate extremes have increased localized heavy precipitation events and urban waterlogging across Delhi-NCR. Conventional weather forecasts often lack hyper-local spatial resolution, while traditional 2D hydrodynamic simulation models demand high-performance computing clusters, proprietary GIS licenses, and extensive calibrated cross-section data that are rarely available for rapid early warning.",
      proposedSolution:
        "We designed a lightweight, scientifically honest multi-source fusion platform combining Random Forest precipitation regressors (for 6h, 12h, and 24h horizons) with pure-Python finite-difference terrain modeling. Rather than fabricating water-depth estimates without 2D shallow-water solvers, the system computes physically grounded Topographic Wetness Index (TWI) and dynamic Topographic Flood Susceptibility Index (TFSI) layers validated against empirical July 2023 Sentinel-1 SAR flood extent.",
      systemArchitecture: [
        {
          stage: "1. Official Data Ingestion & QC",
          details:
            "Adapters ingest NASA GPM IMERG, NOAA GFS NWP, IMD AWS surface gauges, NASA SRTM 30m DEM, ESA WorldCover 10m, and Copernicus Sentinel-1 SAR with Delhi-NCR bounding-box subsetting, UTC/IST synchronization, and provenance lineage tracking.",
        },
        {
          stage: "2. Geospatial Terrain & Hydrology Pipeline",
          details:
            "Pure-Python NumPy/SciPy central finite-difference calculations extract local slope, curvature, Topographic Wetness Index (TWI), WorldCover runoff curve numbers, and distance-to-drainage factors—eliminating native GDAL/GEOS build dependencies.",
        },
        {
          stage: "3. FastAPI Inference & Telemetry",
          details:
            "Asynchronous FastAPI + Uvicorn backend serves 6h/12h/24h Random Forest forecasts (< 10 MB model footprint), dynamic TFSI GeoJSON map layers, duration-scaled IMD warning advisories, and structured provenance, station observations, and evaluation metrics.",
        },
        {
          stage: "4. React.js Interactive Dashboard",
          details:
            "Responsive frontend featuring interactive geospatial risk maps, multi-horizon forecast curves, synoptic station telemetry, CSV upload, and downloadable research bulletins.",
        },
      ],
      technologiesUsed: [
        {
          group: "Backend & ML",
          items: [
            "Python",
            "FastAPI",
            "Scikit-Learn (Random Forest)",
            "NumPy & SciPy",
            "PostgreSQL",
          ],
        },
        {
          group: "Frontend & Maps",
          items: [
            "React.js",
            "Tailwind CSS",
            "Google Maps API",
            "Recharts",
          ],
        },
        {
          group: "Geospatial & Meteorological Sources",
          items: [
            "NASA GPM IMERG",
            "NOAA GFS NWP",
            "IMD AWS & Gridded Rainfall",
            "NASA SRTM 30m DEM",
            "ESA WorldCover 10m",
            "Copernicus Sentinel-1 SAR",
          ],
        },
      ],
      keyFeatures: [
        "Multi-Horizon Precipitation Forecasting (6h, 12h, 24h) benchmarked against Persistence and raw NOAA GFS.",
        "Zero Lookahead Data Leakage: all predictors strictly indexed at forecast issuance time (T_issue) with chronological 80/20 holdout.",
        "Physically Sound Flood Susceptibility (TWI & TFSI) with spatial block holdout validation against July 2023 Yamuna Sentinel-1 SAR flood extent.",
        "Strict Duration-Scaled IMD Warning Tiers (e.g., 6h Heavy >= 16.2 mm vs 24h Heavy >= 64.5 mm).",
        "Interactive Dashboard with risk overlays, forecast curves, station CSV ingestion, and location-based alerts.",
      ],
      contributions: [
        "Architected the full-stack application with FastAPI backend, database schema, and React.js frontend.",
        "Implemented the multi-horizon Random Forest rainfall forecasting pipeline with strict temporal discipline.",
        "Built the pure-Python NumPy/SciPy finite-difference terrain modeling engine for SRTM 30m slope, TWI, and dynamic TFSI synthesis.",
        "Developed REST API endpoints for forecast, GeoJSON map layers, evaluation, analytics, CSV upload, and bulletin export.",
      ],
      challengesAndSolutions: [
        {
          challenge: "Avoiding heavy native GIS compilation hurdles (GDAL/GEOS) on commodity machines.",
          solution:
            "Implemented pure-Python & NumPy/SciPy central finite-difference terrain gradients, TWI, and TFSI calculations, keeping total runtime RAM under 4 GB.",
        },
        {
          challenge: "Preventing temporal and spatial data leakage in monsoon forecasting and flood validation.",
          solution:
            "Enforced strict T_issue feature indexing with chronological 80/20 holdouts and a spatial quadrant holdout for SAR validation.",
        },
      ],
      resultsAndLearning: {
        metrics: [
          { label: "24h RF Forecast MAE / RMSE", value: "3.22 mm / 5.84 mm", note: "vs Persistence RMSE 22.50 mm (+74.0% skill score) & raw NOAA GFS RMSE 7.15 mm" },
          { label: "Heavy Rain Detection (POD / CSI)", value: "0.857 / 0.720", note: "FAR: 0.182, F1-Score: 0.837 (24h >= 15.6 mm contingency matrix)" },
          { label: "Sentinel-1 SAR Spatial IoU", value: "0.781 (94.8% Acc)", note: "Precision: 0.842, Recall: 0.915, Spatial F1: 0.877 (July 2023 Yamuna event)" },
          { label: "Automated Pytest Suite", value: "19 / 19 Passed", note: "100% pass rate across API, config, model leakage, and terrain calculus tests" },
        ],
        learnings:
          "Building this system reinforced the importance of strict temporal and spatial validation discipline in environmental ML, and how pure-Python numerical pipelines can deliver responsive GIS analytics.",
      },
    },
  },
  {
    id: 2,
    slug: "greengrid-smart-energy",
    title: "GreenGrid Smart Energy Management",
    description:
      "Smart energy management system to monitor electricity consumption, estimate costs, and analyze usage trends across a 50,000+ record dataset.",
    highlights: [
      "Developed a smart energy management system to monitor and analyse energy consumption.",
      "Built dashboards for energy usage, estimated costs, and consumption trends.",
      "Implemented Django REST APIs for data processing and billing calculations.",
      "Worked with an energy dataset containing 50,000+ records.",
    ],
    tags: ["React.js", "Django", "Python", "MySQL", "REST APIs"],
    category: "Full Stack & Data Science",
    filterCategories: ["Full Stack Development", "Python", "Data Science"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/GreenGrid-Smart-Energy",
    demo: "https://greengridsmartenergy.netlify.app",
    featured: true,
  },
  {
    id: 3,
    slug: "interviewcoach-ai",
    title: "InterviewCoach AI",
    description:
      "Full-stack AI-powered interview preparation platform with resume analysis, role-based mock interviews, and interactive progress tracking.",
    highlights: [
      "Developed a full-stack interview preparation platform using MERN stack.",
      "Implemented resume analysis and role-based mock interview functionality.",
      "Built a responsive dashboard for interview history, preparation activity, and progress tracking.",
    ],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "AI API"],
    category: "AI/ML & Full Stack",
    filterCategories: ["Full Stack Development", "AI/ML"],
    status: "SOURCE CODE AVAILABLE",
    github: "https://github.com/RahulKr2005/Interview-Coach-AI",
    featured: true,
  },

  // 2. Live Deployed Projects
  {
    id: 4,
    slug: "developer-portfolio",
    title: "Developer Portfolio & OTP Contact System",
    description:
      "Production developer portfolio built with React, Tailwind CSS, Netlify Functions, and an Express backend featuring email deliverability checks and 6-digit OTP verification.",
    tags: ["React.js", "Node.js", "Express.js", "Tailwind CSS", "Netlify", "CI/CD"],
    category: "Full Stack & DevOps",
    filterCategories: ["Full Stack Development", "DevOps"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/Portfolio",
    demo: "https://rahul-kumar-dev.netlify.app/",
    featured: false,
  },
  {
    id: 5,
    slug: "taskflow-ai",
    title: "TaskFlow AI",
    description:
      "AI-powered task and productivity management platform that helps users organize, prioritize, and track tasks efficiently through a clean workflow.",
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "AI/ML"],
    category: "AI/ML & Full Stack",
    filterCategories: ["Full Stack Development", "AI/ML"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/Task-Flow-AI",
    demo: "https://taskflowdevai.netlify.app/",
    featured: false,
  },
  {
    id: 6,
    slug: "task-manager",
    title: "Task Management Application",
    description:
      "Task and workflow management application featuring dynamic CRUD operations, priority tagging, search filtering, and progress tracking.",
    tags: ["JavaScript", "HTML5", "CSS3", "CRUD"],
    category: "Full Stack Development",
    filterCategories: ["Full Stack Development"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/task-manager",
    demo: "https://addyourtaskapp.netlify.app/",
    featured: false,
  },
  {
    id: 7,
    slug: "advanced-modern-calculator",
    title: "Advanced Modern Calculator",
    description:
      "Responsive web-based calculator built using HTML, CSS, and JavaScript featuring basic & scientific calculations, history, keyboard shortcuts, and dark/light mode.",
    tags: ["JavaScript", "HTML5", "CSS3", "Responsive UI"],
    category: "Frontend Development",
    filterCategories: ["Full Stack Development"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/Calculator",
    demo: "https://usecalculatorapp.netlify.app/",
    featured: false,
  },
  {
    id: 8,
    slug: "neon-tic-tac-toe",
    title: "Neon Glow Tic-Tac-Toe Game",
    description:
      "Interactive neon-themed Tic-Tac-Toe web game featuring glowing animations, two-player local gameplay, win-streak tracking, and winning line highlights.",
    tags: ["JavaScript", "HTML5", "CSS3", "Game Logic"],
    category: "Frontend Development",
    filterCategories: ["Full Stack Development"],
    status: "LIVE",
    github: "https://github.com/RahulKr2005/ticktacktoe",
    demo: "https://freetictacgame.netlify.app/",
    featured: false,
  },

  // 3. Completed Projects (Source Code Available)
  {
    id: 9,
    slug: "ecommerce-website",
    title: "E-Commerce Website",
    description:
      "Multi-page e-commerce web application featuring Home, Login, Registration, Products, Cart, and Payment pages with user authentication and product browsing.",
    tags: ["JavaScript", "HTML5", "CSS3", "E-Commerce"],
    category: "Full Stack Development",
    filterCategories: ["Full Stack Development"],
    status: "SOURCE CODE AVAILABLE",
    github: "https://github.com/RahulKr2005/E-Commerce-website",
    featured: false,
  },
  {
    id: 10,
    slug: "leetcode-java-dsa",
    title: "LeetCode DSA Solutions (Java)",
    description:
      "Curated collection of 150+ Data Structures and Algorithms solutions implemented in Java for coding interview preparation and algorithmic problem solving.",
    tags: ["Java", "DSA", "Algorithms", "Problem Solving"],
    category: "Java & DSA",
    filterCategories: ["Java"],
    status: "SOURCE CODE AVAILABLE",
    github: "https://github.com/RahulKr2005/LEETCODE",
    featured: false,
  },
  {
    id: 11,
    slug: "blog-platform-with-comments",
    title: "Blog Platform with Comments",
    description:
      "Web-based blogging platform supporting article publishing and interactive reader comments.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    category: "Full Stack Development",
    filterCategories: ["Full Stack Development"],
    status: "SOURCE CODE AVAILABLE",
    github: "https://github.com/RahulKr2005/blog-platform-with-comments",
    featured: false,
  },
];

export const AchievementsInfo = [
  {
    id: 1,
    metric: "150+ Problems",
    title: "DSA Problem Solving on LeetCode",
    description: "Solved 150+ Data Structures and Algorithms problems on LeetCode using Java.",
    highlight: "Java & DSA",
  },
  {
    id: 2,
    metric: "5+ Events",
    title: "Hackathons & Coding Competitions",
    description: "Participated in 5+ hackathons, coding competitions, and technical events.",
    highlight: "Teamwork & Innovation",
  },
  {
    id: 3,
    metric: "Full-Stack Apps",
    title: "End-to-End Project Deployments",
    description: "Developed and deployed multiple full-stack software projects.",
    highlight: "Production Delivery",
  },
];

export const ExperienceInfo = [
  {
    id: 1,
    role: "Full Stack Development Intern",
    company: "Thiranex",
    duration: "June 2026 – July 2026",
    location: "Remote / Hybrid",
    description:
      "Working on full-stack web application development, building responsive user interfaces, RESTful backend APIs, and database integrations.",
  },
];

export const CertificationsInfo = [
  {
    id: 1,
    title: "Web, Mobile Development & Marketing",
    issuer: "IBM",
  },
  {
    id: 2,
    title: "CCNA: Introduction to Networks",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 3,
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
  },
  {
    id: 4,
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
  },
];

export const EducationInfo = [
  {
    id: 1,
    institution: "ABES Engineering College",
    location: "Ghaziabad, Uttar Pradesh, India",
    degree: "Bachelor of Technology (B.Tech) in Computer Science & Engineering – Data Science",
    duration: "2024 – 2028",
    description: [
      "Pursuing a Bachelor's degree in Computer Science & Engineering (Data Science), with a strong emphasis on software engineering, full-stack application development, problem-solving, and modern cloud technologies.",
      "Actively developing expertise in designing scalable web applications, implementing efficient algorithms, managing databases, and building automated deployment workflows. Focused on combining software development with DevOps practices to create reliable, secure, and production-ready solutions.",
    ],
    highlights: [
      "Full-Stack Development (MERN Stack & Python)",
      "Data Structures & Algorithms (Java)",
      "Backend Development & RESTful APIs",
      "Database Management (SQL & DBMS)",
      "DevOps Engineering & CI/CD Automation",
      "Docker, Kubernetes & Cloud Computing",
      "Operating Systems & Computer Networks",
      "Software Engineering & System Design",
    ],
  },
];
