/**
 * PROJECTS: edit this array to add, remove, or update projects.
 *
 * Read by recruiters first, technical reviewers second, so each project has two layers:
 *  - summary, meta and highlights: the 10-second version, shown above the image.
 *  - sections: the detail. Choose headings that suit the project; no fixed template.
 *
 * Fields:
 *  - slug:        Unique URL id (#/projects/<slug>). Lowercase, no spaces.
 *  - focus:       Short field label shown on the card, e.g. "Data engineering".
 *                 Each focus belongs to one area in focusAreas below, which drives the
 *                 filter on the home page. To use a new focus, add it to focusAreas first.
 *  - summary:     One or two sentences, shown on the card and at the top of the page.
 *  - priority:    Higher numbers appear first.
 *  - meta:        Context, team and dates, shown as one line under the summary.
 *  - highlights:  Three or four headline numbers with a short label each.
 *  - sections:    Each has a heading plus any of: content (text), bullets, table.
 *                 In a table, highlightRow is the index of the row to emphasise.
 *  - image:       Path under public/, e.g. "images/projects/my-diagram.png".
 *  - detailImage: Optional second figure, shown after the sections.
 *  - links:       Label, href and kind ("code" | "document" | "demo").
 */
export type ProjectArea = 'ai-ml' | 'data-science' | 'data-engineering';

export const projectAreas: { id: ProjectArea; label: string }[] = [
  { id: 'ai-ml', label: 'AI and ML' },
  { id: 'data-science', label: 'Data science and analytics' },
  { id: 'data-engineering', label: 'Data engineering' },
];

export const focusAreas = {
  'Applied AI research': 'ai-ml',
  'Computer vision': 'ai-ml',
  'Deep learning research': 'ai-ml',
  'Graph machine learning': 'ai-ml',
  'Machine learning': 'ai-ml',
  'Analytics and BI': 'data-science',
  'Data science': 'data-science',
  'Decision modelling': 'data-science',
  'Visual analytics': 'data-science',
  'Data engineering': 'data-engineering',
  'Database engineering': 'data-engineering',
  'Database benchmarking': 'data-engineering',
  'Semantic data modelling': 'data-engineering',
} as const satisfies Record<string, ProjectArea>;

export type ProjectFocus = keyof typeof focusAreas;

export interface ProjectSection {
  heading: string;
  content?: string;
  bullets?: string[];
  table?: { columns: string[]; rows: string[][]; highlightRow?: number; note?: string };
}

export interface ProjectLink {
  label: string;
  href: string;
  kind: 'code' | 'document' | 'demo';
}

export interface Project {
  slug: string;
  title: string;
  focus: ProjectFocus;
  summary: string;
  priority?: number;
  meta: string[];
  highlights: { value: string; label: string }[];
  sections: ProjectSection[];
  stack: string[];
  links?: ProjectLink[];
  image: string;
  imageAlt?: string;
  imageCredits?: {
    label: string;
    href: string;
    license?: string;
    licenseHref?: string;
  }[];
  imageFit?: 'contain' | 'cover';
  visualization?: 'text-to-graph' | 'bird-classification';
  detailImage?: { src: string; alt: string; caption: string };
  mark?: { src: string; alt: string };
}

export const projects: Project[] = [
  {
    slug: 'kg-llm-extraction',
    title: 'Ontology-Aligned Knowledge Graph Extraction with LLMs',
    focus: 'Applied AI research',
    priority: 100,
    summary:
      'An LLM pipeline that turns news articles into knowledge graphs for fact-checking, with every fact traced back to a sentence in the source. The best model recovered 82% of reference facts.',
    meta: ['Master’s thesis at LISN, Université Paris-Saclay', '2026', 'First-author paper under review at ICDE 2027'],
    highlights: [
      { value: '82.3%', label: 'of reference facts recovered by the best model' },
      { value: '87.4%', label: 'of its extracted relations supported by the article' },
      { value: '1,500', label: 'hand-written reference facts in a new 100-article benchmark' },
      { value: '4', label: 'LLMs compared, one proprietary and three open-weight' },
    ],
    sections: [
      {
        heading: 'Why it matters',
        content:
          'Automated fact-checking needs structured, recent facts, but curated knowledge graphs lag behind the news. Web markup does not fill the gap: across 69.6 million statements from 119 news and fact-checking domains, I found that only 5.75% of the available schema.org properties were filled in, mostly with publication metadata rather than what the article reports.',
      },
      {
        heading: 'How the pipeline works',
        bullets: [
          'Extract: an LLM reads the article and lists entities, events, claims and relations freely, then reviews and patches its own output.',
          'Align: each type and relation is matched to schema.org through embedding retrieval, cross-encoder reranking and a final LLM decision. A new term is created only when nothing fits.',
          'Consolidate: newly created terms are regularly merged and placed in a hierarchy, so the vocabulary does not fragment.',
          'Ground: a separate LLM judge checks every fact against the article, and unsupported facts are removed.',
        ],
      },
      {
        heading: 'Results on 80 held-out articles',
        table: {
          columns: ['Model', 'Relations', 'Supported by text', 'Facts recovered'],
          rows: [
            ['Gemini 2.5 Flash', '10,310', '87.4%', '82.3%'],
            ['DeepSeek V4 Flash', '6,481', '59.7%', '70.4%'],
            ['Llama 3.3 70B', '1,430', '66.1%', '51.2%'],
            ['Qwen3 32B', '2,305', '56.1%', '50.4%'],
          ],
          highlightRow: 0,
          note: 'Fact recovery is measured before unsupported facts are removed. After removal, Gemini’s figure is 77.2%.',
        },
      },
      {
        heading: 'What I found',
        bullets: [
          'Modelling each event or claim as its own node let the graph express 80% more relations and doubled the use of standard schema.org terms (35% to 69%).',
          'Putting the whole vocabulary in a single prompt produced about a third as many relations as the pipeline, and no event or claim nodes.',
          'A high share of standard terms can hide errors, so it should always be reported alongside a correctness check.',
        ],
      },
      {
        heading: 'How I tested the evaluation itself',
        content:
          'All articles were published after the models’ training cutoffs, which rules out memorised answers. I measured the grounding judge against 475 manually reviewed examples (92.6% accuracy) and checked 1,000 vocabulary decisions by hand.',
      },
    ],
    stack: ['Python', 'LLMs', 'vLLM', 'Sentence Embeddings', 'Knowledge Graphs', 'schema.org'],
    links: [
      { label: 'Code and dataset', href: 'https://github.com/marwahmh/TriplesExtractionFromWebLLMs', kind: 'code' },
      { label: 'Paper (PDF)', href: '/docs/Marwah_ICDE_2027.pdf', kind: 'document' },
    ],
    image: 'images/projects/ebola-trial-knowledge-graph.png',
    imageFit: 'contain',
    visualization: 'text-to-graph',
    detailImage: {
      src: 'images/projects/ebola-trial-knowledge-graph.png',
      alt: 'Knowledge graph extracted from an Ebola trial announcement, connecting the announcement to the clinical trial, outbreak, entities, and evidence text',
      caption: 'Example output: one article as a graph of events, people and places, with the supporting quotes.',
    },
  },
  {
    slug: 'bird-classification',
    title: 'Fine-Grained Bird Species Classification',
    focus: 'Computer vision',
    priority: 95,
    summary:
      'Telling apart 20 bird species, some nearly identical, from about 54 training images each. Comparing five architectures led to a DINOv2 ensemble with 90.5% test accuracy.',
    meta: ['CentraleSupélec', '2026', 'Team of 2'],
    highlights: [
      { value: '90.5%', label: 'test accuracy with a four-model DINOv2 ensemble' },
      { value: '88.5%', label: 'from a single model with 0.53M trainable parameters' },
      { value: '50x', label: 'fewer trainable parameters than the best CNN, which scored 84.5%' },
    ],
    sections: [
      {
        heading: 'The challenge',
        content:
          'The data is a 20-species subset of CUB-200-2011: 1,082 training, 103 validation and 400 test images. With so few examples, large models overfit quickly, and species such as the Fish Crow and American Crow differ only in small details.',
      },
      {
        heading: 'Model comparison',
        table: {
          columns: ['Model', 'Test accuracy', 'Trainable parameters'],
          rows: [
            ['DINOv2 ensemble (4 models)', '90.5%', '2.1M'],
            ['DINOv2, single model', '88.5%', '0.53M'],
            ['ConvNeXt-Tiny', '84.5%', '26.6M'],
            ['EfficientNetV2-S', '80.0%', '18.1M'],
            ['ViT + Swin ensemble', '79.0%', '45.0M'],
            ['ViT', '78.0%', '15.0M'],
            ['Swin', '74.0%', '29.0M'],
          ],
          highlightRow: 0,
          note: 'The DINOv2 backbone (86M parameters) stays frozen; only a small classification head is trained.',
        },
      },
      {
        heading: 'What made the difference',
        bullets: [
          'Self-supervised DINOv2 features generalised better than supervised ones, even without fine-tuning the backbone.',
          'YOLOv8 crops removed background clutter and, combined with cross-validation folds and test-time augmentation, raised validation accuracy from 97.1% to 99.2%.',
          'One ensemble member sees the uncropped image, as a fallback when the bird detector fails.',
        ],
      },
      {
        heading: 'What did not work',
        content:
          'Further self-supervised training on unlabelled bird photos lowered test accuracy to 86.5%, most likely because the model forgot useful general features. Validation scores were also optimistic (99.5% against 90.5% on the test set), so we compared models on test results.',
      },
      {
        heading: 'My part',
        content:
          'I explored the data, built the CNN experiments (EfficientNetV2 and ConvNeXt, with staged fine-tuning, cross-validation and test-time augmentation) and ran the self-supervised DINO experiments on a SLURM cluster.',
      },
    ],
    stack: ['PyTorch', 'DINOv2', 'ConvNeXt', 'YOLOv8', 'Transfer Learning', 'SLURM'],
    links: [
      { label: 'Code', href: 'https://github.com/marwahmh/Birds_Image_Classification', kind: 'code' },
      { label: 'Report (PDF)', href: '/docs/Birds_Classification_Marwah_Stephanie.pdf', kind: 'document' },
    ],
    image: 'images/projects/white-throated-sparrow.jpg',
    imageAlt: 'White-throated sparrow, song sparrow, and Savannah sparrow examples for a fine-grained bird species classifier',
    imageCredits: [
      {
        label: 'White-throated sparrow: Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Zonotrichia_albicollis',
      },
      {
        label: 'Song sparrow: Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Melospiza_melodia',
      },
      {
        label: 'Savannah sparrow: Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Passerculus_sandwichensis',
      },
    ],
    imageFit: 'cover',
    visualization: 'bird-classification',
    detailImage: {
      src: 'images/projects/bird-classification-result-crop.png',
      alt: 'Heatmap of per-species accuracy for ConvNeXt-Tiny, EfficientNetV2-S, ViT, Swin and the DINOv2 ensemble',
      caption: 'Validation accuracy per species. Crows and blackbirds are the hardest for every model; the DINOv2 ensemble handles them best.',
    },
  },
  {
    slug: 'financial-analysis-dashboard',
    title: 'Financial Analysis Dashboard',
    focus: 'Analytics and BI',
    priority: 90,
    summary:
      'An interactive Tableau dashboard that shows where the money goes when living in Brussels, Barcelona and Paris over a two-year master’s programme, built from my own spending data.',
    meta: ['Individual project', 'Data from September 2024 to January 2026'],
    highlights: [
      { value: '3', label: 'cities compared on the same categories' },
      { value: '€18.50', label: 'average daily spend' },
      { value: '45%', label: 'of spending goes on essentials' },
      { value: '-10.5%', label: 'average deviation from the monthly budget' },
    ],
    sections: [
      {
        heading: 'Questions it answers',
        bullets: [
          'Which months went over budget, and by how much?',
          'How do costs change from one city to another?',
          'How much of the spending is essential, and how much is a choice?',
          'Which few merchants account for half of the total?',
        ],
      },
      {
        heading: 'How it is designed',
        bullets: [
          'The overview page starts with key figures, then monthly spending, savings against deficit, category by city, and a map of trips.',
          'The details page covers the spread of daily costs per city, a Pareto chart of the main expenses, and favourite shops.',
          'Viewers can change the target budget, the date range and the category, and the charts update.',
        ],
      },
      {
        heading: 'What the data shows',
        content:
          'Brussels was the most expensive city overall (€6,156), and housing and utilities was the largest category (€7,617). Splitting essential from controllable costs shows which months were expensive by necessity and which by choice.',
      },
    ],
    stack: ['Tableau', 'Python', 'Data Preparation', 'Data Visualisation'],
    links: [
      {
        label: 'Open the dashboard',
        href: 'https://public.tableau.com/app/profile/marwa.sulaiman/viz/VAFinancialAnalysisFinal/Dashboard1',
        kind: 'demo',
      },
    ],
    image: 'images/projects/financial-dashboard-overview.png',
    imageAlt: 'Dashboard overview with key figures, monthly spending, savings against deficit, spending by category and city, and a travel map',
    imageFit: 'contain',
    detailImage: {
      src: 'images/projects/financial-dashboard-spending-details.png',
      alt: 'Dashboard page with daily cost distributions, spending by merchant, and favourite shops in each city',
      caption: 'Details page: daily cost spread by city, the merchants behind half of the spending, and top shops.',
    },
  },
  {
    slug: 'postgresql-dna-extension',
    title: 'PostgreSQL Extension for DNA Analysis',
    focus: 'Database engineering',
    priority: 89,
    summary:
      'A PostgreSQL extension in C that adds DNA data types and a custom index, so pattern searches over millions of sequences run inside the database in milliseconds.',
    meta: ['Université Libre de Bruxelles', '2024', 'Team of 4'],
    highlights: [
      { value: '7,750x', label: 'faster pattern search with the index (621 ms to 0.08 ms)' },
      { value: '316x', label: 'faster exact match (1,076 ms to 3.4 ms)' },
      { value: '30M', label: 'k-mers generated from real sequencing data for the tests' },
      { value: '2 bits', label: 'per DNA base instead of a full character' },
    ],
    sections: [
      {
        heading: 'What it adds to PostgreSQL',
        bullets: [
          'Three data types: dna, kmer (a short sequence of up to 32 bases) and qkmer (a search pattern that accepts wildcard bases).',
          'Functions and operators for length, equality, prefix search, pattern matching, k-mer generation and k-mer counting.',
          'A custom SP-GiST index: a tree over shared prefixes that skips most of the data during a search.',
        ],
      },
      {
        heading: 'Query times on real sequencing data',
        table: {
          columns: ['Query', 'Without index', 'With index', 'Speed-up'],
          rows: [
            ['Pattern match (contains)', '620.75 ms', '0.08 ms', '7,750x'],
            ['Exact match (equals)', '1,076.22 ms', '3.40 ms', '316x'],
            ['Prefix search (starts with)', '1,111.88 ms', '19.52 ms', '57x'],
          ],
          highlightRow: 0,
          note: 'Dataset SRR29098539 from the National Library of Medicine: 17,000 DNA sequences, expanded to 30 million k-mers.',
        },
      },
      {
        heading: 'Engineering details',
        content:
          'Bases are packed into 2 bits (4 bits for patterns, to cover the IUPAC wildcard codes), and comparisons work on whole bytes with memcmp instead of looping over characters. The index groups equality and prefix checks to avoid repeated work while walking the tree.',
      },
      {
        heading: 'My part',
        content:
          'I implemented the qkmer pattern type, the function that generates k-mers from a DNA sequence as a set of rows, and length limits on types such as dna(10).',
      },
    ],
    stack: ['C', 'PostgreSQL', 'SQL', 'SP-GiST Indexing', 'Bioinformatics'],
    links: [
      { label: 'Code', href: 'https://github.com/marwahmh/PostDNA', kind: 'code' },
      { label: 'Slides (PDF)', href: '/docs/DBSA_project_presentation.pdf', kind: 'document' },
    ],
    image: 'images/projects/dna-extension-cover.png',
    imageAlt: 'C code that converts a text string into an encoded DNA sequence',
    imageFit: 'contain',
  },
  {
    slug: 'scholamigo',
    title: 'ScholAmigo: ELT Pipeline and Scholarship Platform',
    focus: 'Data engineering',
    priority: 88,
    summary:
      'An end-to-end data platform that collects scattered scholarship data, cleans it with Spark and LLMs, and serves search, CV matching and analytics.',
    meta: ['Universitat Politècnica de Catalunya', '2025', 'Data platform: team of 3'],
    highlights: [
      { value: '3', label: 'databases, each suited to its use: PostgreSQL, Neo4j and FAISS' },
      { value: '30+', label: 'fields extracted per scholarship from raw web pages with an LLM' },
      { value: '4', label: 'scholarship sources merged into one schema' },
    ],
    sections: [
      {
        heading: 'The idea',
        content:
          'Scholarship information is spread over hundreds of websites with no common format. ScholAmigo brings it together so that students can filter opportunities, match them to their CV and find alumni of a programme.',
      },
      {
        heading: 'Pipeline, zone by zone',
        bullets: [
          'Landing: Airflow jobs collect scholarship pages, alumni profiles and CVs, and store the raw files in Amazon S3.',
          'Trusted: PySpark cleans and standardises dates, currencies, countries and study fields. Gemini turns unstructured HTML into structured records, saved as Parquet.',
          'Exploitation: scholarships go to PostgreSQL, the student and alumni network to Neo4j, and CV embeddings to a FAISS index.',
        ],
      },
      {
        heading: 'What users get',
        bullets: [
          'A Streamlit app that reads a CV, ranks matching scholarships by semantic similarity, explains each match and suggests CV improvements.',
          'A Metabase dashboard of scholarships by country, field, level and funding.',
          'Graph queries that suggest mentors and peers with similar profiles.',
        ],
      },
      {
        heading: 'My part',
        content:
          'I built the Erasmus and UK scholarship flows from LLM extraction through Spark cleaning to loading, designed the scholarship schema in PostgreSQL, and wrote the Airflow DAGs that run these flows.',
      },
      {
        heading: 'Beyond the code',
        content:
          'We also developed ScholAmigo as a startup concept in a wider team of six, with a survey of 53 students, a competitor analysis, an MVP and a business pitch.',
      },
    ],
    stack: ['Python', 'Airflow', 'PySpark', 'AWS S3', 'PostgreSQL', 'Neo4j', 'FAISS', 'Gemini', 'Docker'],
    links: [
      { label: 'Code', href: 'https://github.com/marwahmh/ScholAmigo_BDM', kind: 'code' },
      { label: 'Data sources and ingestion report (PDF)', href: '/docs/BDM_P1_report.pdf', kind: 'document' },
      { label: 'Full platform report (PDF)', href: '/docs/BDM_P2_Report.pdf', kind: 'document' },
      { label: 'Product pitch (PDF)', href: '/docs/Joint_Presentation.pdf', kind: 'document' },
    ],
    image: 'images/projects/scholamigo-elt-pipeline.png',
    imageAlt: 'ScholAmigo ELT pipeline across Landing, Trusted, and Exploitation zones',
    imageFit: 'contain',
  },
  {
    slug: 'data-mining-when-machines-talk',
    title: 'Railway Incident Prediction: Winning Team, Belgian Railways Challenge',
    focus: 'Data science',
    priority: 87,
    summary:
      'Predicting the type of a train incident from the event codes the vehicle sends around it. Winning project of a data mining challenge with SNCB, the Belgian national railway company.',
    meta: ['SNCB and Université Libre de Bruxelles', 'Team of 4'],
    highlights: [
      { value: '1st', label: 'place in the challenge' },
      { value: '70%', label: 'F1-score across 12 imbalanced incident types' },
      { value: '3', label: 'modelling approaches built and compared' },
    ],
    sections: [
      {
        heading: 'The business question',
        content:
          'Trains constantly send event and fault codes, a kind of language that is hard for people to read. SNCB wanted to know which patterns are linked to which incidents, and whether the incident type can be predicted automatically. We followed the CRISP-DM process from business understanding to evaluation.',
      },
      {
        heading: 'Three ways to read the same data',
        bullets: [
          'Text mining: treat each sequence as a document and each event code as a word, then classify with a random forest.',
          'Pattern scoring: find frequent event subsequences for each incident type with PrefixSpan and score new sequences against them.',
          'Sequence modelling: mine the patterns that set each incident type apart, hour by hour, and train an LSTM on the ordered events.',
        ],
      },
      {
        heading: 'Results',
        table: {
          columns: ['Approach', 'F1-score'],
          rows: [
            ['Text mining + random forest', '70%'],
            ['Frequent pattern scoring', '31%'],
            ['LSTM on event sequences', '30%'],
          ],
          highlightRow: 0,
          note: 'For reference, SNCB’s own published model reports 85%. We believe it draws on different, richer historical data.',
        },
      },
      {
        heading: 'What we learned',
        bullets: [
          'The simplest representation won: which events occur, and how often, said more than their order.',
          'Just 49 of the 810 event codes made up about 90% of all occurrences. Removing them as noise gave the best cross-validation score.',
          'Class imbalance probably held the LSTM back, as several incident types had only a handful of examples.',
        ],
      },
    ],
    stack: ['Python', 'Random Forest', 'PrefixSpan', 'LSTM', 'Text Mining', 'CRISP-DM'],
    links: [
      { label: 'Slides (PDF)', href: '/docs/When_Machines_Talk_Data_Mining_Presentation.pdf', kind: 'document' },
    ],
    mark: { src: 'images/logos/sncb.png', alt: 'SNCB Belgian Railways logo' },
    image: 'images/projects/railway-modeling-overview.png',
    imageAlt: 'Text mining, frequent-subset scoring, and sequence-mining/LSTM approaches used in the SNCB railway challenge',
    imageFit: 'contain',
  },
  {
    slug: 'nftm-maze-bdrp',
    title: 'Memory-Guided Neural Navigation in 2D Grids',
    focus: 'Deep learning research',
    priority: 86,
    summary:
      'A neural network that learns a map’s “landscape” and guides an agent downhill to any goal, with a memory that stops it going in circles. It reached the goal in all 90 test scenarios.',
    meta: ['Research project at CentraleSupélec', '2025 to 2026', 'Team of 3'],
    highlights: [
      { value: '100%', label: 'of 90 test scenarios solved' },
      { value: '12%', label: 'solved by the Q-learning baseline on the same scenarios' },
      { value: '1', label: 'trained model for every goal on a map, where Q-learning needs one per goal' },
    ],
    sections: [
      {
        heading: 'The idea',
        content:
          'Reinforcement learning agents often loop, forget where they have been and need retraining for each goal. We borrowed from physics instead: a U-Net-style network predicts an energy field that is lowest at the goal, and the agent always steps to the lowest neighbouring cell. Each visited cell gains a little energy, which pushes the agent out of dead ends.',
      },
      {
        heading: 'Does the memory matter?',
        table: {
          columns: ['Method', 'Success rate'],
          rows: [
            ['Learned field + memory (ours)', '100%'],
            ['Learned field, revisits blocked', '76.7%'],
            ['Learned field only', '4.4%'],
            ['Q-learning, 5,000 episodes per goal', '12.2%'],
          ],
          highlightRow: 0,
          note: 'Measured on a 130 × 194 map from the Dragon Age 2 set of the MovingAI benchmark.',
        },
      },
      {
        heading: 'From a failed idea to a better one',
        content:
          'We first trained a U-Net to imagine the unseen parts of a maze and planned a route with A*. It barely matched a simple greedy strategy, because one wrongly placed wall can block the only path. Understanding that failure led us to the energy-field approach.',
      },
      {
        heading: 'Extensions and limits',
        bullets: [
          'Letting the agent see the true distances close to it shortened its paths without retraining.',
          'A second, smaller network learned to correct the field from local observations. It helped, but less than direct sensing.',
          'Training without precomputed distances also reached 100% success, with much longer paths (5.6x the optimal length against 1.5x).',
          'Each map still needs its own model. One model for all maps is the natural next step.',
        ],
      },
    ],
    stack: ['Python', 'PyTorch', 'U-Net', 'Reinforcement Learning', 'Path Planning'],
    links: [
      { label: 'Code', href: 'https://github.com/Carda01/NFTM_Maze', kind: 'code' },
      { label: 'Report (PDF)', href: '/docs/BDRP_Manuscript_Presentation.pdf', kind: 'document' },
      { label: 'Slides (PDF)', href: '/docs/BDRP_Presentation.pdf', kind: 'document' },
    ],
    image: 'images/projects/neural-navigation-cover.png',
    imageAlt: 'Paths taken on a game map by the agent with and without local sensing, above the learned and true distance fields',
    imageFit: 'contain',
  },
  {
    slug: 'massive-graph-embeddings',
    title: 'Graph Embeddings and GNNs',
    focus: 'Graph machine learning',
    priority: 79,
    summary:
      'When do connections tell you more than content? A comparison of classical, shallow and neural graph methods on a citation network and a social network of 32,000 Twitch streamers.',
    meta: ['CentraleSupélec', '2025 to 2026', 'Team of 2'],
    highlights: [
      { value: '88.6%', label: 'accuracy classifying papers by topic, against 75.8% from text alone' },
      { value: '0.92', label: 'AUC predicting missing citations with graph attention' },
      { value: '32,208', label: 'Twitch users across 5 language communities' },
    ],
    sections: [
      {
        heading: 'Classifying research papers (Cora)',
        table: {
          columns: ['Method', 'Uses', 'Accuracy'],
          rows: [
            ['GCN', 'Text + citations', '88.6%'],
            ['GAT', 'Text + citations', '88.0%'],
            ['GraphSAGE', 'Text + citations', '87.6%'],
            ['R-GCN', 'Text + directed citations', '86.3%'],
            ['Laplacian Eigenmaps', 'Citations only', '81.5%'],
            ['Node2Vec', 'Citations only', '81.0%'],
            ['Logistic regression', 'Text only', '75.8%'],
          ],
          highlightRow: 0,
          note: 'Same stratified split for every method: 542 test papers, 7 topics.',
        },
      },
      {
        heading: 'Transferring across languages (Twitch)',
        content:
          'The five language communities share no friendships, so we trained on one and tested on the others to detect streamers of mature content. Graph models transferred better than a feature-only baseline (about 0.62 AUC from the best source languages, against 0.53). The signal is real but modest, and the French network stayed hard for every model.',
      },
      {
        heading: 'What we learned',
        bullets: [
          'Two layers were best. Deeper networks blurred the differences between papers.',
          'Errors follow the neighbourhood: accuracy was 96 to 98% when neighbours shared a paper’s topic, but only 29 to 35% for papers bridging several fields.',
          'The best model depends on the task. Attention added little to classification, but raised citation prediction from 0.82 to 0.92 AUC over a plain GCN.',
        ],
      },
      {
        heading: 'Groundwork',
        content:
          'Before any learning, we studied both networks with centrality measures and three community detection algorithms. On Cora, the Leiden algorithm found strong communities (modularity 0.82) that largely matched the research topics.',
      },
    ],
    stack: ['Python', 'PyTorch Geometric', 'NetworkX', 'scikit-learn', 'Node2Vec', 'GNNs'],
    links: [
      { label: 'Code', href: 'https://github.com/hadiqaalamdar/MassiveGraph_Project1', kind: 'code' },
      { label: 'Notebook 1: network analysis', href: '/docs/Part1_AlamdarBukhari_Sulaiman.ipynb', kind: 'document' },
      { label: 'Notebook 2: embeddings and GNNs', href: '/docs/AlamdarBukhari_Sulaiman.ipynb', kind: 'document' },
    ],
    image: 'images/projects/graph-embeddings-cover.png',
    imageAlt: 'Bar chart of GCN accuracy rising with the share of neighbours on the same topic',
    imageFit: 'contain',
  },
  {
    slug: 'academic-publications-knowledge-graph',
    title: 'Academic Publications Knowledge Graph',
    focus: 'Semantic data modelling',
    priority: 78,
    summary:
      'An ontology and RDF knowledge graph linking papers, authors, reviewers and venues, so that questions like “who reviewed a co-author’s paper?” become a single query.',
    meta: ['Universitat Politècnica de Catalunya', '2025', 'Team of 2'],
    highlights: [
      { value: '226,289', label: 'triples in the finished graph' },
      { value: '23,509', label: 'authors linked to 5,252 papers' },
      { value: '15,754', label: 'review assignments modelled' },
    ],
    sections: [
      {
        heading: 'Designing the ontology',
        bullets: [
          'Conferences, journals and workshops are kinds of venue, each with its own editions or volumes.',
          'Reviewers are modelled as authors, and corresponding authorship as a form of writing, so these facts are inferred rather than stored twice.',
          'A review is its own node linking the reviewer, the paper and the person who assigned it.',
        ],
      },
      {
        heading: 'Building the graph',
        content:
          'A Python and RDFLib script converts 14 CSV files into RDF. It creates consistent identifiers, removes duplicate papers by DOI and skips invalid values. The graph is loaded into GraphDB with RDFS inference.',
      },
      {
        heading: 'Questions it can answer',
        bullets: [
          'Which reviewers may have a conflict of interest because they have co-authored with the people they review?',
          'Which research areas are the most collaborative?',
        ],
      },
    ],
    stack: ['Python', 'RDFLib', 'RDF', 'SPARQL', 'GraphDB', 'Knowledge Graphs'],
    links: [{ label: 'Code and ontology', href: 'https://github.com/marwahmh/SDM_Lab2', kind: 'code' }],
    image: 'images/projects/publications-knowledge-graph.png',
    imageAlt: 'Ontology-based graph of academic publications and their relationships',
    imageFit: 'contain',
  },
  {
    slug: 'nutri-score-classification',
    title: 'Nutri-Score Classification with MCDA',
    focus: 'Decision modelling',
    priority: 77,
    summary:
      'What happens to a food’s A to E grade when environmental impact counts too? Three decision models compared with the official Nutri-Score on 287 real products.',
    meta: ['CentraleSupélec', '2025 to 2026'],
    highlights: [
      { value: '287', label: 'products collected from the Open Food Facts API' },
      { value: '55%', label: 'keep their Nutri-Score grade under the weighted model' },
      { value: '82%', label: 'accuracy of a random forest at reproducing the ELECTRE TRI grades' },
    ],
    sections: [
      {
        heading: 'Three models, one question',
        bullets: [
          'Weighted sum: 70% nutrition and 30% environmental score, combined into a single number.',
          'ELECTRE TRI: a multi-criteria method that sorts each product by comparing it with reference profiles, so one strong point cannot simply cancel out a weak one.',
          'Machine learning: decision tree, random forest and gradient boosting trained to reproduce the ELECTRE TRI grades.',
        ],
      },
      {
        heading: 'Results',
        table: {
          columns: ['Comparison', 'Same grade'],
          rows: [
            ['Weighted sum and Nutri-Score', '55.1%'],
            ['ELECTRE TRI (best setting) and Nutri-Score', '39.0%'],
            ['Random forest and ELECTRE TRI (72 test products)', '81.9%'],
          ],
          note: 'The first two rows measure agreement, not accuracy. These models include environmental impact, which the Nutri-Score does not.',
        },
      },
      {
        heading: 'What it shows',
        content:
          'Grades depend heavily on modelling choices. The ELECTRE TRI results changed noticeably with the reference profiles and the majority threshold, so we tested three ways of setting the profiles. On a second dataset of 475 products, the best agreement with the Nutri-Score was 53%.',
      },
      {
        heading: 'Also built',
        content: 'An implementation of the 2025 Nutri-Score algorithm, with a small graphical interface to grade any product.',
      },
    ],
    stack: ['Python', 'ELECTRE TRI', 'MCDA', 'scikit-learn', 'Pandas', 'Open Food Facts API'],
    links: [{ label: 'Code', href: 'https://github.com/marwahmh/NutriScore_DecisionModels', kind: 'code' }],
    image: 'images/projects/nutriscore-weighted-sum-matrix.png',
    imageAlt: 'Confusion matrix comparing weighted-sum grades with the original Nutri-Score grades',
    imageFit: 'contain',
  },
  {
    slug: 'root-node-prediction',
    title: 'Root-Node Prediction in Multilingual Dependency Trees',
    focus: 'Machine learning',
    summary:
      'Finding the main word of a sentence from the shape of its syntax tree alone, without seeing any words, across 21 languages.',
    meta: ['Universitat Politècnica de Catalunya, Kaggle challenge', '2025', 'Team of 2'],
    highlights: [
      { value: '0.656', label: 'F1-score with the best model, a tuned LightGBM' },
      { value: '21', label: 'languages, 500 sentences each' },
      { value: '6', label: 'model families tested, from linear models to boosting' },
    ],
    sections: [
      {
        heading: 'The task',
        content:
          'Each sentence is a tree of connected words, with no text and no direction. For every node, the model predicts whether it is the root. Only one node per sentence is, so the classes are very unbalanced.',
      },
      {
        heading: 'Approach',
        bullets: [
          'Features: centrality measures, subtree and neighbourhood statistics, and language family and word order.',
          'Validation: all nodes of a sentence, and its translations in other languages, stay in the same fold to prevent leakage.',
          'Tuning: Optuna for LightGBM and XGBoost, after removing highly correlated features.',
        ],
      },
      {
        heading: 'Results',
        table: {
          columns: ['Model', 'F1-score', 'Sentences with wrong root'],
          rows: [
            ['LightGBM', '0.656', '64.0%'],
            ['LDA', '0.602', '69.9%'],
            ['XGBoost', '0.594', '64.1%'],
            ['Random forest', '0.568', '70.9%'],
            ['Naive Bayes', '0.524', '76.0%'],
            ['Logistic regression', '0.486', '73.4%'],
          ],
          highlightRow: 0,
          note: 'The best model finds the exact root in about 36% of sentences: a solid baseline, not a finished solution.',
        },
      },
      {
        heading: 'The Japanese puzzle',
        content:
          'Japanese was the hardest language by far. Plotting its trees showed that roots often sit near the edge rather than the centre, so we designed a feature that measures how many leaves surround a node. It separated Japanese roots better than the standard centrality measures.',
      },
      {
        heading: 'My part',
        content:
          'I built the random forest experiments, including sampling by whole sentence and separate models per language group, and tested a different idea: finding trees with the same shape in the training data and copying their root.',
      },
    ],
    stack: ['Python', 'LightGBM', 'XGBoost', 'scikit-learn', 'Optuna', 'NetworkX'],
    links: [
      { label: 'Code', href: 'https://github.com/marwahmh/UPC-ML-Challenge', kind: 'code' },
      { label: 'Report (PDF)', href: '/docs/ML_Project_Report.pdf', kind: 'document' },
    ],
    image: 'images/projects/root-node-cover.png',
    imageAlt: 'Bar chart of the 20 most used features in the LightGBM model, led by VoteRank score and eigenvector centrality',
    imageFit: 'contain',
  },
  {
    slug: 'citus-database-benchmarks',
    title: 'Citus Database Benchmarks: TPC-DS and TPC-DI',
    focus: 'Data engineering',
    summary:
      'Two industry-standard benchmarks on Citus, the distributed version of PostgreSQL. We rewrote the slowest analytical queries to run 77% to 99.9% faster and built a full ETL pipeline in Airflow.',
    meta: ['Université Libre de Bruxelles', '2024', 'Team of 4'],
    highlights: [
      { value: '9 h to 33 min', label: 'for one of the slowest queries after rewriting it' },
      { value: '99', label: 'analytical queries running on a distributed cluster' },
      { value: '24M', label: 'rows loaded in 43 minutes at the largest ETL scale' },
    ],
    sections: [
      {
        heading: 'TPC-DS: making analytical queries run, then run fast',
        content:
          'The benchmark simulates a retailer’s data warehouse. Of its 99 queries, 23 had syntax errors and others failed because Citus does not support some operations on distributed tables. We fixed them by choosing better distribution keys and rewriting joins and roll-ups. Adding indexes barely helped, so we restructured the six slowest queries instead.',
        table: {
          columns: ['Query', 'Before', 'After', 'Time saved'],
          rows: [
            ['Q1', '1 h 15 min', '1.3 s', '99.97%'],
            ['Q35', '1 h 30 min', '6.7 s', '99.88%'],
            ['Q95', '2 h 12 min', '58 s', '99.27%'],
            ['Q4', '9 h 09 min', '33 min', '93.91%'],
            ['Q11', '2 h 24 min', '29 min', '79.92%'],
            ['Q74', '52 min', '11 min', '79.12%'],
          ],
          note: 'At 6 GB, on a cluster of one coordinator and two workers running on a single laptop.',
        },
      },
      {
        heading: 'How the rewrites work',
        bullets: [
          'Compute a repeated subquery once instead of once per row (Q1).',
          'Split one large union into smaller parts, so data is not combined and then filtered out again (Q4, Q11, Q74).',
          'Replace expensive existence checks and self-joins with joins and grouping (Q35, Q95).',
        ],
      },
      {
        heading: 'TPC-DI: loading a warehouse with Airflow',
        content:
          'The second benchmark tests data integration. An Airflow DAG loads a brokerage firm’s history from CSV, XML and text files into dimension and fact tables, with validation queries before and after. Throughput fell from 28,800 to 9,300 rows per second as the data grew fivefold. The cause was mostly a single step: converting one large XML file took 77% of the run at the largest scale.',
      },
      {
        heading: 'My part',
        content:
          'For TPC-DS, I set up the table distribution, fixed queries that failed on the distributed cluster and worked on the optimised versions. For TPC-DI, I designed the warehouse schema, started the Airflow DAG and wrote the loads for several tables, including companies, financials, holdings and cash balances.',
      },
    ],
    stack: ['Citus', 'PostgreSQL', 'SQL', 'Airflow', 'Python', 'TPC-DS', 'TPC-DI'],
    links: [
      { label: 'TPC-DS code', href: 'https://github.com/marwahmh/tpcds-official-kit-citus', kind: 'code' },
      { label: 'TPC-DI code', href: 'https://github.com/marwahmh/tpcdi-citus', kind: 'code' },
      { label: 'TPC-DS report (PDF)', href: '/docs/TPC-DS-Report.pdf', kind: 'document' },
      { label: 'TPC-DI report (PDF)', href: '/docs/TPC_DI_Report.pdf', kind: 'document' },
    ],
    image: 'images/projects/citus-benchmarks-cover.png',
    imageAlt: 'Bar chart of total TPC-DS run time at 1, 2, 4 and 6 GB',
    imageFit: 'contain',
  },
  {
    slug: 'ycsb-document-database-benchmarks',
    title: 'CouchDB and Couchbase YCSB Performance Benchmarks',
    focus: 'Database benchmarking',
    summary:
      'Which document database suits a booking platform? We tested CouchDB and Couchbase under six workloads, after updating an outdated CouchDB connector to work with the current benchmark.',
    meta: ['Université Libre de Bruxelles', '2024', 'Team of 4'],
    highlights: [
      { value: '86,000', label: 'reads per second on Couchbase, against 3,300 on CouchDB' },
      { value: '6', label: 'workloads, from read-only to update-heavy' },
      { value: '1K to 1M', label: 'records, with 3 and 6 client threads' },
    ],
    sections: [
      {
        heading: 'Throughput at 1 million records',
        table: {
          columns: ['Workload', 'Couchbase (ops/s)', 'CouchDB (ops/s)'],
          rows: [
            ['Read only', '86,007', '3,256'],
            ['Read mostly', '78,192', '2,134'],
            ['Read latest', '75,775', '2,957'],
            ['Update heavy', '37,471', '982'],
            ['Read, modify, write', '25,465', '877'],
            ['Short range scans', '3,644', '689'],
          ],
          note: 'Six client threads.',
        },
      },
      {
        heading: 'How to read it',
        bullets: [
          'Couchbase scales with the data, while CouchDB’s throughput stays roughly flat.',
          'At only 1,000 records the picture reverses: CouchDB was 71% faster on average, so it remains a fair choice for small applications.',
          'Range scans, such as browsing hotels by price, are the weak point of Couchbase.',
        ],
      },
      {
        heading: 'Making the comparison possible',
        content:
          'The official YCSB benchmark no longer supports CouchDB. We took an old community connector, updated its code and resolved its dependencies so that it runs with the latest version, then scripted every combination of workload, size and thread count.',
      },
      {
        heading: 'Applied to a real case',
        content:
          'We also ran search and aggregation queries on a Booking.com hotel dataset. Couchbase was the better fit for a high-traffic booking platform.',
      },
    ],
    stack: ['YCSB', 'CouchDB', 'Couchbase', 'Java', 'Maven', 'Shell'],
    links: [
      { label: 'Code and raw results', href: 'https://github.com/marwahmh/YCSB_DocumentDBs', kind: 'code' },
      { label: 'Report (PDF)', href: '/docs/Advanced_Databases_Project_Report.pdf', kind: 'document' },
      { label: 'Slides (PDF)', href: '/docs/Advanced_Databases_presentation.pdf', kind: 'document' },
    ],
    image: 'images/projects/ycsb-benchmarks-cover.png',
    imageAlt: 'YCSB architecture: a workload executor, client threads and a statistics module sending requests to the database',
    imageFit: 'contain',
  },
  {
    slug: 'visualizations-diary',
    title: 'Visualizations Diary',
    focus: 'Visual analytics',
    priority: 1,
    summary:
      'Thirteen charts, maps and dashboards met in daily life, each analysed for what works, what misleads and how to improve it.',
    meta: ['Individual project', 'October 2025 to January 2026'],
    highlights: [
      { value: '13', label: 'real visualisations reviewed' },
      { value: '4', label: 'questions asked of each: why it was chosen, what it shows, design choices, improvements' },
    ],
    sections: [
      {
        heading: 'What it covers',
        content:
          'Examples range from transit maps, ticket-price calendars and museum floor plans to a New York Times data story, app dashboards and figures from deep learning papers.',
      },
      {
        heading: 'Three examples',
        bullets: [
          'Disneyland Paris price calendar: unrelated colours stand for ordered prices, so visitors need the legend. A light-to-dark scale would show expensive days at a glance.',
          'New York Times arrest data: the stacked area chart hides trends in the middle categories. Small multiples would make each one readable.',
          'Stade de France seat map: buyers must match price, legend and map under time pressure. Hovering over a price should highlight its seats.',
        ],
      },
      {
        heading: 'Why it is here',
        content:
          'It shows the thinking I bring to dashboards and reports: start from the reader’s question, choose the encoding that fits the data, and remove what competes for attention.',
      },
    ],
    stack: ['Visual Analytics', 'Data Visualisation', 'Design Critique'],
    links: [{ label: 'Read the diary (PDF)', href: '/docs/Visualizations_Diary.pdf', kind: 'document' }],
    image: 'images/projects/visualizations-diary-slide.png',
    imageAlt: 'Diary page reviewing the Apple Fitness summary screen, with notes on design choices and improvements',
    imageFit: 'contain',
  },
];
