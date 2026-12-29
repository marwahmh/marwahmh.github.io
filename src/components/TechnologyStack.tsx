import {
  Brain,
  ChartColumn,
  Cloud,
  Code2,
  Database,
  Dna,
  Eye,
  Gauge,
  Leaf,
  Network,
  Scale,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  siApacheairflow,
  siApachecouchdb,
  siApachespark,
  siC,
  siCplusplus,
  siCouchbase,
  siDocker,
  siGit,
  siJupyter,
  siLinux,
  siMysql,
  siNeo4j,
  siNokia,
  siNumpy,
  siOrange,
  siOpenjdk,
  siPandas,
  siPostgresql,
  siPython,
  siPytorch,
  siScikitlearn,
  siUltralytics,
  siVodafone,
} from 'simple-icons';
import type { SimpleIcon } from 'simple-icons';

const technologyBrands: Record<string, SimpleIcon> = {
  'Apache Airflow': siApacheairflow,
  Airflow: siApacheairflow,
  'Apache Spark': siApachespark,
  'C++': siCplusplus,
  C: siC,
  Couchbase: siCouchbase,
  'CouchDB': siApachecouchdb,
  Docker: siDocker,
  Git: siGit,
  Jupyter: siJupyter,
  Linux: siLinux,
  MySQL: siMysql,
  Neo4j: siNeo4j,
  NumPy: siNumpy,
  Orange: siOrange,
  Pandas: siPandas,
  PySpark: siApachespark,
  'PyTorch Geometric': siPytorch,
  PostgreSQL: siPostgresql,
  Python: siPython,
  PyTorch: siPytorch,
  'scikit-learn': siScikitlearn,
  Ultralytics: siUltralytics,
  Java: siOpenjdk,
};

const technologySymbols: Record<string, LucideIcon> = {
  'AI & Data': Brain,
  'Bioinformatics': Dna,
  'Citus': Database,
  'Data Analysis': ChartColumn,
  'Data Visualisation': ChartColumn,
  'Visual Analytics': Eye,
  'Computer Vision': Eye,
  'Vision Transformers': Eye,
  'Self-Supervised Learning': Brain,
  'Model Ensembling': Brain,
  'Information Extraction': Brain,
  'LLM-as-a-Judge': Gauge,
  'LLM Evaluation': Gauge,
  'Cross-Encoder Reranking': Network,
  'Business Intelligence': ChartColumn,
  'KPI Dashboards': ChartColumn,
  'Dashboard Design': ChartColumn,
  'Database Internals': Database,
  'Query Optimisation': Gauge,
  'Data Modelling': Database,
  'Vector Search': Network,
  Parquet: Database,
  'Sequential Pattern Mining': Network,
  'Imbalanced Classification': Scale,
  'Q-Learning': Brain,
  'Node Classification': Network,
  'Link Prediction': Network,
  'Community Detection': Network,
  'Ontology Design': Network,
  'Decision Modelling': Scale,
  'Random Forest': Brain,
  'Gradient Boosting': Brain,
  'Feature Engineering': Code2,
  'Hyperparameter Tuning': Gauge,
  'Data Warehousing': Database,
  'Distributed Databases': Database,
  NoSQL: Database,
  'Document Databases': Database,
  'Performance Benchmarking': Gauge,
  DINOv2: Eye,
  ConvNeXt: Eye,
  YOLOv8: Eye,
  GNNs: Network,
  Node2Vec: Network,
  GraphDB: Database,
  'SP-GiST Indexing': Database,
  Gemini: Brain,
  'Database Extensions': Database,
  'Deep Learning': Brain,
  'ELECTRE TRI': Scale,
  'Eco-Score': Leaf,
  ETL: Cloud,
  FAISS: Network,
  'Generative AI': Brain,
  'Graph Features': Network,
  'Knowledge Graphs': Network,
  'Machine Learning': Brain,
  MCDA: Scale,
  'Model Training and Evaluation': Gauge,
  'Natural Language Processing': Code2,
  NLP: Code2,
  'Nutri-Score': Leaf,
  'Relational Databases': Database,
  RDF: Network,
  RDFLib: Network,
  SPARQL: Network,
  SQL: Database,
  'schema.org': Network,
  'Test-Time Augmentation': Eye,
  TPCDI: Database,
  'TPC-DI': Database,
  'TPC-DS': ChartColumn,
  'YCSB': Gauge,
  'Benchmarking': Gauge,
  Cypher: Network,
  LLMs: Brain,
  'Data Warehouses': Database,
  Tableau: ChartColumn,
  'NetworkX': Network,
  Matplotlib: ChartColumn,
  'Distributed Systems': Cloud,
  'AWS S3': Cloud,
};

export function SimpleIconMark({
  icon,
  className = 'h-4 w-4',
}: {
  icon: SimpleIcon;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill={`#${icon.hex}`}
      viewBox="0 0 24 24"
    >
      <path d={icon.path} />
    </svg>
  );
}

export function CompanyMark({
  name,
  logo,
  className = '',
}: {
  name: string;
  logo?: string;
  className?: string;
}) {
  const iconByCompany: Record<string, SimpleIcon> = {
    Nokia: siNokia,
    Vodafone: siVodafone,
    Orange: siOrange,
  };
  const icon = iconByCompany[name];

  return (
    <span
      role="img"
      aria-label={`${name} logo`}
      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-paper-200 bg-paper-50 ${className}`}
    >
      {logo ? (
        <img src={logo} alt="" className="h-full w-full object-contain p-1" />
      ) : icon ? (
        <SimpleIconMark icon={icon} className="h-4 w-4" />
      ) : (
        <span className="font-sans text-[8px] font-bold tracking-tight text-contrast-700">{name}</span>
      )}
    </span>
  );
}

/** The icon for one technology: its brand mark when known, otherwise a generic symbol. */
export function TechIcon({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const brand = technologyBrands[name];
  if (brand) return <SimpleIconMark icon={brand} className={className} />;
  const Symbol = technologySymbols[name] ?? Code2;
  return <Symbol aria-hidden="true" className={`${className} text-contrast-600`} />;
}

export function TechnologyStack({ items, tone = 'light' }: { items: string[]; tone?: 'light' | 'dark' }) {
  return (
    <div className="flex flex-wrap gap-1.5">
      {items.map((technology) => {
        const brand = technologyBrands[technology];
        const Symbol = technologySymbols[technology] ?? Code2;

        return (
          <span key={technology} className={`${tone === 'dark' ? 'tag-dark' : 'tag'} gap-1.5`}>
            {brand ? (
              <SimpleIconMark icon={brand} className="h-3.5 w-3.5 shrink-0" />
            ) : (
              <Symbol aria-hidden="true" className={`h-3.5 w-3.5 shrink-0 ${tone === 'dark' ? 'text-contrast-300' : 'text-contrast-600'}`} />
            )}
            {technology}
          </span>
        );
      })}
    </div>
  );
}

