export type ProjectPiece =
  | "king"
  | "queen"
  | "rook"
  | "bishop"
  | "knight"
  | "pawn";

export type ProjectCategory =
  | "AI Engineering"
  | "Machine Learning"
  | "Full-Stack"
  | "Backend"
  | "Research"
  | "Experiment";

export type ProjectStatus =
  | "Prototype"
  | "Demo"
  | "Research"
  | "In Development"
  | "Completed";

export type ProjectAccent = "gold" | "ivory" | "steel" | "crimson";

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  piece: ProjectPiece;
  coordinate: string;
  category: ProjectCategory[];
  status: ProjectStatus | null;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  architecture: string[];
  technologies: string[];
  machineLearning: string[];
  keyFeatures: string[];
  challenges: string[];
  lessons: string[];
  githubUrl: string;
  liveUrl: string;
  caseStudyUrl: string;
  boardPosition: [number, number, number];
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  accentMode: ProjectAccent;
};

export const PROJECTS_INTRO = {
  label: "02 // PROJECTS",
  title: "THE PROJECT BOARD",
  statement: [
    "EVERY PROJECT IS A POSITION.",
    "EVERY DECISION CHANGES THE BOARD.",
  ],
  supporting:
    "A selection of intelligent systems, machine-learning experiments and software products built to transform ideas into working solutions.",
  secondary: [
    "Different problems require different pieces.",
    "The strategy changes, but the objective remains the same: build something meaningful.",
  ],
} as const;

export const PROJECTS: Project[] = [
  {
    id: "codeproof",
    title: "CODEPROOF AI",
    shortTitle: "CODEPROOF",
    piece: "king",
    coordinate: "E1",
    category: ["AI Engineering", "Machine Learning", "Full-Stack"],
    status: "Demo",
    summary:
      "An intelligent coding assessment platform designed to evaluate code quality, correctness and the risk that a submitted solution was copied or generated without genuine understanding.",
    problem:
      "Students can submit working code without fully understanding how it works. Traditional checkers may confirm correctness, but they do not reveal the reasoning process behind the solution.",
    solution:
      "CodeProof combines code execution, behavioural signals and machine-learning-based risk analysis to produce a broader assessment of both technical correctness and likely authorship behaviour.",
    role:
      "Product concept, interface design, machine-learning logic, risk-scoring design and full-stack implementation.",
    architecture: [
      "Interactive code editor",
      "Submission analysis pipeline",
      "Code correctness checker",
      "Behavioural activity metrics",
      "Machine-learning risk score",
      "Combined evaluation result",
    ],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Python",
      "Machine Learning",
      "CodeMirror",
      "API Integration",
    ],
    machineLearning: [
      "Feature engineering",
      "Risk classification",
      "Behavioural signal analysis",
      "Weighted scoring",
      "Model-assisted evaluation",
    ],
    keyFeatures: [
      "Multi-language code editor",
      "Code-execution workflow",
      "Correctness evaluation",
      "Risk-score calculation",
      "Behaviour-based indicators",
      "Combined final assessment",
      "Demo assessment templates",
    ],
    challenges: [
      "Balancing correctness and authorship risk",
      "Designing understandable model outputs",
      "Avoiding misleading certainty",
      "Keeping the demo simple while preserving the product concept",
    ],
    lessons: [
      "AI-assisted evaluation should explain uncertainty rather than present risk as absolute proof.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [0.55, 0.12, 3.85],
    cameraPosition: [2.6, 4.3, 9.2],
    cameraTarget: [0.55, 0.8, 3.85],
    accentMode: "gold",
  },
  {
    id: "datarace",
    title: "DATARACE FEEDBACK CLASSIFIER",
    shortTitle: "DATARACE",
    piece: "queen",
    coordinate: "D1",
    category: ["Machine Learning", "Research", "AI Engineering"],
    status: "Research",
    summary:
      "A multilingual text-classification system created for categorising micromobility customer feedback into operational support classes.",
    problem:
      "Customer feedback can be short, noisy, multilingual and ambiguous. The system must distinguish between technical issues, customer-support requests and unrelated messages.",
    solution:
      "The project combines text preprocessing, TF-IDF representations, linear classifiers, multilingual modelling and handcrafted linguistic features to improve robust classification.",
    role:
      "Data analysis, feature engineering, model experimentation, validation strategy, ensemble design and error analysis.",
    architecture: [
      "Data inspection",
      "Text normalisation",
      "Multilingual feature extraction",
      "Class-imbalance analysis",
      "Model training",
      "Out-of-fold evaluation",
      "Prediction blending",
      "Submission generation",
    ],
    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "TF-IDF",
      "Linear Models",
      "Multilingual Transformers",
      "Jupyter",
    ],
    machineLearning: [
      "Text classification",
      "Character n-grams",
      "Word n-grams",
      "Class weighting",
      "Cross-validation",
      "Out-of-fold prediction",
      "Model ensembling",
      "Error analysis",
    ],
    keyFeatures: [
      "Multilingual input handling",
      "Sparse lexical modelling",
      "Handcrafted text signals",
      "Robust validation pipeline",
      "Model comparison",
      "Probability blending",
      "Competition-ready prediction pipeline",
    ],
    challenges: [
      "Short and ambiguous messages",
      "Class imbalance",
      "Noisy tags",
      "Multilingual vocabulary",
      "Public and private validation differences",
      "Limited GPU resources",
    ],
    lessons: [
      "Strong validation and careful error analysis often matter more than adding unnecessary model complexity.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [-0.55, 0.12, 3.85],
    cameraPosition: [-2.4, 4.5, 9.1],
    cameraTarget: [-0.55, 0.9, 3.85],
    accentMode: "ivory",
  },
  {
    id: "autohub",
    title: "AUTOHUB AI",
    shortTitle: "AUTOHUB",
    piece: "rook",
    coordinate: "A1",
    category: ["Full-Stack", "Machine Learning", "Backend"],
    status: "Prototype",
    summary:
      "A vehicle marketplace concept that combines listing management with AI-assisted market-price estimation.",
    problem:
      "Vehicle buyers and sellers often struggle to determine whether an advertised price is realistic when compared with similar listings.",
    solution:
      "AutoHub AI combines marketplace functionality with a price-estimation pipeline designed to analyse vehicle attributes and comparable market listings.",
    role:
      "Product architecture, backend design, marketplace workflow, machine-learning concept and user-interface implementation.",
    architecture: [
      "User authentication",
      "Vehicle listings",
      "Search and filtering",
      "Listing details",
      "Price-estimation request",
      "Comparable-market analysis",
      "Recommendation output",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "Django",
      "React",
      "TypeScript",
      "SQL",
      "Machine Learning",
      "REST API",
    ],
    machineLearning: [
      "Regression",
      "Feature preprocessing",
      "Market-data analysis",
      "Comparable-item modelling",
      "Price estimation",
      "Prediction confidence",
    ],
    keyFeatures: [
      "Vehicle-listing workflow",
      "Search and filtering",
      "Structured vehicle attributes",
      "AI-assisted price recommendation",
      "Backend API architecture",
      "Responsive marketplace interface",
    ],
    challenges: [
      "Collecting consistent market data",
      "Handling missing vehicle attributes",
      "Avoiding unrealistic price certainty",
      "Connecting model output with a usable marketplace flow",
    ],
    lessons: [
      "Prediction quality depends not only on the model, but also on data consistency, market coverage and clear communication of uncertainty.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [-3.85, 0.12, 3.85],
    cameraPosition: [-4.3, 4.5, 9.6],
    cameraTarget: [-3.4, 0.7, 3.7],
    accentMode: "steel",
  },
  {
    id: "bilikbot",
    title: "BILIKBOT",
    shortTitle: "BILIKBOT",
    piece: "bishop",
    coordinate: "C1",
    category: ["AI Engineering", "Backend", "Full-Stack"],
    status: "Prototype",
    summary:
      "An intelligent learning platform concept that combines assessments, personalised roadmaps and conversational guidance.",
    problem:
      "Learners often receive generic content without a clear understanding of their current level, weaknesses or next learning step.",
    solution:
      "BilikBot structures the learning process around assessment results, recommended roadmaps and an AI-supported assistant.",
    role:
      "Backend architecture, assessment workflow, roadmap logic, API design and assistant integration.",
    architecture: [
      "User authentication",
      "Assessment endpoints",
      "Learning-level analysis",
      "Roadmap generation",
      "Chat assistant",
      "Progress structure",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "REST API",
      "AI Integration",
      "SQL",
      "Authentication",
    ],
    machineLearning: [
      "Personalisation",
      "Recommendation logic",
      "Conversational assistance",
      "Assessment-based routing",
    ],
    keyFeatures: [
      "User profiles",
      "Assessments",
      "Personalised learning roadmaps",
      "Assistant interaction",
      "Structured backend endpoints",
      "Progress-oriented learning flow",
    ],
    challenges: [
      "Turning assessment results into useful recommendations",
      "Maintaining consistent user context",
      "Designing a clear learning journey",
      "Separating deterministic learning logic from AI-generated guidance",
    ],
    lessons: [
      "An educational assistant becomes more useful when it understands where the learner is and what the learner should do next.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [-1.65, 0.12, 3.85],
    cameraPosition: [-1.8, 4.3, 9],
    cameraTarget: [-1.65, 0.85, 3.85],
    accentMode: "ivory",
  },
  {
    id: "ai-assistant",
    title: "AI ASSISTANT INTEGRATION",
    shortTitle: "AI ASSISTANT",
    piece: "knight",
    coordinate: "G1",
    category: ["AI Engineering", "Backend", "Full-Stack"],
    status: "In Development",
    summary:
      "An AI assistant integrated into an existing application backend to support contextual conversations and intelligent user interactions.",
    problem:
      "Adding an AI assistant to an existing application requires more than a chat interface. The assistant must connect safely to backend settings, application context and reliable error handling.",
    solution:
      "The integration creates a dedicated AI service layer, API endpoints, configuration handling and a frontend interaction flow that remains separated from the core application logic.",
    role:
      "AI-service architecture, backend integration, API design, configuration handling and frontend interaction design.",
    architecture: [
      "AI client configuration",
      "Service abstraction",
      "Prompt and context handling",
      "Backend API endpoint",
      "Frontend chat integration",
      "Error and timeout handling",
    ],
    technologies: [
      "Python",
      "FastAPI",
      "OpenAI API",
      "React",
      "TypeScript",
      "Environment Configuration",
      "REST API",
    ],
    machineLearning: [
      "Prompt construction",
      "Context management",
      "Service abstraction",
      "Model-response handling",
      "Reliability controls",
    ],
    keyFeatures: [
      "Dedicated AI service module",
      "Environment-based configuration",
      "Backend endpoint",
      "Frontend assistant panel",
      "Error handling",
      "Timeout and retry configuration",
    ],
    challenges: [
      "Keeping API keys secure",
      "Separating AI logic from application logic",
      "Managing incomplete model responses",
      "Handling timeouts and service errors",
      "Maintaining predictable user experience",
    ],
    lessons: [
      "A reliable AI integration needs clear service boundaries, controlled context and graceful failure behaviour.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [2.75, 0.12, 3.85],
    cameraPosition: [3.6, 4.2, 9.2],
    cameraTarget: [2.75, 0.8, 3.85],
    accentMode: "steel",
  },
  {
    id: "lab-experiments",
    title: "LAB EXPERIMENTS",
    shortTitle: "LAB ARCHIVE",
    piece: "pawn",
    coordinate: "B2 / D2 / F2",
    category: ["Experiment", "Research"],
    status: null,
    summary:
      "Smaller prototypes, learning projects and technical experiments used to test ideas before they become larger systems.",
    problem:
      "Early technical ideas need a contained place where assumptions can be tested before they grow into larger product systems.",
    solution:
      "The lab archive groups focused experiments across data visualisation, classification, backend architecture, integrations, interfaces, automation and computer science.",
    role:
      "Exploration, implementation, comparison and documentation of technical approaches.",
    architecture: [
      "Data visualisation",
      "Classification experiments",
      "Backend prototypes",
      "API integrations",
      "UI experiments",
      "Automation concepts",
      "Computer-science exercises",
    ],
    technologies: [],
    machineLearning: [],
    keyFeatures: [
      "Small testable scopes",
      "Modular prototypes",
      "Documented learning",
      "Expandable central archive",
    ],
    challenges: [
      "Keeping experiments focused",
      "Separating useful findings from unnecessary complexity",
    ],
    lessons: [
      "Small prototypes create evidence that can guide the architecture of larger systems.",
    ],
    githubUrl: "",
    liveUrl: "",
    caseStudyUrl: "",
    boardPosition: [-0.55, 0.12, 2.75],
    cameraPosition: [0, 5.2, 10],
    cameraTarget: [-0.55, 0.5, 2.75],
    accentMode: "crimson",
  },
];

export const PROJECT_FILTERS = [
  "ALL",
  "AI ENGINEERING",
  "MACHINE LEARNING",
  "FULL-STACK",
  "BACKEND",
  "RESEARCH",
  "EXPERIMENTS",
] as const;

export type ProjectFilter = (typeof PROJECT_FILTERS)[number];

export const SKILLS_TRANSITION = {
  label: "BEYOND THE PIECES",
  statement: [
    "A PROJECT SHOWS THE RESULT.",
    "THE SYSTEM BEHIND IT REVEALS THE SKILL.",
  ],
  supporting:
    "The next structure breaks each system into the tools, technologies and ideas that made it possible.",
  action: "DECODE THE SYSTEM",
} as const;

export function projectMatchesFilter(
  project: Project,
  filter: ProjectFilter,
) {
  if (filter === "ALL") return true;
  const categoryByFilter: Record<
    Exclude<ProjectFilter, "ALL">,
    ProjectCategory
  > = {
    "AI ENGINEERING": "AI Engineering",
    "MACHINE LEARNING": "Machine Learning",
    "FULL-STACK": "Full-Stack",
    BACKEND: "Backend",
    RESEARCH: "Research",
    EXPERIMENTS: "Experiment",
  };
  return project.category.includes(categoryByFilter[filter]);
}
