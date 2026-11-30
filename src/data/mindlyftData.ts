import type {
  DepartmentItem,
  PortfolioItem,
  ProductItem,
  ServiceItem,
  TeamMember,
} from '../types';

export const IMAGES = {
  aboutCore: '/src/assets/images/about_ai_core_1795861591658.jpg',
  aiLab: '/src/assets/images/dept_ai_lab_1795861592932.jpg',
  robotics: '/src/assets/images/dept_robotics_1795861593103.jpg',
  drones: '/src/assets/images/dept_drones_1795861593749.jpg',
  softwareApp: '/src/assets/images/dept_software_app_1795861593767.jpg',
  prototyping: '/src/assets/images/dept_prototyping_1795861594301.jpg',
} as const;

export const PARTNER_SLOTS = [
  {
    category: 'Strategic Partners',
    name: 'Approved Strategic Partner Slot',
    note: 'Reserved for verified strategic partner logo',
  },
  {
    category: 'Technology Collaborators',
    name: 'Approved Technology Collaborator Slot',
    note: 'Reserved for verified technology collaborator logo',
  },
  {
    category: 'Academic Collaborations',
    name: 'Approved Academic Institution Slot',
    note: 'Reserved for verified academic research partner',
  },
  {
    category: 'Innovation Ecosystem',
    name: 'Approved Innovation Ecosystem Slot',
    note: 'Reserved for verified incubator or ecosystem ally',
  },
];

export const FUTURE_CAPABILITIES = [
  {
    id: 'ai',
    number: '01',
    title: 'Artificial Intelligence',
    summary: 'Applied machine learning, generative AI, and agentic reasoning tailored for enterprise workflows.',
    detail:
      'From custom domain models to multi-agent orchestration, we design transparent AI systems that accelerate decision-making without disrupting existing operations.',
  },
  {
    id: 'automation',
    number: '02',
    title: 'Intelligent Automation',
    summary: 'End-to-end process orchestration that removes repetitive operational bottlenecks.',
    detail:
      'We connect data pipelines, document intelligence, and human-in-the-loop approvals so teams spend less time on manual coordination and more on strategy.',
  },
  {
    id: 'robotics',
    number: '03',
    title: 'Robotics and Smart Systems',
    summary: 'Hardware-software integration bridging autonomous robotics, sensors, and edge compute.',
    detail:
      'Our engineering labs pair kinematic control with real-time computer vision to deploy dependable robotic and aerial systems in physical environments.',
  },
  {
    id: 'rd',
    number: '04',
    title: 'Research and Development',
    summary: 'Continuous experimentation from early scientific hypothesis to testable physical or software prototypes.',
    detail:
      'Dedicated R&D tracks validate emerging architectures, sensor fusion, and novel human-machine interfaces before committing to full-scale rollout.',
  },
  {
    id: 'transformation',
    number: '05',
    title: 'Digital Transformation',
    summary: 'Unified cloud platforms, custom enterprise software, and modern mobile experiences.',
    detail:
      'We modernize fragmented legacy systems into cohesive, API-first software platforms engineered for security, clarity, and long-term scale.',
  },
];

export const DEPARTMENTS: DepartmentItem[] = [
  {
    slug: 'ai-lab',
    index: '01',
    title: 'AI Lab',
    tagline: 'Applied Intelligence, Agentic Systems & Computer Vision',
    description:
      'Artificial Intelligence, Machine Learning, Deep Learning, Generative AI, Agentic AI, Computer Vision, and intelligent automation.',
    longDescription:
      'The MindLyft AI Lab serves as our applied research and model engineering engine. We build reliable machine learning pipelines, domain-adapted generative AI assistants, autonomous agent workflows, and real-time computer vision models designed for measurable business clarity.',
    image: IMAGES.aiLab,
    focusAreas: [
      'Machine Learning & Predictive Modelling',
      'Deep Learning & Neural Architectures',
      'Generative AI & Retrieval Systems',
      'Agentic AI Workflow Orchestration',
      'Computer Vision & Visual Inspection',
      'Intelligent Process Automation',
    ],
    deliverables: [
      'Production-ready inference APIs and model evaluation harnesses',
      'Private enterprise knowledge assistants with role-aware access',
      'Automated visual quality and spatial detection pipelines',
    ],
    architectureHighlights: [
      'Human-in-the-loop verification checkpoints',
      'Deterministic guardrails around generative outputs',
      'Modular deployment across cloud and edge environments',
    ],
  },
  {
    slug: 'robotics',
    index: '02',
    title: 'Robotics',
    tagline: 'Mechatronics, Sensor Fusion & Autonomous Control',
    description:
      'Robotics engineering, intelligent robotic systems, automation, sensors, and hardware-software integration.',
    longDescription:
      'Our Robotics division bridges mechanical design, embedded control firmware, and AI perception. We engineer intelligent robotic manipulators, autonomous mobile platforms, and synchronized sensor arrays built for dependable real-world operation.',
    image: IMAGES.robotics,
    focusAreas: [
      'Robotic Kinematics & Motion Planning',
      'Embedded Firmware & Actuation Control',
      'LiDAR, Depth & Tactile Sensor Integration',
      'Hardware-Software Telemetry Bridges',
      'Automated Workcell Orchestration',
    ],
    deliverables: [
      'Custom robotic automation prototypes and control stacks',
      'Real-time telemetry dashboards and safety interlocks',
      'Simulation-to-hardware validation pipelines',
    ],
    architectureHighlights: [
      'Low-latency closed-loop feedback systems',
      'Modular ROS-compatible software interfaces',
      'Safety-first physical envelope monitoring',
    ],
  },
  {
    slug: 'drones',
    index: '03',
    title: 'Drones',
    tagline: 'UAV Engineering, Aerial Intelligence & Autonomous Flight',
    description:
      'Drone technology, UAV development, aerial intelligence, autonomous navigation, and computer vision applications.',
    longDescription:
      'MindLyft AI Drones develops unmanned aerial systems equipped with onboard perception and autonomous mission planning. From precision mapping and infrastructure inspection to aerial telemetry, we turn flight data into actionable operational intelligence.',
    image: IMAGES.drones,
    focusAreas: [
      'Custom UAV Airframe & Payload Integration',
      'Autonomous Waypoint & Obstacle Navigation',
      'Onboard Computer Vision & Edge Inference',
      'Aerial Mapping, Photogrammetry & Inspection',
      'Ground Control & Fleet Telemetry Software',
    ],
    deliverables: [
      'Autonomous inspection flight workflows and mission planners',
      'Real-time aerial video analytics and anomaly tagging',
      'Integrated ground station dashboards linked to enterprise software',
    ],
    architectureHighlights: [
      'Redundant flight-controller telemetry validation',
      'Edge-accelerated vision inference in flight',
      'Seamless sync with enterprise monitoring platforms',
    ],
  },
  {
    slug: 'app-development',
    index: '04',
    title: 'App Development',
    tagline: 'iOS, Android & AI-Powered Cross-Platform Experiences',
    description:
      'Modern mobile application development, Android applications, iOS applications, cross-platform solutions, and AI-powered applications.',
    longDescription:
      'Our App Development team crafts fast, intuitive mobile applications for iOS, Android, and cross-platform ecosystems. Every app is engineered with clean architecture, offline resilience, and native AI capabilities that feel effortless to end users.',
    image: IMAGES.softwareApp,
    focusAreas: [
      'Native iOS & Android Engineering',
      'Cross-Platform Mobile Architecture',
      'AI-Powered Mobile Workflows & Voice/Vision UX',
      'Secure Offline-First Data Synchronization',
      'Enterprise Field & Workforce Companion Apps',
    ],
    deliverables: [
      'Production iOS and Android applications with unified design systems',
      'Mobile telemetry, push notification, and secure auth integration',
      'Continuous release pipelines and automated UI verification',
    ],
    architectureHighlights: [
      'Responsive 60fps interfaces with accessible touch ergonomics',
      'End-to-end encrypted API communication',
      'Tight integration with backend ERP, CRM, and monitoring suites',
    ],
  },
  {
    slug: 'software-development',
    index: '05',
    title: 'Software Development',
    tagline: 'Enterprise Platforms, Cloud Systems & Intelligent APIs',
    description:
      'Custom software, enterprise applications, web development, cloud-based systems, APIs, and intelligent business platforms.',
    longDescription:
      'Software Development at MindLyft AI delivers custom web platforms, scalable cloud backends, and integrated enterprise systems. We design clean, maintainable codebases that connect disparate business workflows into a single dependable source of truth.',
    image: IMAGES.softwareApp,
    focusAreas: [
      'Custom Enterprise Web Applications',
      'Scalable Cloud & Microservice Architectures',
      'REST & Event-Driven API Ecosystems',
      'Role-Based Access & Data Governance',
      'Legacy System Modernization',
    ],
    deliverables: [
      'Full-stack web platforms built with TypeScript and modern cloud tooling',
      'Automated CI/CD pipelines, audit logging, and observability',
      'Unified enterprise portals connecting internal departments',
    ],
    architectureHighlights: [
      'Zero-trust API authentication and input validation',
      'High-availability database schema design',
      'Clean modular UI engineered for daily operational clarity',
    ],
  },
  {
    slug: 'prototyping',
    index: '06',
    title: 'Prototyping',
    tagline: 'Rapid Proof-of-Concept, Hardware Integration & Product Lab',
    description:
      'Product design, proof of concept development, rapid prototyping, hardware integration, and technology experimentation.',
    longDescription:
      'Our Prototyping division turns ambitious technical concepts into working, testable artifacts in weeks rather than months. Combining CAD modeling, additive manufacturing, embedded electronics, and rapid software interfaces, we de-risk innovation early.',
    image: IMAGES.prototyping,
    focusAreas: [
      'Interactive Proof-of-Concept (PoC) Builds',
      '3D Mechanical Design & Rapid Fabrication',
      'Sensor, PCB & Embedded Microcontroller Integration',
      'Product UX Validation & Feasibility Testing',
      'Hardware-to-Cloud Experimental Bridges',
    ],
    deliverables: [
      'Functional physical and digital prototypes ready for stakeholder demos',
      'Technical feasibility reports and production scaling blueprints',
      'Iterative hardware enclosures and embedded firmware testbeds',
    ],
    architectureHighlights: [
      'Fast sprint cycles bridging design and physical engineering',
      'Testable milestones before full-scale manufacturing investment',
      'Direct handoff into MindLyft AI software and robotics teams',
    ],
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'AI & Machine Learning',
  'Robotics',
  'Drone Technology',
  'Software Solutions',
  'Mobile Applications',
  'Research & Development',
  'Product Prototypes',
] as const;

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'emellos-platform',
    category: 'Software Solutions',
    title: 'Emellos Enterprise Operations Suite',
    description:
      'MindLyft AI’s flagship software platform unifying departmental monitoring, sales tracking, and placement assistance workflows.',
    image: IMAGES.softwareApp,
    statusNote: 'Active Product Platform · MindLyft AI',
    isPlaceholder: false,
    departmentSlug: 'software-development',
  },
  {
    id: 'ai-lab-showcase',
    category: 'AI & Machine Learning',
    title: 'Applied Neural & Agentic Workflow Architecture',
    description:
      'Editable Project Placeholder — Reserved for an approved MindLyft AI client deployment showcasing intelligent automation and computer vision.',
    image: IMAGES.aiLab,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Case Study',
    isPlaceholder: true,
    departmentSlug: 'ai-lab',
  },
  {
    id: 'robotics-showcase',
    category: 'Robotics',
    title: 'Autonomous Robotics & Sensor Integration Cell',
    description:
      'Editable Project Placeholder — Reserved for verified robotics engineering deliverables, kinematic control demos, and industrial telemetry.',
    image: IMAGES.robotics,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Case Study',
    isPlaceholder: true,
    departmentSlug: 'robotics',
  },
  {
    id: 'drone-showcase',
    category: 'Drone Technology',
    title: 'Autonomous Aerial Inspection & Mapping UAV',
    description:
      'Editable Project Placeholder — Reserved for approved aerial intelligence missions, autonomous flight paths, and vision analytics.',
    image: IMAGES.drones,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Case Study',
    isPlaceholder: true,
    departmentSlug: 'drones',
  },
  {
    id: 'mobile-showcase',
    category: 'Mobile Applications',
    title: 'Cross-Platform AI Field Companion App',
    description:
      'Editable Project Placeholder — Reserved for approved iOS and Android client applications built by the MindLyft AI mobile team.',
    image: IMAGES.softwareApp,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Case Study',
    isPlaceholder: true,
    departmentSlug: 'app-development',
  },
  {
    id: 'rd-prototype-showcase',
    category: 'Product Prototypes',
    title: 'Rapid Hardware-Software Proof of Concept',
    description:
      'Editable Project Placeholder — Reserved for verified R&D prototypes bridging custom CAD hardware, sensors, and cloud dashboards.',
    image: IMAGES.prototyping,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Case Study',
    isPlaceholder: true,
    departmentSlug: 'prototyping',
  },
  {
    id: 'rd-research-showcase',
    category: 'Research & Development',
    title: 'Multi-Modal Edge Intelligence Experiment',
    description:
      'Editable Project Placeholder — Reserved for published R&D benchmarks and experimental architecture evaluations.',
    image: IMAGES.aboutCore,
    statusNote: 'Editable Showcase Placeholder · Awaiting Approved Publication',
    isPlaceholder: true,
    departmentSlug: 'ai-lab',
  },
];

export const PRODUCTS: ProductItem[] = [
  {
    slug: 'emellos',
    name: 'EMELLOS',
    category: 'Business Communication & Digital Workflows',
    status: 'Coming Soon',
    shortDescription:
      'A future-ready intelligent platform designed to simplify business communication and digital workflows.',
    longDescription:
      'EMELLOS unifies team coordination, structured workflow routing, departmental visibility, and operational follow-through in a single intelligent workspace built for modern organizations.',
    modules: [
      'Unified Digital Workflow Routing',
      'Company Department Monitor Integration',
      'Sales Tracker & Placement Assistance Modules',
      'AI-Assisted Action Summaries & Alerts',
    ],
    targetUsers: ['Operations Leaders', 'Cross-Functional Teams', 'Growing Enterprises'],
    accentType: 'gradient',
  },
  {
    slug: 'hrms',
    name: 'HRMS',
    category: 'Human Resource Management',
    status: 'Coming Soon',
    shortDescription:
      'A human resource management platform designed to streamline employee management, attendance, and organisational processes.',
    longDescription:
      'Built to bring clarity to people operations, MindLyft HRMS centralizes onboarding, attendance logs, leave approvals, role structures, and performance records in one cohesive interface.',
    modules: [
      'Employee Directory & Role Hierarchy',
      'Attendance & Shift Synchronization',
      'Leave & Approval Workflows',
      'Organisational Compliance Records',
    ],
    targetUsers: ['HR Teams', 'People Operations', 'Department Heads'],
    accentType: 'purple',
  },
  {
    slug: 'crms',
    name: 'CRMS',
    category: 'Customer Relationship Management',
    status: 'Coming Soon',
    shortDescription:
      'A customer relationship management solution to manage customer interactions, leads, and business relationships.',
    longDescription:
      'MindLyft CRMS equips client-facing teams with structured lead tracking, interaction timelines, account health visibility, and follow-up automation so no opportunity slips through.',
    modules: [
      'Lead Capture & Qualification Pipelines',
      'Client Interaction & Communication Logs',
      'Account Lifecycle Tracking',
      'Renewal & Follow-Up Scheduling',
    ],
    targetUsers: ['Account Managers', 'Client Success', 'Business Development'],
    accentType: 'blue',
  },
  {
    slug: 'erp',
    name: 'ERP',
    category: 'Enterprise Resource Planning',
    status: 'Coming Soon',
    shortDescription:
      'An integrated enterprise resource planning platform to connect business operations and improve efficiency.',
    longDescription:
      'Designed as the operational backbone for scaling companies, MindLyft ERP connects procurement, inventory, resource allocation, and financial oversight into a unified real-time ledger.',
    modules: [
      'Operations & Inventory Synchronization',
      'Vendor & Procurement Management',
      'Resource Planning & Cost Tracking',
      'Executive Operational Reporting',
    ],
    targetUsers: ['COOs & Finance Teams', 'Supply & Operations', 'Enterprise Administrators'],
    accentType: 'gradient',
  },
  {
    slug: 'department-monitoring-system',
    name: 'DEPARTMENT MONITORING SYSTEM',
    category: 'Operational Visibility & Telemetry',
    status: 'Coming Soon',
    shortDescription:
      'An intelligent monitoring platform to track departmental activities, performance, and operational progress.',
    longDescription:
      'Gain clear, real-time visibility across engineering, sales, support, and operations. The Department Monitoring System highlights milestone velocity, workload balance, and delivery bottlenecks without micromanagement.',
    modules: [
      'Cross-Department Activity Matrix',
      'Milestone & Deliverable Velocity Tracking',
      'Automated Bottleneck & Escalation Alerts',
      'Leadership Readiness Digests',
    ],
    targetUsers: ['Executive Leadership', 'Project Directors', 'Department Leads'],
    accentType: 'purple',
  },
  {
    slug: 'sales-tracker',
    name: 'SALES TRACKER',
    category: 'Sales Intelligence & Pipeline Analytics',
    status: 'Coming Soon',
    shortDescription:
      'A sales intelligence platform designed to monitor leads, sales activities, performance, and business growth.',
    longDescription:
      'Built for revenue clarity, MindLyft Sales Tracker turns daily outreach, stage conversions, and deal progression into clean visual forecasts and actionable team insights.',
    modules: [
      'Real-Time Pipeline Stage Analytics',
      'Rep Activity & Conversion Attribution',
      'Target Attainment & Forecast Views',
      'Automated Deal Follow-Up Reminders',
    ],
    targetUsers: ['Sales Directors', 'Revenue Teams', 'Founders'],
    accentType: 'blue',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning Solutions',
    category: 'Artificial Intelligence',
    description:
      'Custom predictive models, classification systems, and intelligent decision engines built around your domain data.',
    capabilities: [
      'Custom supervised & unsupervised ML pipelines',
      'Demand forecasting and anomaly detection',
      'Computer vision inspection and document parsing',
    ],
    benefits: [
      'Accelerate operational decisions with evidence-backed models',
      'Reduce manual data triage across high-volume workflows',
    ],
    departmentSlug: 'ai-lab',
  },
  {
    id: 'generative-ai',
    title: 'Generative AI Development',
    category: 'Artificial Intelligence',
    description:
      'Enterprise-grade generative AI assistants, semantic search, and grounded content intelligence tailored to your organization.',
    capabilities: [
      'Retrieval-augmented generation (RAG) over private docs',
      'Domain-tuned summarization and synthesis tools',
      'Structured output validation and citation grounding',
    ],
    benefits: [
      'Put institutional knowledge within instant reach of teams',
      'Maintain strict privacy and auditability over enterprise data',
    ],
    departmentSlug: 'ai-lab',
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI Systems',
    category: 'Artificial Intelligence',
    description:
      'Autonomous multi-step AI agents capable of planning, tool execution, verification, and human-in-the-loop collaboration.',
    capabilities: [
      'Tool-using agent orchestration across internal APIs',
      'Multi-agent task routing and verification loops',
      'Approval checkpoints for high-stakes business actions',
    ],
    benefits: [
      'Automate complex multi-system workflows end to end',
      'Keep human reviewers firmly in control of critical outcomes',
    ],
    departmentSlug: 'ai-lab',
  },
  {
    id: 'intelligent-automation',
    title: 'Intelligent Automation',
    category: 'Automation & Workflows',
    description:
      'Smart process automation combining rules engines, document AI, and event-driven integrations across business tools.',
    capabilities: [
      'Automated intake, classification, and routing pipelines',
      'Cross-platform ERP, CRM, and reporting synchronization',
      'Exception handling with smart escalation triggers',
    ],
    benefits: [
      'Eliminate repetitive manual handoffs between departments',
      'Improve turnaround consistency and operational accuracy',
    ],
    departmentSlug: 'software-development',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    category: 'Software Engineering',
    description:
      'Bespoke enterprise applications and internal platforms architected for reliability, security, and long-term evolution.',
    capabilities: [
      'Full-stack TypeScript, Node.js, and cloud-native architecture',
      'Role-based access control and audit-ready data layers',
      'Third-party API integration and legacy modernization',
    ],
    benefits: [
      'Software tailored precisely to your operational workflows',
      'Clean, maintainable engineering owned with full transparency',
    ],
    departmentSlug: 'software-development',
  },
  {
    id: 'web-development',
    title: 'Web Development',
    category: 'Software Engineering',
    description:
      'High-performance corporate web platforms, SaaS interfaces, and interactive digital experiences built with modern standards.',
    capabilities: [
      'Responsive React and modern web architectures',
      'Interactive 3D/WebGL storytelling and data visualization',
      'Accessibility-first, SEO-structured frontend engineering',
    ],
    benefits: [
      'Deliver fast, memorable digital experiences across every device',
      'Establish credible digital leadership for your brand',
    ],
    departmentSlug: 'software-development',
  },
  {
    id: 'mobile-app',
    title: 'Mobile Application Development',
    category: 'Mobile Engineering',
    description:
      'Native iOS, Android, and cross-platform mobile applications enhanced with intelligent features and seamless cloud sync.',
    capabilities: [
      'iOS, Android, and cross-platform engineering',
      'On-device intelligence, camera vision, and offline resilience',
      'Real-time push workflows and enterprise field mobility',
    ],
    benefits: [
      'Equip customers and field teams with responsive mobile tools',
      'Unify mobile experiences with core enterprise platforms',
    ],
    departmentSlug: 'app-development',
  },
  {
    id: 'robotics-solutions',
    title: 'Robotics Solutions',
    category: 'Robotics & Hardware',
    description:
      'Intelligent robotic systems, industrial automation cells, and hardware-software control layers built for physical workflows.',
    capabilities: [
      'Robotic arm and autonomous mobile system integration',
      'Sensor fusion, safety interlocks, and embedded firmware',
      'Vision-guided manipulation and telemetry monitoring',
    ],
    benefits: [
      'Increase precision and repeatability in physical operations',
      'Bridge factory or lab hardware directly into digital dashboards',
    ],
    departmentSlug: 'robotics',
  },
  {
    id: 'drone-technology',
    title: 'Drone Technology',
    category: 'Aerial Systems',
    description:
      'Custom UAV systems, autonomous aerial navigation, and airborne computer vision for inspection and mapping.',
    capabilities: [
      'Autonomous flight path planning and obstacle sensing',
      'Thermal, LiDAR, and optical payload integration',
      'Automated aerial inspection reporting pipelines',
    ],
    benefits: [
      'Inspect large or hazardous sites faster and more safely',
      'Stream structured spatial insights directly to operations teams',
    ],
    departmentSlug: 'drones',
  },
  {
    id: 'prototyping',
    title: 'Prototyping and Product Development',
    category: 'R&D & Hardware',
    description:
      'Rapid proof-of-concept development, 3D product prototyping, and iterative engineering to validate new technology bets.',
    capabilities: [
      'Interactive digital and physical proof-of-concept builds',
      'CAD engineering, 3D fabrication, and PCB integration',
      'Technical feasibility and user validation sprints',
    ],
    benefits: [
      'Test ideas in real environments before full production spend',
      'Compress concept-to-demonstration timelines dramatically',
    ],
    departmentSlug: 'prototyping',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics',
    category: 'Intelligence & Insights',
    description:
      'Unified data pipelines, executive dashboards, and operational telemetry turning fragmented records into clarity.',
    capabilities: [
      'ETL pipelines and structured analytical warehousing',
      'Real-time KPI visualization and departmental scorecards',
      'Cohort, trend, and operational bottleneck diagnostics',
    ],
    benefits: [
      'Replace scattered spreadsheets with one trusted view',
      'Spot emerging opportunities and risks before they compound',
    ],
    departmentSlug: 'software-development',
  },
  {
    id: 'enterprise-tech',
    title: 'Enterprise Technology Solutions',
    category: 'Enterprise Architecture',
    description:
      'Comprehensive technology transformation combining AI, cloud infrastructure, security governance, and custom platforms.',
    capabilities: [
      'End-to-end architecture advisory and systems integration',
      'Multi-department digital platform rollouts',
      'Security hardening, observability, and lifecycle support',
    ],
    benefits: [
      'Align engineering investments directly with business outcomes',
      'Scale organizational capabilities on a resilient foundation',
    ],
    departmentSlug: 'software-development',
  },
];

export const TESTIMONIALS_PLACEHOLDERS = [
  {
    id: 't1',
    quote:
      'Editable Client Review Placeholder — Reserved for an approved testimonial describing a verified MindLyft AI software or AI deployment outcome.',
    name: 'Approved Client Name',
    position: 'Leadership Title',
    company: 'Partner Organisation',
    ratingLabel: 'Verified Rating Pending Approval',
  },
  {
    id: 't2',
    quote:
      'Editable Client Review Placeholder — Reserved for an approved partner statement covering automation, robotics, or R&D collaboration.',
    name: 'Approved Client Name',
    position: 'Operations / Technology Lead',
    company: 'Enterprise Partner',
    ratingLabel: 'Verified Rating Pending Approval',
  },
  {
    id: 't3',
    quote:
      'Editable Client Review Placeholder — Reserved for a verified organisation review once public publishing approval is confirmed.',
    name: 'Approved Client Name',
    position: 'Director / Founder',
    company: 'Client Organisation',
    ratingLabel: 'Verified Rating Pending Approval',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'founder-md',
    group: 'Founder & MD',
    name: 'Ms. Pooja Ahire',
    role: 'Founder & Managing Director',
    bio: 'Founder & Managing Director of MindLyft AI and Vice President of Kalam Centre, guiding intelligent automation strategy, institutional collaborations, and organizational vision.',
    expertise: ['AI Strategy', 'Product Vision', 'Enterprise Partnerships'],
    isPlaceholder: false,
    socials: {
      linkedin: 'https://www.linkedin.com/company/mindlyft-ai',
      website: 'https://www.mindlyftai.com',
    },
  },
  {
    id: 'chairman-srijan',
    group: 'Co-Founder & Directors',
    name: 'Mr. Srijan Pal Singh',
    role: 'Chairman',
    bio: 'Chairman of MindLyft AI and Former Advisor to the President of India, Dr. A.P.J. Abdul Kalam, bringing public leadership, educational vision, and technology governance.',
    expertise: ['Public Leadership', 'Technology Governance', 'Institutional Impact'],
    isPlaceholder: false,
    socials: {
      linkedin: 'https://www.linkedin.com/company/mindlyft-ai',
      website: 'https://www.mindlyftai.com',
    },
  },
  {
    id: 'cofounder-director-1',
    group: 'Co-Founder & Directors',
    name: 'Mr. Mahesh Shinde',
    role: 'Co-Founder & Director',
    bio: 'Co-Founder & Director of MindLyft AI and Founder of Dnyandeep Academy, bridging academic excellence, educational technology, and enterprise platform execution.',
    expertise: ['EdTech & Systems', 'Organizational Growth', 'Client Delivery'],
    isPlaceholder: false,
    socials: {
      linkedin: 'https://www.linkedin.com/company/mindlyft-ai',
      website: 'https://www.mindlyftai.com',
    },
  },
  {
    id: 'advisor-1',
    group: 'Advisors',
    name: 'Approved Strategic Advisor',
    role: 'Technology & Research Advisor',
    bio: 'Approved advisor placeholder providing guidance on applied AI research, academic collaboration, and enterprise governance.',
    expertise: ['Applied AI Research', 'Industry Governance'],
    isPlaceholder: true,
    socials: {
      linkedin: 'https://www.linkedin.com',
    },
  },
  {
    id: 'research-team',
    group: 'Research Team',
    name: 'AI, Robotics & Drone Research Leads',
    role: 'MindLyft AI R&D Division',
    bio: 'Multidisciplinary researchers advancing machine learning, agentic systems, computer vision, autonomous robotics, and UAV navigation.',
    expertise: ['Deep Learning', 'Autonomous Navigation', 'Sensor Fusion'],
    isPlaceholder: true,
    socials: {
      github: 'https://github.com',
    },
  },
  {
    id: 'technical-team',
    group: 'Technical Team',
    name: 'Systems & Hardware Integration Engineers',
    role: 'Technical Engineering Group',
    bio: 'Specialists in embedded systems, cloud infrastructure, rapid prototyping, and hardware-software telemetry integration.',
    expertise: ['Embedded Systems', 'Cloud Infrastructure', 'Prototyping'],
    isPlaceholder: true,
    socials: {
      github: 'https://github.com',
    },
  },
  {
    id: 'development-team',
    group: 'Development Team',
    name: 'Full-Stack, Mobile & Product Engineers',
    role: 'Software & App Development Division',
    bio: 'Software and mobile engineers building EMELLOS, HRMS, CRMS, ERP, Department Monitoring, and Sales Tracker with modern web and mobile stacks.',
    expertise: ['TypeScript & React', 'iOS & Android', 'Enterprise APIs'],
    isPlaceholder: true,
    socials: {
      github: 'https://github.com',
    },
  },
];

export interface PortfolioLeader {
  id: string;
  name: string;
  initials: string;
  role: string;
  credential: string;
  accent: 'purple' | 'blue' | 'gradient';
}

export const PORTFOLIO_LEADERSHIP: PortfolioLeader[] = [
  {
    id: 'srijan-pal-singh',
    name: 'Mr. Srijan Pal Singh',
    initials: 'SP',
    role: 'Chairman',
    credential: 'Former Advisor to the President of India, Dr. A.P.J. Abdul Kalam',
    accent: 'purple',
  },
  {
    id: 'pooja-ahire',
    name: 'Ms. Pooja Ahire',
    initials: 'PA',
    role: 'Founder & Managing Director',
    credential: 'Vice President, Kalam Centre',
    accent: 'gradient',
  },
  {
    id: 'mahesh-shinde',
    name: 'Mr. Mahesh Shinde',
    initials: 'MS',
    role: 'Co-Founder & Director',
    credential: 'Founder, Dnyandeep Academy',
    accent: 'blue',
  },
];

export interface PortfolioServiceOffering {
  number: string;
  title: string;
  description: string;
  iconKey:
    | 'compass'
    | 'bot'
    | 'workflow'
    | 'message'
    | 'brain'
    | 'cpu'
    | 'book'
    | 'chart'
    | 'code'
    | 'users'
    | 'globe'
    | 'smartphone';
}

export const PORTFOLIO_TWELVE_SERVICES: PortfolioServiceOffering[] = [
  {
    number: '01',
    title: 'AI Strategy & Consulting',
    description: 'AI readiness audits, use-case discovery, ROI roadmaps and AI governance.',
    iconKey: 'compass',
  },
  {
    number: '02',
    title: 'Agentic AI & AI Agents',
    description:
      'Autonomous and multi-agent systems that plan, use tools and act, with human approvals.',
    iconKey: 'bot',
  },
  {
    number: '03',
    title: 'AI Automation & RPA',
    description:
      'Workflow automation and robotic process automation that remove repetitive manual work.',
    iconKey: 'workflow',
  },
  {
    number: '04',
    title: 'AI Chatbots & Conversational AI',
    description:
      'Website, WhatsApp and voice agents for sales, support and appointment booking.',
    iconKey: 'message',
  },
  {
    number: '05',
    title: 'Custom AI Development',
    description:
      'Bespoke machine-learning, NLP and computer-vision models built on your data.',
    iconKey: 'brain',
  },
  {
    number: '06',
    title: 'SLM / LLM Solutions',
    description:
      'Model selection, fine-tuning and private deployment of small and large language models.',
    iconKey: 'cpu',
  },
  {
    number: '07',
    title: 'RAG & Enterprise Knowledge AI',
    description:
      'Secure assistants that answer from your documents and systems, with citations.',
    iconKey: 'book',
  },
  {
    number: '08',
    title: 'AI-Powered Analytics',
    description: 'Dashboards, forecasting and natural-language insights from your business data.',
    iconKey: 'chart',
  },
  {
    number: '09',
    title: 'AI Integration & Software Engineering',
    description:
      'Production-grade APIs, cloud deployment and integration with your CRM, ERP and systems.',
    iconKey: 'code',
  },
  {
    number: '10',
    title: 'AI Outsourcing & Dedicated Teams',
    description: 'Dedicated AI/ML engineers and delivery teams that work in your time zone.',
    iconKey: 'users',
  },
  {
    number: '11',
    title: 'Website Development',
    description: 'Fast, SEO-ready corporate websites, landing pages and e-commerce stores.',
    iconKey: 'globe',
  },
  {
    number: '12',
    title: 'App Development',
    description: 'iOS, Android and cross-platform mobile apps with AI features built in.',
    iconKey: 'smartphone',
  },
];

export interface PortfolioRoadmapStep {
  step: string;
  phase: string;
  title: string;
  description: string;
}

export const PORTFOLIO_DELIVERY_ROADMAP: PortfolioRoadmapStep[] = [
  {
    step: 'Step 01',
    phase: 'Discover & Strategize',
    title: 'Consultation',
    description:
      'We analyze your business processes and identify high-impact automation opportunities.',
  },
  {
    step: 'Step 02',
    phase: 'Build & Train',
    title: 'Development',
    description: 'Our team builds and trains your custom AI solution around your real workflows.',
  },
  {
    step: 'Step 03',
    phase: 'Launch & Optimize',
    title: 'Deployment',
    description:
      'We deploy your solution into production and ensure dependable, ongoing operation.',
  },
];

export interface PortfolioPlatformItem {
  number: string;
  name: string;
  category: string;
  summary: string;
  features: string[];
  productSlug?: string;
}

export const PORTFOLIO_NINE_PLATFORMS: PortfolioPlatformItem[] = [
  {
    number: '01',
    name: 'CALIBIUPX',
    category: 'Placement Assessment Software',
    summary: 'Online assessments that measure student skills and readiness for placements.',
    features: [
      'Timed aptitude, technical and coding tests',
      'Question bank and test creation',
      'Automatic evaluation and scoring',
      'Rankings and detailed performance reports',
      'Dashboards for colleges and trainers',
    ],
  },
  {
    number: '02',
    name: 'EMELLOS',
    category: 'Email Campaigning & Newsletter Marketing Software',
    summary:
      'A platform for institutes and companies to design newsletters, send email campaigns to their own subscribers and see exactly what works.',
    features: [
      'Visual newsletter editor with ready-made templates',
      'Live preview',
      'Subscriber lists, CSV import and unsubscribe links',
      'Send immediately or schedule campaigns',
      'Analytics: open rate, click rate, bounces and top-clicked links',
    ],
    productSlug: 'emellos',
  },
  {
    number: '03',
    name: 'AWFICIO',
    category: 'Human Resource Management System (HRMS)',
    summary: 'Handles employee records and day-to-day HR work in one system.',
    features: [
      'Employee profiles and documents',
      'Attendance and leave management',
      'Payroll and payslips',
      'Employee onboarding',
      'Employee self-service portal',
    ],
    productSlug: 'hrms',
  },
  {
    number: '04',
    name: 'AWFISHUB',
    category: 'Unified Enterprise Management & Performance Monitoring',
    summary: 'One workspace to run teams and track company-wide performance.',
    features: [
      'Unified dashboard across departments',
      'Task and project tracking',
      'KPIs and individual and team performance monitoring',
      'Reports and alerts',
      'Role-based access',
    ],
    productSlug: 'department-monitoring-system',
  },
  {
    number: '05',
    name: 'RILLET',
    category: 'AI Accountant',
    summary: 'Automates routine accounting so finance teams save time.',
    features: [
      'Invoice and receipt capture',
      'Automatic categorisation of transactions',
      'Bank reconciliation',
      'Ledgers and financial reports',
      'Reminders and an accounting assistant',
    ],
  },
  {
    number: '06',
    name: 'PLACEMENT ASSISTANCE SOFTWARE',
    category: 'Placement Management',
    summary: 'Manages the whole placement process, from student profile to job offer.',
    features: [
      'Student profiles and resumes',
      'Company and drive management',
      'Applications and shortlisting tracker',
      'Interview scheduling and notifications',
      'Placement statistics and reports',
    ],
  },
  {
    number: '07',
    name: 'AI-POWERED RECRUITMENT PLATFORM',
    category: 'AI Recruitment',
    summary: 'Helps recruiters find and shortlist the right candidates faster with AI.',
    features: [
      'Job posting and application pipeline',
      'AI resume screening and candidate ranking',
      'Interview scheduling',
      'Candidate communication',
      'Hiring analytics',
    ],
  },
  {
    number: '08',
    name: 'MINDLYFT CRM',
    category: 'Customer Relationship Management',
    summary:
      'Captures every lead and follows it up until it becomes an admission, using automation and messaging.',
    features: [
      'Lead capture from Meta Ads, website forms, walk-ins and CSV imports',
      'Smart assignment to the least-loaded counsellor or telecaller',
      'Follow-ups with reminders and a missed follow-ups list',
      'Bulk SMS, email and WhatsApp messaging',
      'Click-to-call through a phone or company IVR',
    ],
    productSlug: 'crms',
  },
  {
    number: '09',
    name: 'MINDLYFT ERP',
    category: 'Enterprise Resource Planning for Institutes',
    summary:
      'Runs the institute after admission: students, fees, courses and attendance in one place.',
    features: [
      'Admissions and student management',
      'Fee collection and GST invoices',
      'Courses and batches',
      'One-tap attendance, flagging students below 75%',
      'Super Admin console for client institutes and packages',
    ],
    productSlug: 'erp',
  },
];

export interface PortfolioClientItem {
  name: string;
  sector: string;
}

export const PORTFOLIO_CLIENTS: PortfolioClientItem[] = [
  { name: 'Clevrr AI', sector: 'AI & Automation' },
  { name: 'Devionx Technologies', sector: 'Technology Engineering' },
  { name: 'Colega A', sector: 'Enterprise Solutions' },
  { name: 'Stelloworks', sector: 'Digital Systems' },
  { name: 'EZ', sector: 'Software & Commerce' },
  { name: 'V-Ramp Automation', sector: 'Industrial Automation' },
  { name: 'Rovel Drives', sector: 'Mobility & Drives' },
  { name: 'Prakior', sector: 'Growth & Operations' },
  { name: 'Derma Space Skin & Hair Clinic', sector: 'Healthcare & Clinics' },
];

export const MINDLYFT_OFFICIAL_CONTACT = {
  phone: '+91 99703 44421',
  phoneHref: 'tel:+919970344421',
  email: 'solutions@mindlyftai.com',
  emailHref: 'mailto:solutions@mindlyftai.com',
  website: 'www.mindlyftai.com',
  websiteHref: 'https://www.mindlyftai.com',
  branches: 'Shivajinagar – Lucknow – Delhi',
  headOffice:
    '2nd Floor, ABC Tiara, opposite Akurdi Railway Station Road, Pradhikaran, Nigdi, Pimpri-Chinchwad, Maharashtra 411044',
  tagline: 'Think Future. Think Intelligence. Think MindLyft AI.',
  pdfPath: '/assets/aistudio/MindLyftAI_Business_Automation_IT_Solutions_Print_CMYK_3mmBleed_fb9592ad.pdf',
} as const;

