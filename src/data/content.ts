export const profile = {
  name: "Jayashrii SH",
  first: "Jayashrii",
  role: "AI/ML Engineer",
  roles: ["Deep Learning", "Computer Vision", "Generative AI", "Applied ML"],
  location: "Chennai, India",
  email: "pcmj.jayashriishankar@gmail.com",
  phone: "+91 63827 13089",
  linkedin: "https://linkedin.com/in/jayashrii",
  github: "https://github.com/jayashriiSH",
  tagline: "I build models that leave the notebook.",
  blurb:
    "B.Tech CSE (AI & ML) at SRM Institute of Science and Technology — 9.48 CGPA. I work across healthcare, smart cities, agriculture and fintech, turning research into systems that actually run in the real world.",
  resumeHref: "/Jayashrii_SH_Resume.pdf",
};

export const stats = [
  { value: "9.48", label: "CGPA / 10", note: "B.Tech CSE (AI & ML)" },
  { value: "7", label: "Projects built", note: "Health · cities · farms · fintech" },
  { value: "4", label: "Certifications", note: "IBM · AWS · AICTE" },
  { value: "30+", label: "Tools & frameworks", note: "PyTorch · YOLOv8 · React" },
];

export const manifesto =
  "I design and deploy machine learning systems for real-world conditions — computer vision, biosignal analysis and time-series forecasting, built to stay reliable outside controlled data.";

export const skills: { group: string; items: string[] }[] = [
  {
    group: "Languages",
    items: ["Python", "C", "C++", "Java", "SQL"],
  },
  {
    group: "Machine Learning",
    items: [
      "Supervised & Unsupervised",
      "Feature Engineering",
      "Ensemble Methods",
      "Model Evaluation",
      "Cross-Validation",
    ],
  },
  {
    group: "Deep Learning & CV",
    items: ["CNN", "CNN-LSTM", "YOLOv8", "TensorFlow", "Keras", "PyTorch", "OpenCV"],
  },
  {
    group: "Generative AI & NLP",
    items: ["Prompt Engineering", "LLM Integration", "AWS Bedrock", "Structured Output"],
  },
  {
    group: "Tooling",
    items: ["Scikit-Learn", "NumPy", "Pandas", "Matplotlib", "Git", "Jupyter", "Arduino"],
  },
  {
    group: "Web & Interfaces",
    items: ["HTML5", "CSS3", "JavaScript", "React", "FastAPI", "REST APIs", "Three.js"],
  },
];

export const marqueeSkills = [
  "TensorFlow",
  "PyTorch",
  "YOLOv8",
  "OpenCV",
  "Scikit-Learn",
  "Keras",
  "CNN-LSTM",
  "AWS Bedrock",
  "FastAPI",
  "Pandas",
  "NumPy",
  "Prompt Engineering",
];

export type Project = {
  id: string;
  index: string;
  title: string;
  kicker: string;
  domain: string;
  year: string;
  summary: string;
  bullets: string[];
  stack: string[];
  metric: { value: string; label: string };
  accent: string;
  accentDeep: string;
  status?: string;
};

export const projects: Project[] = [
  {
    id: "yolo-fire",
    index: "01",
    title: "Real-time fire detection that beats the alarm",
    kicker: "YOLO-Based Fire Detection Model",
    domain: "Computer Vision",
    year: "2025",
    summary:
      "A custom YOLOv8 detector trained on a self-curated fire and smoke dataset, built for surveillance deployment where seconds decide outcomes.",
    bullets: [
      "Curated and annotated 3,000+ images spanning diverse environments and lighting conditions.",
      "Achieved 94% mAP on the held-out test set while sustaining 30+ FPS on standard hardware.",
      "Designed for surveillance integration — early-warning alerts that can cut response times by up to 40%.",
    ],
    stack: ["Python", "YOLOv8", "PyTorch", "OpenCV"],
    metric: { value: "94%", label: "mAP at 30+ FPS" },
    accent: "#3AA4FF",
    accentDeep: "#0E62C4",
  },
  {
    id: "cognicare",
    index: "02",
    title: "Catching cognitive decline before the family does",
    kicker: "CogniCare — Cognitive Decline Monitoring",
    domain: "Healthcare · Sensor Fusion",
    year: "2025",
    summary:
      "A hardware-integrated ML system for Alzheimer care that fuses biometric sensor streams with CNN-driven trend analysis to flag memory decline early.",
    bullets: [
      "Integrated 5 sensor modalities — heart rate, GSR, temperature, SpO2 and GPS — into a single real-time pipeline.",
      "CNN-driven trend analysis surfaces anomalies and alerts caregivers proactively rather than reactively.",
      "Demonstrated 88% sensitivity in flagging accelerated decline episodes across simulated patient datasets.",
    ],
    stack: ["TensorFlow", "Scikit-Learn", "Arduino", "Sensor Fusion"],
    metric: { value: "88%", label: "sensitivity" },
    accent: "#35B9D6",
    accentDeep: "#0D6E93",
  },
  {
    id: "aquaflow",
    index: "03",
    title: "Forecasting the water a city has not run out of yet",
    kicker: "AquaFlow — Urban Water Intelligence",
    domain: "Smart Cities",
    year: "2025",
    summary:
      "An ML pipeline that models Chennai water supply, demand, leakage and system stress from 15+ years of open government data.",
    bullets: [
      "Gradient boosting demand forecasts trained on 15+ years of historical municipal data.",
      "Stress-scenario simulation that shows urban planners exactly where the network breaks first.",
      "Projected resource wastage reduced by ~18% under modelled intervention scenarios.",
    ],
    stack: ["Python", "Scikit-Learn", "Pandas", "Matplotlib"],
    metric: { value: "~18%", label: "wastage reduced" },
    accent: "#4E8CFF",
    accentDeep: "#1E46C8",
  },
  {
    id: "cuffless-bp",
    index: "04",
    title: "Blood pressure, without the cuff",
    kicker: "Cuffless BP Estimation from Biosignals",
    domain: "Deep Learning · Biosignals",
    year: "2025",
    summary:
      "A CNN-LSTM hybrid that estimates systolic and diastolic pressure non-invasively from raw ECG and PPG waveforms.",
    bullets: [
      "Hybrid architecture pairs convolutional feature extraction with LSTM temporal modelling over raw signal streams.",
      "Benchmarked against 3 baselines — linear regression, vanilla CNN and plain LSTM.",
      "Superior temporal pattern learning across every evaluated baseline.",
    ],
    stack: ["TensorFlow", "CNN-LSTM", "ECG", "PPG"],
    metric: { value: "3", label: "baselines beaten" },
    accent: "#7B74FF",
    accentDeep: "#3B2FCB",
  },
  {
    id: "traffic",
    index: "05",
    title: "Reading a crash from a CCTV frame",
    kicker: "Traffic Management & Accident Detection",
    domain: "Computer Vision",
    year: "2025",
    summary:
      "A vision pipeline that detects collisions, monitors density and tracks multi-vehicle trajectories in live CCTV feeds.",
    bullets: [
      "Multi-object tracking across live feeds with 91% precision on accident-event classification.",
      "Real-time density monitoring and trajectory tracking for multiple vehicles simultaneously.",
      "Built to plug into city traffic APIs for dynamic re-routing and emergency dispatch.",
    ],
    stack: ["OpenCV", "YOLO", "Deep Learning", "Python"],
    metric: { value: "91%", label: "precision" },
    accent: "#2FA8E8",
    accentDeep: "#0B5FA8",
  },
  {
    id: "founderscope",
    index: "06",
    title: "An investor first read, generated",
    kicker: "FounderScope — Startup Validation Platform",
    domain: "Generative AI · NLP",
    year: "2026",
    status: "In development",
    summary:
      "An AI platform that analyses pitches, market data and competitor landscapes to produce structured, investor-ready validation reports.",
    bullets: [
      "LLM APIs drive natural-language pitch analysis with strictly structured JSON output.",
      "Scores every submission across 6 evaluation dimensions for comparability.",
      "MVP under active development with a 3-member team, aimed at early-stage founders and accelerators.",
    ],
    stack: ["LLM APIs", "NLP", "FastAPI", "React"],
    metric: { value: "6", label: "scoring dimensions" },
    accent: "#5E6BFF",
    accentDeep: "#2A2FB8",
  },
  {
    id: "biosphere",
    index: "07",
    title: "Human anatomy you can take apart",
    kicker: "BioSphere — Interactive 3D Learning",
    domain: "EdTech · WebGL",
    year: "2025",
    summary:
      "A fully interactive 3D web app that lets students explore human anatomy through clickable, dynamic organ models.",
    bullets: [
      "Gamified, visual-first exploration modules built on Three.js and WebGL.",
      "Cut cognitive load in biology learning by 35% in user-survey evaluation.",
      "Scalable EdTech tool with zero backend dependency.",
    ],
    stack: ["Three.js", "WebGL", "JavaScript", "CSS3"],
    metric: { value: "35%", label: "less cognitive load" },
    accent: "#37BFA0",
    accentDeep: "#0E7A63",
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  meta: string;
  points: string[];
};

export const experience: Role[] = [
  {
    company: "Retech Solutions",
    title: "Applied Deep Learning Engineer Intern",
    period: "Jun 2026",
    meta: "1 month · On-site",
    points: [
      "Worked on applied deep learning tasks, contributing to model development and implementation as part of the engineering team.",
    ],
  },
  {
    company: "AICTE & EduSkills",
    title: "Data Science Virtual Intern",
    period: "Jul – Sep 2025",
    meta: "Altair supported · Virtual",
    points: [
      "Executed end-to-end ML workflows across real-world datasets — EDA, feature engineering, model development and performance validation.",
      "Collaborated on a team project applying ML to structured data problems, achieving high evaluation scores across multiple metrics.",
    ],
  },
  {
    company: "AWS Academy",
    title: "AI/ML Virtual Intern",
    period: "2024",
    meta: "10 weeks · Virtual",
    points: [
      "Completed Cloud Computing Foundations and Machine Learning Foundations with hands-on labs.",
      "Built and benchmarked supervised and unsupervised models on AWS infrastructure, cutting training time by 30% through hyperparameter tuning.",
      "Designed a classification pipeline from scratch — preprocessing, feature selection, training and evaluation.",
    ],
  },
  {
    company: "Finlatics",
    title: "Machine Learning Intern",
    period: "2024",
    meta: "Project-based program",
    points: [
      "Executed a project-based ML program on real-world financial datasets with end-to-end model development.",
      "Applied preprocessing pipelines, supervised and unsupervised techniques and cross-validation to improve accuracy by ~15%.",
      "Delivered a final project solving a practical industry problem, from EDA through deployment.",
    ],
  },
];

export const achievements = [
  {
    place: "3rd",
    title: "Code Merge Hackathon 2025",
    detail: "Top 3 of 80+ teams — ML solution built under a 24-hour constraint.",
  },
  {
    place: "3rd",
    title: "Sathak-A-Thon",
    detail: "Top 3 of 55+ teams — ML + IoT + agentic AI solution in 25 hours.",
  },
  {
    place: "2nd",
    title: "AutoCAD Design Contest — Creative Ingenuity 24",
    detail: "Second prize against 70+ participants.",
  },
];

export const certifications = [
  {
    name: "Deep Learning with PyTorch, Keras & TensorFlow",
    issuer: "IBM · Coursera",
    year: "2026",
    note: "Professional Certificate — 5 courses",
  },
  {
    name: "AWS Machine Learning Specialty",
    issuer: "Amazon Web Services",
    year: "—",
    note: "Specialty certification",
  },
  {
    name: "Generative AI & NLP",
    issuer: "AWS + AICTE EduSkills",
    year: "Cohort 7",
    note: "Generative AI foundations",
  },
  {
    name: "Cloud Computing & ML Foundations",
    issuer: "AWS Academy",
    year: "2024",
    note: "Foundational track",
  },
];

export const leadership = [
  {
    org: "CINTEL Student Association",
    role: "Technical Lead",
    detail:
      "Leading technical direction — inter-college events, coding challenges and AI-themed hackathons.",
  },
  {
    org: "ACM Student Chapter",
    role: "R&D — AI/ML Domain",
    detail: "Peer research sessions and workshops on model development and evaluation.",
  },
  {
    org: "RUDRA",
    role: "Trainee",
    detail: "Robotics and automation projects integrating hardware with AI-driven control systems.",
  },
  {
    org: "Data Science Club",
    role: "Technical Member",
    detail: "Data science bootcamps and cross-department knowledge sharing.",
  },
];

export const education = {
  degree: "B.Tech, Computer Science & Engineering (AI & ML)",
  school: "SRM Institute of Science and Technology",
  place: "Chennai, India",
  period: "2024 – 2028",
  cgpa: "9.48 / 10.0",
};

export const nav = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" },
];
