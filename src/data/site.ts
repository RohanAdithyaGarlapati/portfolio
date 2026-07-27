// -----------------------------------------------------------------------------
// SITE CONTENT
// -----------------------------------------------------------------------------
// Profile, contact, experience, education, and skills. Edit here to update the
// text shown across the site.
// -----------------------------------------------------------------------------

export const profile = {
  name: "Rohan Adithya Garlapati",
  shortName: "Adithya",
  title: "Data Scientist",
  positioning:
    "I build machine learning solutions and predictive analytics that turn data into better business decisions.",
  availability: "Open to remote and relocation",
  email: "rohanadithyagarlapati@gmail.com",
  resumeHref: "/resume.pdf",
  about: [
    "I am a data scientist with more than three years of experience building machine learning solutions, predictive analytics models, and data-driven applications that improve business decision-making across customer analytics and forecasting initiatives.",
    "At Tiger Analytics and Quantiphi I worked across the full path from raw data to a running model: churn prediction, demand forecasting, recommendation systems, and the scalable pipelines behind them, built with Python, SQL, Spark, and MLflow and served through FastAPI. I care about honest evaluation, reliable data, and models that hold up in production rather than only in a notebook.",
    "I hold an M.S. in Data Intelligence from the University of South Florida, where I combined industry experience with advanced research to build practical, reliable AI and machine learning solutions.",
  ],
  socials: [
    { label: "GitHub", href: "https://github.com/RohanAdithyaGarlapati" },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rohan-garlapati/",
    },
    { label: "Email", href: "mailto:rohanadithyagarlapati@gmail.com" },
  ],
};

export type Experience = {
  role: string;
  org: string;
  period: string;
  points: string[];
};

export const experience: Experience[] = [
  {
    role: "Data Scientist / Analyst, Project Manager & Software Developer",
    org: "KCC Capital",
    period: "Dec 2025 – May 2026",
    points: [
      "Built Power BI dashboards that leadership used to guide investment decisions.",
      "Developed the Donna AI product website in React.",
      "Worked across data analysis, project management, and software development on the same initiatives.",
    ],
  },
  {
    role: "Microsoft Student Ambassador",
    org: "University of South Florida",
    period: "Jan 2026 – May 2026",
    points: [
      "Built AI agents with Microsoft Copilot Studio.",
      "Ran cloud and AI workshops for the student community.",
    ],
  },
  {
    role: "Data Scientist",
    org: "Tiger Analytics",
    period: "Jun 2022 – Jul 2024",
    points: [
      "Improved retention targeting accuracy by 18% with a customer churn model built on Python, SQL, and XGBoost.",
      "Lifted demand forecast accuracy by 16% with TensorFlow models, helping inventory teams minimize stock imbalances.",
      "Architected scalable ML pipelines on PostgreSQL, Apache Spark, and MLflow, cutting retraining effort and making experiments reproducible.",
      "Served real-time predictions through FastAPI and tracked drift and feature stability to keep production models dependable.",
      "Shipped executive-ready Power BI dashboards pairing predictive insights with operational metrics.",
    ],
  },
  {
    role: "Associate Data Scientist",
    org: "Quantiphi",
    period: "Apr 2021 – May 2022",
    points: [
      "Uncovered purchasing trends from customer transaction data with Python and SQL, sharpening segmentation and targeted marketing.",
      "Engineered predictive features and Scikit-learn models that improved prediction reliability across customer analytics.",
      "Selected dependable models through cross-validation, precision, recall, and ROC analysis.",
      "Built interactive Tableau dashboards covering customer behavior, operations, and forecasting trends.",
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
    period: "Aug 2024 – May 2026",
    detail: "GPA 3.82",
  },
  {
    degree: "BTech, Computer Science & Engineering",
    org: "Malla Reddy College of Engineering and Technology",
    period: "Aug 2020 – May 2024",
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
    items: ["Python", "SQL", "TypeScript", "JavaScript", "Go"],
  },
  {
    label: "Machine Learning & AI",
    items: [
      "Scikit-learn",
      "TensorFlow",
      "PyTorch",
      "XGBoost",
      "LightGBM",
      "Time Series Forecasting",
      "NLP",
      "Statistical Modeling",
    ],
  },
  {
    label: "Data Engineering",
    items: [
      "Apache Spark",
      "Databricks",
      "ETL Pipelines",
      "Data Modeling",
      "Pandas / NumPy / SciPy",
    ],
  },
  {
    label: "Databases",
    items: ["PostgreSQL", "Snowflake", "MySQL"],
  },
  {
    label: "Cloud & Deployment",
    items: ["AWS", "Azure", "FastAPI", "Docker", "MLflow", "REST APIs"],
  },
  {
    label: "Visualization",
    items: ["Power BI", "Tableau", "Matplotlib", "Plotly"],
  },
  {
    label: "Methodologies",
    items: [
      "Model Deployment & MLOps",
      "Cross-Validation & Hyperparameter Tuning",
      "A/B Testing & Experimentation",
      "Exploratory Data Analysis",
      "Agile / Scrum",
    ],
  },
];
