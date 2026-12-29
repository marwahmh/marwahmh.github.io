/**
 * PERSONAL INFO — edit these values to update your contact details everywhere.
 */
export const profile = {
  name: 'Marwah Sulaiman',
  headline: 'I enjoy using data and AI to solve problems and create impact.',
  intro:
    'My journey has been shaped by software, data, and emerging technologies. After studying computer science and spending two years in the industry, I developed a growing interest in the possibilities of data and AI, which led me to pursue the Erasmus Mundus Joint Master programme. Studying across France, Belgium, and Spain, I built a strong foundation in machine learning, deep learning, data engineering, and analytics. My thesis further explored Applied AI, knowledge graphs, and reliable data extraction. I’m now looking forward to applying what I’ve learned, exploring new ideas, and building practical solutions with data and AI.',
  email: 'mailto:marwaslmn99@gmail.com',
  github: 'https://github.com/marwahmh',
  linkedin: 'https://www.linkedin.com/in/marwah-sulaiman',
  cvUrl: '/cv.pdf',
  // Path to your photo. Drop the image into the `public` folder, e.g.
  // public/images/portrait.jpg -> 'images/portrait.jpg'. Leave '' to show a monogram placeholder.
  portrait: 'images/IMG_7587.jpeg',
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
      'Student Ambassador and Undergraduate Teaching Assistant (Discrete Maths), The American University in Cairo.',
    ],
  },
];

export type Experience = {
  role: string;
  org: string;
  brand: 'LISN' | 'Nokia' | 'Vodafone' | 'Orange';
  logo?: string;
  period: string;
  details: string[];
};

export const experience: Experience[] = [
  {
    role: 'Applied AI Research Intern (Master’s Thesis)',
    org: 'LISN | Paris, France',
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
  { category: 'Languages', items: ['Python', 'SQL', 'C++', 'C', 'Cypher', 'SPARQL'] },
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

export const additional = {
  languages: ['English (Fluent, C2)', 'French (B1)', 'Arabic (Native)'],
};
