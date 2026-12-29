/**
 * ADDITIONAL PROJECTS — these appear alongside featured work and have detail pages.
 */
export interface ArchiveEntry {
  slug: string;
  title: string;
  summary: string;
  priority?: number;
  sections?: { heading: string; content: string }[];
  problem: string;
  result: string;
  stack: string[];
  image?: string;
  imageAlt?: string;
  imageFit?: 'contain' | 'cover';
  detailImage?: { src: string; alt: string; caption: string };
  mark?: { src: string; alt: string };
  imageCredits?: {
    label: string;
    href: string;
    license?: string;
    licenseHref?: string;
  }[];
  links?: { github?: string; paper?: string; demo?: string };
}

export const archive: ArchiveEntry[] = [
  {
    slug: 'visualizations-diary',
    title: 'Visualizations Diary',
    priority: 1,
    summary:
      'A semester-long visual analytics portfolio exploring how interactive and static visualizations communicate data, uncertainty, patterns, and relationships.',
    sections: [
      {
        heading: 'Visual Approach',
        content:
          'The diary documents a progressive series of visualization exercises and critiques, asking how each visual encoding choice supports or distorts a specific analytical question.',
      },
      {
        heading: 'Selected Work',
        content:
          'The portfolio spans static and interactive chart design, uncertainty communication, exploratory analysis, visual storytelling, and critical reflection on the effectiveness of each result.',
      },
      {
        heading: 'Outcome',
        content:
          'Produced a curated visualizations diary that demonstrates an end-to-end process from analytical question to intentional visual form.',
      },
    ],
    problem: '',
    result: '',
    stack: ['Tableau', 'Python', 'Data Visualization', 'Visual Analytics'],
    image: 'images/projects/visualizations-diary-slide.png',
    imageAlt: 'Visualizations Diary slide comparing route duration and the design of a transit map',
    imageFit: 'contain',
    links: { paper: '/docs/Visualizations_Diary.pdf' },
  },
  {
    slug: 'massive-graph-embeddings',
    title: 'Graph Embeddings and GNNs',
    priority: 79,
    summary:
      'Compared shallow embeddings and graph neural networks for node classification and link prediction on Twitch and Cora graph datasets.',
    problem:
      'Graph-structured data requires models that combine node features with network structure, while also remaining capable of transfer across disconnected communities.',
    result:
      'Implemented Node2Vec, Laplacian Eigenmaps, GCN, GraphSAGE, GAT, R-GCN, and TransE; found GCN at 88.6% accuracy for Cora node classification and GAT at 0.924 AUC for link prediction.',
    stack: ['Python', 'PyTorch Geometric', 'NetworkX', 'Node2Vec', 'GNNs'],
    image: 'images/projects/graph-embeddings-cover.png',
    imageAlt: 'Graph network illustration for graph embeddings and GNN experiments',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/hadiqaalamdar/MassiveGraph_Project1',
      paper: '/docs/AlamdarBukhari_Sulaiman.ipynb',
    },
  },
  {
    slug: 'data-mining-when-machines-talk',
    title: 'Railway Incident Analysis and Prediction – Winning Team, Belgian Railways Challenge',
    priority: 87,
    summary:
      'A winning SNCB railway challenge project predicting incident severity and prioritizing maintenance needs with sequence mining and machine-learning models.',
    problem:
      'SNCB operational data combines railway incidents, maintenance, text, temporal patterns, and network context. The project tested which modeling approach could identify and prioritize incident patterns most effectively.',
    result:
      'Compared text mining, frequent-subset scoring, and sequence models; the SNCB comparison achieved an 85% F1-score and was recognized as the winning team solution.',
    stack: ['Python', 'Sequence Mining', 'Machine Learning', 'NLP'],
    mark: { src: 'images/logos/sncb.png', alt: 'SNCB Belgian Railways logo' },
    image: 'images/projects/railway-modeling-overview.png',
    imageAlt: 'Text mining, frequent-subset scoring, and sequence-mining/LSTM approaches used in the SNCB railway challenge',
    imageFit: 'contain',
    links: { paper: '/docs/When_Machines_Talk_Data_Mining_Presentation.pdf' },
  },
  {
    slug: 'nftm-maze-bdrp',
    title: 'Memory-Guided Neural Navigation in 2D Grids',
    priority: 86,
    summary:
      'A two-stage research project comparing learned maze imagination and neural potential fields with metadynamic memory for efficient grid navigation.',
    problem:
      'Develop a research-oriented system and communicate its model, implementation, experiments, and findings.',
    result:
      'Produced both a manuscript presentation and a final BDRP presentation.',
    stack: ['Research', 'Graph Data', 'Python', 'Visualization'],
    image: 'images/projects/neural-navigation-cover.png',
    imageAlt: 'Grid maze and neural navigation path illustration',
    imageFit: 'contain',
    links: {
      paper: '/docs/BDRP_Manuscript_Presentation.pdf',
      demo: '/docs/BDRP_Presentation.pdf',
    },
  },
  {
    slug: 'scholamigo',
    title: 'ScholAmigo: ELT Pipeline & Scholarship Platform',
    priority: 88,
    summary:
      'An ELT platform that ingests scholarship and profile data, processes it across Landing, Trusted, and Exploitation zones, and serves search and matching applications.',
    sections: [
      {
        heading: 'Part 1 · Data Backbone',
        content:
          'Designed the scholarship data domain and pipeline overview, collecting Erasmus and UK scholarship data, scholarship aggregators, and LinkedIn profiles from structured and semi-structured sources.',
      },
      {
        heading: 'Part 2 · End-to-End Platform',
        content:
          'Implemented landing, trusted, exploitation, and consumption zones; processed scholarship and CV data; and built relational and search-oriented outputs for matching and recommendation.',
      },
      {
        heading: 'Product Presentation',
        content:
          'Presented ScholAmigo as a student-facing platform for matching scholarships, filtering opportunities, tracking deadlines, finding mentors, and reviewing profiles.',
      },
    ],
    problem: '',
    result: '',
    stack: ['Airflow', 'AWS S3', 'Python', 'FAISS', 'Docker'],
    image: 'images/projects/scholamigo-elt-pipeline.png',
    imageAlt: 'ScholAmigo ELT pipeline across Landing, Trusted, and Exploitation zones',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/marwahmh/ScholAmigo_BDM',
      paper: '/docs/BDM_P2_Report.pdf',
      demo: '/docs/Joint_Presentation.pdf',
    },
  },
  {
    slug: 'academic-publications-knowledge-graph',
    title: 'Academic Publications Knowledge Graph',
    priority: 78,
    summary:
      'An RDF knowledge graph modeling academic papers, authors, reviewers, venues, keywords, citations, and review assignments with an ontology and publication data.',
    problem:
      'Publication information is naturally connected, but a set of disconnected records makes it harder to explore authorship, citations, venues, and review relationships together.',
    result:
      'Modeled publication entities and their relationships as an RDF knowledge graph using an ontology and publication data.',
    stack: ['Python', 'RDFLib', 'RDF', 'Knowledge Graphs'],
    image: 'images/projects/publications-knowledge-graph.png',
    imageAlt: 'Ontology-based graph of academic publications and their relationships',
    imageFit: 'contain',
    links: { github: 'https://github.com/marwahmh/SDM_Lab2' },
  },
  {
    slug: 'nutri-score-classification',
    title: 'Nutri-Score Classification with MCDA',
    priority: 77,
    summary:
      'A comparison of ELECTRE TRI multi-criteria decision analysis and machine-learning models for food classification against Nutri-Score labels.',
    problem:
      'Food products are assessed across multiple attributes, making it useful to compare rule-based multi-criteria decisions with supervised classification.',
    result:
      'Compared ELECTRE TRI and machine-learning classifications against Nutri-Score labels, with a confusion-matrix view of model outcomes.',
    stack: ['ELECTRE TRI', 'MCDA', 'Nutri-Score', 'Eco-Score'],
    image: 'images/projects/nutriscore-confusion-matrix.jpeg',
    imageAlt: 'Confusion matrix for Nutri-Score classification',
    imageFit: 'contain',
    links: { github: 'https://github.com/marwahmh/NutriScore_DecisionModels' },
  },
  {
    slug: 'root-node-prediction',
    title: 'Root-Node Prediction in Multilingual Dependency Trees',
    summary:
      'A machine-learning challenge project framing root-node identification in syntactic dependency trees as binary classification using structural centrality and other features.',
    problem:
      'Finding the syntactic root of a dependency tree is a graph-structured prediction task that can be framed as identifying the most likely root node.',
    result:
      'Built a feature-based classifier using structural centrality and other dependency-tree features for root-node prediction.',
    stack: ['Python', 'scikit-learn', 'Machine Learning', 'Graph Features'],
    image: 'images/projects/root-node-cover.png',
    imageAlt: 'Dependency-tree nodes illustrating root-node prediction',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/marwahmh/UPC-ML-Challenge',
      paper: '/docs/ML_Project_Report.pdf',
    },
  },
  {
    slug: 'citus-database-benchmarks',
    title: 'Citus Database Benchmarks: TPC-DS & TPC-DI',
    summary:
      'Team benchmarking projects evaluating Citus, a distributed PostgreSQL extension, with TPC-DS analytical queries and the TPC-DI data-integration workload.',
    sections: [
      {
        heading: 'TPC-DS · Analytical Warehouse',
        content:
          'Configured Citus and distributed PostgreSQL for the TPC-DS decision-support workload, including the schema, generated data, queries, distribution strategy, and performance analysis.',
      },
      {
        heading: 'TPC-DI · Integration & ETL',
        content:
          'Implemented the TPC-DI historical and incremental loads with Citus and Airflow, covering dimensional updates, distributed transactions, validation, and repeatable workflow execution.',
      },
    ],
    problem: '',
    result: '',
    stack: ['Citus', 'PostgreSQL', 'TPC-DS', 'TPC-DI', 'SQL', 'Airflow'],
    image: 'images/projects/citus-benchmarks-cover.png',
    imageAlt: 'Distributed database benchmark pipeline illustration',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/marwahmh/tpcds-official-kit-citus',
      paper: '/docs/TPC-DS-Report.pdf',
      demo: '/docs/TPC_DI_Report.pdf',
    },
  },
  {
    slug: 'postgresql-dna-extension',
    title: 'PostgreSQL Extension for DNA Analysis',
    priority: 89,
    summary:
      'A PostgreSQL extension project for efficient storage and analysis of DNA, k-mer, and q-kmer sequences.',
    problem:
      'DNA sequence analysis often involves repeated operations over k-mers and q-k-mers, which benefit from database-native storage and processing.',
    result:
      'Developed a C-based PostgreSQL extension for storing and analyzing DNA sequences and their k-mer representations.',
    stack: ['PostgreSQL', 'C', 'Database Extensions', 'Bioinformatics'],
    image: 'images/projects/dna-extension-cover.png',
    imageAlt: 'PostgreSQL database engineering cover for DNA sequence analysis',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/marwahmh/PostDNA',
      paper: '/docs/DBSA_project_presentation.pdf',
    },
  },
  {
    slug: 'ycsb-document-database-benchmarks',
    title: 'CouchDB & Couchbase YCSB Performance Benchmarks',
    summary:
      'YCSB workload benchmarking for CouchDB and Couchbase, including a CouchDB binding adapted to support the latest version.',
    problem:
      'Comparing document databases requires consistent benchmark workloads and bindings that work with the target database versions.',
    result:
      'Compared CouchDB and Couchbase under YCSB workloads, documented workload outcomes and operations, and adapted a CouchDB binding to support a newer database version.',
    stack: ['YCSB', 'CouchDB', 'Couchbase', 'Java', 'Benchmarking'],
    image: 'images/projects/ycsb-benchmarks-cover.png',
    imageAlt: 'Document database benchmarking cover',
    imageFit: 'contain',
    links: {
      github: 'https://github.com/marwahmh/YCSB_DocumentDBs',
      paper: '/docs/Advanced_Databases_Project_Report.pdf',
      demo: '/docs/Advanced_Databases_presentation.pdf',
    },
  },
];
