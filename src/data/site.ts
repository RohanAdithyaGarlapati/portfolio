// -----------------------------------------------------------------------------
// SITE CONTENT
// -----------------------------------------------------------------------------
// Profile, contact, experience, education, and skills. Edit here to update the
// text shown across the site.
// -----------------------------------------------------------------------------

export const profile = {
  name: "Rohan Adithya Garlapati",
  shortName: "Adithya",
  title: "AI / Machine Learning Engineer",
  positioning:
    "I build machine learning systems that are measured, explainable, and ready to ship.",
  location: "Tampa, FL",
  availability: "Open to remote and relocation",
  email: "rohanadithyagarlapati@gmail.com",
  resumeHref: "/resume.pdf",
  about: [
    "I am an AI and machine learning engineer based in Tampa, Florida, and open to remote work or relocation. My work spans the full path from data to a running service: framing a problem, building and evaluating models, and packaging the result behind an API that a team can actually use.",
    "I care about systems that can be trusted. That means explainable models, honest evaluation with real statistics, and cost and latency budgets that hold up outside a notebook. Recent work has centered on large language model pipelines, applied machine learning in healthcare, and the tooling that keeps models reliable over time.",
    "I recently completed a Master of Science in Data Intelligence at the University of South Florida, and I am continuing to build new AI projects.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/RohanAdithyaGarlapati" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rohan-adithya-garlapati-05b742264",
    },
    { label: "Email", href: "mailto:rohanadithyagarlapati@gmail.com" },
  ],
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  location?: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Scientist / Analyst, Project Manager, and Software Developer",
    org: "KCC Capital",
    period: "Dec 2025 – May 2026",
    points: [
      "Built Power BI dashboards that leadership used to guide investment decisions.",
      "Built the Donna AI product website in React.",
      "Worked across data, project management, and software development on the same initiatives.",
    ],
  },
  {
    role: "Microsoft Student Ambassador",
    org: "University of South Florida",
    period: "Jan 2026 – May 2026",
    points: [
      "Built AI agents with Copilot Studio.",
      "Ran cloud and AI workshops for the student community.",
    ],
  },
  {
    role: "Research Assistant",
    org: "University of South Florida",
    period: "May 2025 – Aug 2025",
    points: [
      "Built a breast cancer detection machine learning pipeline.",
      "Built an augmented and virtual reality hand-suture surgical training simulation in Unity.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "Intel Unnati",
    period: "2023",
    points: [
      "Built a mobile price prediction model reaching an R-squared of 0.89.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "Bharat Intern",
    period: "2023",
    points: [
      "Worked on applied machine learning projects during the internship program.",
    ],
  },
];

export type Education = {
  degree: string;
  org: string;
  period: string;
  detail: string;
};

export const education: Education[] = [
  {
    degree: "MS, Data Intelligence",
    org: "University of South Florida",
    period: "Graduated May 2026",
    detail: "GPA 3.82",
  },
  {
    degree: "BTech, Computer Science",
    org: "Malla Reddy College of Engineering and Technology",
    period: "2024",
    detail: "GPA 3.6",
  },
];

export type SkillGroup = {
  label: string;
  items: string[];
};

export const skills: SkillGroup[] = [
  {
    label: "Languages",
    items: ["Python", "SQL", "R", "Java", "C++", "JavaScript / TypeScript", "Go"],
  },
  {
    label: "Machine Learning",
    items: ["PyTorch", "TensorFlow", "scikit-learn", "XGBoost", "SHAP", "NLTK", "spaCy"],
  },
  {
    label: "LLM / AI",
    items: ["RAG", "Agents", "Prompt Engineering", "LLM Evaluation"],
  },
  {
    label: "Data",
    items: ["Pandas", "NumPy", "DuckDB"],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    label: "Visualization",
    items: ["Power BI", "Tableau"],
  },
  {
    label: "Cloud / MLOps",
    items: [
      "AWS (S3, boto3)",
      "Azure",
      "Docker",
      "GitHub Actions",
      "FastAPI",
      "Streamlit",
    ],
  },
];
