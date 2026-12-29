/**
 * PERSONAL INFO: edit these values to update your contact details everywhere.
 */
export const profile = {
  name: 'Marwah Sulaiman',
  role: 'Building with data and AI',
  intro:
    'I recently completed the Erasmus Mundus Master’s in Big Data Management and Analytics after two years in software at Nokia. My thesis focused on building an LLM pipeline to extract knowledge graphs from news articles. I’m interested in exploring and developing practical solutions across data science, Applied AI, analytics, and data engineering.',
  email: 'mailto:marwaslmn99@gmail.com',
  github: 'https://github.com/marwahmh',
  linkedin: 'https://www.linkedin.com/in/marwah-sulaiman',
  cvUrl: '/cv.pdf',
  // Path to your photo. Drop the image into the `public` folder, e.g.
  // public/images/portrait.jpg -> 'images/portrait.jpg'. Leave '' to show a monogram placeholder.
  portrait: 'images/portrait.jpg',
};

export type Education = {
  degree: string;
  institutions: string[];
  institutionMarks: { name: string; image?: string; initials?: string }[];
  scholarships: { name: string; year: string; mark: 'EU' | 'AGF' }[];
  period: string;
  details: string[];
};

export const education: Education[] = [
  {
    degree: 'Erasmus Mundus Joint Master’s Degree (MSc) in Big Data Management and Analytics',
    institutions: [
      'CentraleSupélec – Université Paris-Saclay, France (Year 2)',
      'Université Libre de Bruxelles, Belgium and Universitat Politècnica de Catalunya, Spain (Year 1)',
    ],
    institutionMarks: [
      { name: 'CentraleSupélec', image: 'images/logos/centralesupelec.png' },
      { name: 'Université Paris-Saclay', image: 'images/logos/paris-saclay.png' },
      { name: 'Université Libre de Bruxelles', image: 'images/logos/ulb.png' },
      { name: 'Universitat Politècnica de Catalunya', image: 'images/logos/upc.png' },
    ],
    scholarships: [{ name: 'Erasmus Mundus Joint Master’s Degree Scholarship', year: '2024', mark: 'EU' }],
    period: 'Sep 2024 – Sep 2026',
    details: [
      'Grade: 17.3/20, Highest Distinction',
      'Relevant Coursework: Machine Learning, Deep Learning, Data Mining, Generative AI, Semantic Data Management, Visual Analytics, Data Warehouses, Database Systems Architecture, Data Engineering, Relational & NoSQL Databases.',
    ],
  },
  {
    degree: 'Bachelor of Science in Computer Engineering',
    institutions: ['The American University in Cairo, Egypt'],
    institutionMarks: [{ name: 'The American University in Cairo', image: 'images/logos/auc.png' }],
    scholarships: [{ name: 'Abdulla Al Ghurair Foundation Scholarship', year: '2017', mark: 'AGF' }],
    period: 'Sep 2017 – Jun 2022',
    details: [
      'GPA: 3.79/4, Magna Cum Laude | Minor in Mathematics',
      'Relevant Coursework: Data Structures & Algorithms, Database Systems, OOP, Software Engineering, Operating Systems.',
      'Activities: Student Ambassador and Undergraduate Teaching Assistant in Discrete Maths',
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  brand: 'LISN' | 'Nokia' | 'Vodafone' | 'Orange';
  logo?: string;
  /** Optional website for the organisation; its name becomes a link. */
  url?: string;
  period: string;
  details: string[];
};

export const experience: Experience[] = [
  {
    role: 'Data Science & Applied AI Research Intern (Master’s Thesis)',
    org: 'LISN | Paris, France',
    url: 'https://www.lisn.upsaclay.fr/?lang=en',
    brand: 'LISN',
    logo: 'images/logos/lisn.png',
    period: 'Apr 2026 – Sep 2026',
    details: [
      'Designed and implemented an end-to-end LLM pipeline to extract ontology-aligned knowledge graphs from news articles, and developed a human-validated LLM-as-a-judge benchmark to evaluate four LLMs on post-cutoff facts.',
      'First-authored a research paper based on this work, currently under review at ICDE 2027.',
    ],
  },
  {
    role: 'Software QA Automation Engineer',
    org: 'Nokia | Cairo, Egypt',
    brand: 'Nokia',
    period: 'Aug 2022 – Jul 2024',
    details: [
      'Conducted automated testing for NCC, a real-time data processing system, validating functionality and business logic in an Agile CI/CD environment, while collaborating with product owners on requirements and leading customer demos.',
    ],
  },
  {
    role: 'Data Science Intern',
    org: 'Vodafone | Cairo, Egypt',
    brand: 'Vodafone',
    period: 'Aug 2021 – Sep 2021',
    details: [
      'Built a personalised ad recommendation solution using customer subscription, demographic, and behavioural data.',
    ],
  },
  {
    role: 'Database Development Intern',
    org: 'Orange | Cairo, Egypt',
    brand: 'Orange',
    period: 'Jul 2020 – Aug 2020',
    details: [
      'Developed a MySQL database for field site data and a mobile app providing an interface to update and display it.',
    ],
  },
];

export const technicalSkills = [
  { category: 'Programming languages', items: ['Python', 'SQL', 'C++', 'C', 'Cypher', 'SPARQL'] },
  { category: 'Databases', items: ['PostgreSQL', 'MySQL', 'Neo4j', 'Citus', 'Couchbase'] },
  {
    category: 'AI & Data',
    items: ['Machine Learning', 'Deep Learning', 'NLP', 'LLMs', 'Data Analysis', 'Generative AI', 'ETL', 'Model Training and Evaluation'],
  },
  {
    category: 'Tools',
    items: ['PyTorch', 'scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'NetworkX', 'Jupyter', 'Tableau', 'Git', 'Linux', 'Apache Spark', 'Apache Airflow'],
  },
];

/** The most important tools, shown in the moving strip above the skills list. */
export const keyTools = [
  'Python',
  'SQL',
  'PyTorch',
  'scikit-learn',
  'Pandas',
  'LLMs',
  'Apache Spark',
  'Apache Airflow',
  'PostgreSQL',
  'Neo4j',
  'Tableau',
  'Git',
];

export const additional = {
  languages: ['English (Fluent, C2)', 'French (Intermediate, B1)', 'Arabic (Native)'],
};
