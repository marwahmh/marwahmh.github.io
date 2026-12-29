/**
 * FEATURED PROJECTS — edit this array to add, remove, or update projects.
 *
 * Each project:
 *  - title:        Project name shown on the card.
 *  - summary:      1–2 sentence teaser shown on the card.
 *  - image:        Path to a 16:9 image (architecture diagram, chart, dashboard screenshot).
 *                  Drop files into `public/` and reference them like `images/my-diagram.png`,
 *                  or paste any external image URL. Leave as "" to show a styled placeholder.
 *  - problem:      2–3 sentences: what problem the project solves and the approach taken.
 *  - result:       Key result, evaluation, or pivot rationale (metrics, benchmarks).
 *  - stack:        Tech stack tags.
 *  - links:        Optional links: { github, paper, demo } — omit keys you don't need.
 *  - slug:         Unique URL id used for the project's own page (e.g. "my-project"
 *                  becomes the page address /#/projects/my-project). Lowercase, no spaces.
 */
export interface Project {
  slug: string;
  title: string;
  summary: string;
  priority?: number;
  sections?: { heading: string; content: string }[];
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
  problem: string;
  result: string;
  stack: string[];
  links?: { github?: string; paper?: string; demo?: string };
}

export const projects: Project[] = [
  {
    slug: 'kg-llm-extraction',
    title: 'Ontology-Aligned Knowledge Graph Extraction with LLMs',
    priority: 100,
    summary:
      'A two-phase thesis: mapping schema.org annotations across 119 news domains, then turning news articles into evidence-linked, ontology-aligned event graphs with LLMs.',
    image: 'images/projects/ebola-trial-knowledge-graph.png',
    imageFit: 'contain',
    visualization: 'text-to-graph',
    detailImage: {
      src: 'images/projects/ebola-trial-knowledge-graph.png',
      alt: 'Knowledge graph extracted from an Ebola trial announcement, connecting the announcement to the clinical trial, outbreak, entities, and evidence text',
      caption: 'Example output: article evidence represented as an ontology-aligned event graph.',
    },
    problem:
      'The first phase analyzed 69.6 million RDF quads and 12.2 million entities from 119 news and fact-checking domains. While 99.8% of annotations used valid schema.org syntax, average property fill was only 5.75%—a reminder that valid markup does not guarantee complete or accurate information. The second phase extracts claims, events, entities, and relations from news articles, preserves supporting evidence, and aligns the resulting graph with schema.org.',
    result:
      'Evaluation used 100 post-cutoff articles, 1,500 reference facts, and a frozen 20/80 validation/test split across four model backends. On 80 held-out articles, Gemini 2.5 Flash achieved 87.4% relation grounding, 99.2% confirmation of reified event/claim nodes, 82.3% reference-fact recall, and 64.2% of triples on standard schema.org properties. The grounding judge was benchmarked at 92.6% accuracy with a 6.0% false-positive rate; these judge-based results were interpreted alongside a hand audit.',
    stack: ['Python', 'LLMs', 'Knowledge Graphs', 'schema.org'],
    links: {
      github: 'https://github.com/marwahmh/TriplesExtractionFromWebLLMs',
      paper: '/docs/Marwah_ICDE_2027.pdf',
    },
  },
  {
    slug: 'bird-classification',
    title: 'Fine-Grained Bird Species Classification',
    priority: 95,
    summary:
      'Compared CNNs and transformers on 20 visually similar bird species; a YOLO-assisted DINOv2 ensemble reached 90.5% test accuracy.',
    image: 'images/projects/white-throated-sparrow.jpg',
    imageAlt: 'White-throated sparrow, song sparrow, and Savannah sparrow examples for a fine-grained bird species classifier',
    imageCredits: [
      {
        label: 'White-throated sparrow — Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Zonotrichia_albicollis',
      },
      {
        label: 'Song sparrow — Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Melospiza_melodia',
      },
      {
        label: 'Savannah sparrow — Wikimedia Commons',
        href: 'https://commons.wikimedia.org/wiki/Category:Passerculus_sandwichensis',
      },
    ],
    imageFit: 'cover',
    visualization: 'bird-classification',
    detailImage: {
      src: 'images/projects/bird-classification-result-crop.png',
      alt: 'Bird-classification findings slide comparing validation accuracy, test accuracy, and parameter counts across individual models and ensembles',
      caption: 'DINOv2-4 achieved 90.50% test accuracy with 2.1 million total parameters.',
    },
    problem:
      'This project classifies a 20-species subset of CUB-200-2011 with 1,082 training, 103 validation, and 400 test images. With only about 60 training images per class and subtle differences between species, we compared EfficientNetV2 and ConvNeXt CNNs with ViT, Swin, and self-supervised DINOv2. The experiments used transfer learning, stratified cross-validation, and test-time augmentation; YOLOv8 crops focused one DINOv2 ensemble on the bird while an uncropped model provided a fallback.',
    result:
      'On the 400-image test set, the four-model DINOv2 ensemble reached 90.50% accuracy (99.5% validation) with 2.1M total parameters. A single DINOv2 model achieved 88.5% test accuracy with 0.53M parameters, compared with ConvNeXt-Tiny at 84.5%. YOLOv8 cropping improved validation accuracy by 2.15 percentage points (97.09% to 99.24%); additional self-supervised fine-tuning on the limited bird data performed worse than the frozen pretrained baseline.',
    stack: ['PyTorch', 'DINOv2', 'YOLOv8', 'Test-Time Augmentation'],
    links: {
      github: 'https://github.com/marwahmh/Birds_Image_Classification',
      paper: '/docs/Birds_Classification_Marwah_Stephanie.pdf',
    },
  },
  {
    slug: 'financial-analysis-dashboard',
    title: 'Financial Analysis Dashboard',
    priority: 90,
    summary:
      'A Tableau dashboard tracking day-to-day costs across Brussels, Barcelona, and Paris during a two-year Erasmus Mundus programme.',
    image: 'images/projects/financial-dashboard-overview.png',
    imageFit: 'contain',
    detailImage: {
      src: 'images/projects/financial-dashboard-spending-details.png',
      alt: 'Dashboard page with daily cost distributions, spending by category, and favorite shops in each city',
      caption: 'Spending details by city, category, and merchant.',
    },
    problem:
      'Managing expenses across a multi-country study programme makes it hard to compare spending over time and understand how costs shift between cities and categories. The dashboard brings monthly totals, budget variance, savings and deficits, essential costs, travel, and merchant-level spending into one interactive view.',
    result:
      'The overview highlights Brussels as the highest-spending city (€6,155.93), Housing & Utilities as the largest category (€7,616.66), and an average daily spend of €18.50. Viewers can filter the monthly trends and compare spending across Brussels, Barcelona, and Paris; the data was prepared in Python.',
    stack: ['Tableau', 'Data Visualization', 'Python'],
    links: {
      demo: 'https://public.tableau.com/app/profile/marwa.sulaiman/viz/VAFinancialAnalysisFinal/Dashboard1',
    },
  },
];
