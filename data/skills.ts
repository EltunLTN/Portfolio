export type SkillDomainId =
  | "ai-engineering"
  | "machine-learning"
  | "backend"
  | "frontend"
  | "data"
  | "tools";

export type SkillExperienceLabel =
  | "Core Tool"
  | "Used in Projects"
  | "Current Focus"
  | "Applied Concept"
  | "Experimental"
  | "Learning";

export type Skill = {
  id: string;
  name: string;
  shortName: string;
  domain: SkillDomainId;
  experienceLabel: SkillExperienceLabel;
  summary: string;
  usedFor: string[];
  relatedProjects: string[];
  relatedSkills: string[];
  modulePosition: [number, number];
  documentationUrl?: string;
  isOptional?: boolean;
};

export type SkillDomain = {
  id: SkillDomainId;
  faceCode: string;
  title: string;
  shortTitle: string;
  description: string;
  accent: string;
  secondaryAccent: string;
  cubeRotation: [number, number, number];
  cubeSkillIds: string[];
  skills: Skill[];
};

export type SkillWorkflow = {
  id: string;
  index: string;
  title: string;
  steps: string[];
  description: string;
  relatedProject: string;
};

type SkillSeed = Omit<Skill, "domain" | "modulePosition">;

const positions: [number, number][] = [
  [-1, 1],
  [0, 1],
  [1, 1],
  [-1, 0],
  [0, 0],
  [1, 0],
  [-1, -1],
  [0, -1],
  [1, -1],
];

function createSkills(domain: SkillDomainId, seeds: SkillSeed[]): Skill[] {
  return seeds.map((seed, index) => ({
    ...seed,
    domain,
    modulePosition: positions[index % positions.length],
  }));
}

const aiSkills = createSkills("ai-engineering", [
  {
    id: "openai-api",
    name: "OpenAI API",
    shortName: "OPENAI",
    experienceLabel: "Used in Projects",
    summary:
      "A model interface explored for adding structured language intelligence to application workflows.",
    usedFor: ["Assistant responses", "Structured model output"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: [
      "ai-service-architecture",
      "prompt-construction",
      "structured-outputs",
      "fastapi",
    ],
  },
  {
    id: "ai-service-architecture",
    name: "AI service architecture",
    shortName: "AI LAYER",
    experienceLabel: "Current Focus",
    summary:
      "A service boundary that keeps model calls, configuration and failure handling separate from product logic.",
    usedFor: ["Service abstraction", "Maintainable AI integration"],
    relatedProjects: ["AI Assistant Integration", "BilikBot", "AutoHub AI"],
    relatedSkills: [
      "openai-api",
      "service-layer-architecture",
      "environment-configuration",
      "error-timeout-handling",
    ],
  },
  {
    id: "prompt-construction",
    name: "Prompt construction",
    shortName: "PROMPT",
    experienceLabel: "Applied Concept",
    summary:
      "Designing precise instructions and response constraints for useful model-assisted behaviour.",
    usedFor: ["Instruction design", "Output constraints"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: [
      "context-management",
      "structured-outputs",
      "model-response-handling",
    ],
  },
  {
    id: "context-management",
    name: "Context management",
    shortName: "CONTEXT",
    experienceLabel: "Current Focus",
    summary:
      "Selecting and organising application context so model responses remain relevant and controlled.",
    usedFor: ["Conversation state", "Relevant request context"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: [
      "prompt-construction",
      "model-response-handling",
      "state-management",
    ],
  },
  {
    id: "model-response-handling",
    name: "Model response handling",
    shortName: "RESPONSE",
    experienceLabel: "Used in Projects",
    summary:
      "Validating model responses before they become part of a user-facing product flow.",
    usedFor: ["Response parsing", "Graceful failure states"],
    relatedProjects: ["AI Assistant Integration"],
    relatedSkills: [
      "structured-outputs",
      "error-timeout-handling",
      "data-validation",
    ],
  },
  {
    id: "structured-outputs",
    name: "Structured outputs",
    shortName: "STRUCT",
    experienceLabel: "Current Focus",
    summary:
      "Constraining generated responses into predictable shapes that application code can safely consume.",
    usedFor: ["Typed response data", "Reliable UI rendering"],
    relatedProjects: ["AI Assistant Integration", "CodeProof AI"],
    relatedSkills: [
      "openai-api",
      "model-response-handling",
      "data-validation",
      "typescript",
    ],
  },
  {
    id: "error-timeout-handling",
    name: "Error and timeout handling",
    shortName: "RECOVERY",
    experienceLabel: "Used in Projects",
    summary:
      "Designing safe product behaviour when an intelligent service is slow, unavailable or incomplete.",
    usedFor: ["Timeout boundaries", "Fallback responses"],
    relatedProjects: ["AI Assistant Integration"],
    relatedSkills: [
      "error-handling",
      "async-request-handling",
      "model-response-handling",
    ],
  },
  {
    id: "ai-product-design",
    name: "AI-assisted product design",
    shortName: "AI PRODUCT",
    experienceLabel: "Experimental",
    summary:
      "Exploring where model-assisted behaviour creates real product value without hiding uncertainty.",
    usedFor: ["Feature framing", "Human-readable uncertainty"],
    relatedProjects: ["CodeProof AI", "AutoHub AI", "BilikBot"],
    relatedSkills: [
      "risk-scoring",
      "accessible-interaction",
      "ai-service-architecture",
    ],
  },
]);

const machineLearningSkills = createSkills("machine-learning", [
  {
    id: "python",
    name: "Python",
    shortName: "PYTHON",
    experienceLabel: "Core Tool",
    summary:
      "The primary language used across modelling, data inspection and backend experiments.",
    usedFor: ["Model pipelines", "Backend services"],
    relatedProjects: [
      "DataRace Feedback Classifier",
      "CodeProof AI",
      "AutoHub AI",
      "BilikBot",
    ],
    relatedSkills: ["scikit-learn", "pandas", "numpy", "fastapi"],
  },
  {
    id: "scikit-learn",
    name: "scikit-learn",
    shortName: "SKLEARN",
    experienceLabel: "Used in Projects",
    summary:
      "A practical machine-learning toolkit used for feature pipelines, linear models and evaluation.",
    usedFor: ["Model training", "Pipeline evaluation"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: [
      "python",
      "tf-idf",
      "cross-validation",
      "model-ensembling",
    ],
  },
  {
    id: "text-classification",
    name: "Text classification",
    shortName: "TEXT CLS",
    experienceLabel: "Used in Projects",
    summary:
      "Assigning noisy and multilingual text to useful operational categories.",
    usedFor: ["Feedback routing", "Message categorisation"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "tf-idf",
      "character-ngrams",
      "word-ngrams",
      "multilingual-modelling",
    ],
  },
  {
    id: "regression",
    name: "Regression",
    shortName: "REGRESS",
    experienceLabel: "Applied Concept",
    summary:
      "Estimating continuous values from structured features while communicating uncertainty.",
    usedFor: ["Price estimation", "Comparable-item modelling"],
    relatedProjects: ["AutoHub AI"],
    relatedSkills: [
      "feature-engineering",
      "cross-validation",
      "prediction-analysis",
    ],
  },
  {
    id: "feature-engineering",
    name: "Feature engineering",
    shortName: "FEATURE",
    experienceLabel: "Used in Projects",
    summary:
      "Transforming raw signals into representations that make model decisions more useful.",
    usedFor: ["Behavioural signals", "Structured predictors"],
    relatedProjects: [
      "CodeProof AI",
      "DataRace Feedback Classifier",
      "AutoHub AI",
    ],
    relatedSkills: [
      "feature-inspection",
      "risk-scoring",
      "data-cleaning",
      "model-comparison",
    ],
  },
  {
    id: "tf-idf",
    name: "TF-IDF",
    shortName: "TF-IDF",
    experienceLabel: "Used in Projects",
    summary:
      "A sparse lexical representation used to make text patterns measurable for linear models.",
    usedFor: ["Text features", "Sparse model input"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "text-classification",
      "character-ngrams",
      "word-ngrams",
      "scikit-learn",
    ],
  },
  {
    id: "character-ngrams",
    name: "Character n-grams",
    shortName: "CHAR N",
    experienceLabel: "Used in Projects",
    summary:
      "Character-level features that remain useful across misspellings, short messages and languages.",
    usedFor: ["Noisy text", "Multilingual lexical signals"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: ["tf-idf", "word-ngrams", "multilingual-modelling"],
  },
  {
    id: "word-ngrams",
    name: "Word n-grams",
    shortName: "WORD N",
    experienceLabel: "Used in Projects",
    summary:
      "Local word-pattern features used to preserve phrase-level meaning in sparse models.",
    usedFor: ["Phrase features", "Text classification"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: ["tf-idf", "character-ngrams", "text-classification"],
  },
  {
    id: "cross-validation",
    name: "Cross-validation",
    shortName: "CROSS VAL",
    experienceLabel: "Core Tool",
    summary:
      "A repeatable validation structure used to test whether model behaviour generalises.",
    usedFor: ["Robust evaluation", "Model comparison"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: [
      "out-of-fold-evaluation",
      "validation-design",
      "model-comparison",
    ],
  },
  {
    id: "out-of-fold-evaluation",
    name: "Out-of-fold evaluation",
    shortName: "OOF",
    experienceLabel: "Used in Projects",
    summary:
      "Generating validation predictions without training a model on the row being evaluated.",
    usedFor: ["Honest validation", "Ensemble inputs"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "cross-validation",
      "model-ensembling",
      "prediction-analysis",
    ],
  },
  {
    id: "class-weighting",
    name: "Class weighting",
    shortName: "WEIGHTS",
    experienceLabel: "Applied Concept",
    summary:
      "Adjusting model attention when important classes appear at unequal frequencies.",
    usedFor: ["Imbalanced data", "Minority-class sensitivity"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "class-distribution-analysis",
      "text-classification",
      "confusion-analysis",
    ],
  },
  {
    id: "model-ensembling",
    name: "Model ensembling",
    shortName: "ENSEMBLE",
    experienceLabel: "Used in Projects",
    summary:
      "Combining complementary predictions to produce a more stable final decision.",
    usedFor: ["Probability blending", "Model diversity"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "out-of-fold-evaluation",
      "model-comparison",
      "prediction-analysis",
    ],
  },
  {
    id: "error-analysis",
    name: "Error analysis",
    shortName: "ERRORS",
    experienceLabel: "Core Tool",
    summary:
      "Inspecting incorrect predictions to find data, feature and validation weaknesses.",
    usedFor: ["Failure discovery", "Iteration priorities"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: [
      "confusion-analysis",
      "prediction-analysis",
      "feature-inspection",
    ],
  },
  {
    id: "risk-scoring",
    name: "Risk scoring",
    shortName: "RISK",
    experienceLabel: "Experimental",
    summary:
      "Combining behavioural signals into an explainable estimate rather than an absolute claim.",
    usedFor: ["Assessment support", "Uncertainty-aware evaluation"],
    relatedProjects: ["CodeProof AI"],
    relatedSkills: [
      "feature-engineering",
      "model-response-handling",
      "prediction-analysis",
    ],
  },
  {
    id: "multilingual-modelling",
    name: "Multilingual modelling",
    shortName: "MULTI",
    experienceLabel: "Current Focus",
    summary:
      "Designing text features and validation choices that remain useful across several languages.",
    usedFor: ["Multilingual feedback", "Cross-language robustness"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "character-ngrams",
      "text-classification",
      "data-cleaning",
    ],
  },
]);

const backendSkills = createSkills("backend", [
  {
    id: "fastapi",
    name: "FastAPI",
    shortName: "FASTAPI",
    experienceLabel: "Used in Projects",
    summary:
      "A Python framework used to build typed, structured and efficient API layers.",
    usedFor: ["Backend endpoints", "AI service integration"],
    relatedProjects: ["BilikBot", "AI Assistant Integration", "AutoHub AI"],
    relatedSkills: [
      "python",
      "rest-api-design",
      "data-validation",
      "environment-configuration",
      "openai-api",
    ],
  },
  {
    id: "django",
    name: "Django",
    shortName: "DJANGO",
    experienceLabel: "Used in Projects",
    summary:
      "A structured Python web framework explored for data-rich application backends.",
    usedFor: ["Application structure", "Marketplace services"],
    relatedProjects: ["AutoHub AI"],
    relatedSkills: ["python-backend", "authentication-workflows", "sql"],
  },
  {
    id: "python-backend",
    name: "Python backend development",
    shortName: "PY BACK",
    experienceLabel: "Core Tool",
    summary:
      "Building service logic, request boundaries and application behaviour with Python.",
    usedFor: ["Business logic", "API services"],
    relatedProjects: ["BilikBot", "AI Assistant Integration", "AutoHub AI"],
    relatedSkills: ["python", "fastapi", "django", "service-layer-architecture"],
  },
  {
    id: "rest-api-design",
    name: "REST API design",
    shortName: "REST",
    experienceLabel: "Used in Projects",
    summary:
      "Designing clear resource and action boundaries between interfaces and services.",
    usedFor: ["Frontend integration", "Service contracts"],
    relatedProjects: ["BilikBot", "AI Assistant Integration", "AutoHub AI"],
    relatedSkills: ["fastapi", "data-validation", "api-integration"],
  },
  {
    id: "authentication-workflows",
    name: "Authentication workflows",
    shortName: "AUTH",
    experienceLabel: "Used in Projects",
    summary:
      "Structuring sign-in and identity-aware application paths around explicit access boundaries.",
    usedFor: ["User sessions", "Protected workflows"],
    relatedProjects: ["BilikBot", "AutoHub AI"],
    relatedSkills: ["django", "application-settings", "environment-configuration"],
  },
  {
    id: "service-layer-architecture",
    name: "Service-layer architecture",
    shortName: "SERVICE",
    experienceLabel: "Current Focus",
    summary:
      "Separating integration logic from routes so application behaviour remains testable and maintainable.",
    usedFor: ["AI abstraction", "Business-service boundaries"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: [
      "ai-service-architecture",
      "rest-api-design",
      "error-handling",
    ],
  },
  {
    id: "environment-configuration",
    name: "Environment configuration",
    shortName: "ENV",
    experienceLabel: "Used in Projects",
    summary:
      "Keeping runtime configuration separate from source code and application logic.",
    usedFor: ["Service settings", "Secret-aware configuration"],
    relatedProjects: ["AI Assistant Integration", "BilikBot", "AutoHub AI"],
    relatedSkills: [
      "environment-variables",
      "application-settings",
      "ai-service-architecture",
    ],
  },
  {
    id: "error-handling",
    name: "Error handling",
    shortName: "ERROR",
    experienceLabel: "Core Tool",
    summary:
      "Making service failures explicit, recoverable and understandable to consuming interfaces.",
    usedFor: ["API responses", "Recovery paths"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: [
      "error-timeout-handling",
      "data-validation",
      "async-request-handling",
    ],
  },
  {
    id: "data-validation",
    name: "Data validation",
    shortName: "VALIDATE",
    experienceLabel: "Used in Projects",
    summary:
      "Checking incoming and outgoing structures before they cross a service boundary.",
    usedFor: ["Request schemas", "Reliable API contracts"],
    relatedProjects: ["AutoHub AI", "BilikBot", "AI Assistant Integration"],
    relatedSkills: ["fastapi", "structured-outputs", "rest-api-design"],
  },
  {
    id: "application-settings",
    name: "Application settings",
    shortName: "SETTINGS",
    experienceLabel: "Applied Concept",
    summary:
      "Organising environment-specific behaviour through explicit application configuration.",
    usedFor: ["Runtime modes", "Service configuration"],
    relatedProjects: ["AI Assistant Integration", "BilikBot"],
    relatedSkills: ["environment-configuration", "environment-variables"],
  },
  {
    id: "async-request-handling",
    name: "Async request handling",
    shortName: "ASYNC",
    experienceLabel: "Applied Concept",
    summary:
      "Coordinating non-blocking service calls while preserving clear timeout and error states.",
    usedFor: ["AI requests", "Responsive service endpoints"],
    relatedProjects: ["AI Assistant Integration"],
    relatedSkills: [
      "fastapi",
      "error-timeout-handling",
      "error-handling",
    ],
  },
]);

const frontendSkills = createSkills("frontend", [
  {
    id: "react",
    name: "React",
    shortName: "REACT",
    experienceLabel: "Core Tool",
    summary:
      "A component model used to build interactive product interfaces from reusable behaviour.",
    usedFor: ["Interface composition", "Interactive application state"],
    relatedProjects: ["CodeProof AI", "AutoHub AI", "AI Assistant Integration"],
    relatedSkills: ["nextjs", "typescript", "state-management", "api-integration"],
  },
  {
    id: "nextjs",
    name: "Next.js",
    shortName: "NEXT",
    experienceLabel: "Core Tool",
    summary:
      "A React framework used to structure application routes, rendering and product delivery.",
    usedFor: ["Application architecture", "Portfolio experience"],
    relatedProjects: ["CodeProof AI", "Interactive portfolio experience"],
    relatedSkills: ["react", "typescript", "component-architecture"],
  },
  {
    id: "typescript",
    name: "TypeScript",
    shortName: "TS",
    experienceLabel: "Core Tool",
    summary:
      "A typed JavaScript layer used to make component and service contracts explicit.",
    usedFor: ["Typed interfaces", "Safer refactoring"],
    relatedProjects: [
      "CodeProof AI",
      "AutoHub AI",
      "Interactive portfolio experience",
    ],
    relatedSkills: ["javascript", "react", "nextjs", "structured-outputs"],
  },
  {
    id: "javascript",
    name: "JavaScript",
    shortName: "JS",
    experienceLabel: "Core Tool",
    summary:
      "The runtime language behind browser interaction, state and application behaviour.",
    usedFor: ["Browser logic", "Interactive interfaces"],
    relatedProjects: ["CodeProof AI", "Interactive portfolio experience"],
    relatedSkills: ["typescript", "react", "gsap"],
  },
  {
    id: "tailwind-css",
    name: "Tailwind CSS",
    shortName: "TAILWIND",
    experienceLabel: "Used in Projects",
    summary:
      "A utility-driven styling system used where rapid, consistent interface composition is useful.",
    usedFor: ["Responsive styling", "Design-system utilities"],
    relatedProjects: ["CodeProof AI", "AutoHub AI"],
    relatedSkills: ["responsive-design", "component-architecture"],
  },
  {
    id: "responsive-design",
    name: "Responsive design",
    shortName: "RESPONSIVE",
    experienceLabel: "Core Tool",
    summary:
      "Adapting content, interaction and spatial hierarchy across viewport and input modes.",
    usedFor: ["Mobile interfaces", "Fluid layouts"],
    relatedProjects: ["Interactive portfolio experience", "AutoHub AI"],
    relatedSkills: ["accessible-interaction", "component-architecture"],
  },
  {
    id: "component-architecture",
    name: "Component architecture",
    shortName: "COMPONENT",
    experienceLabel: "Core Tool",
    summary:
      "Separating interface responsibilities into reusable, testable and understandable components.",
    usedFor: ["Design systems", "Feature composition"],
    relatedProjects: ["CodeProof AI", "Interactive portfolio experience"],
    relatedSkills: ["react", "typescript", "state-management"],
  },
  {
    id: "state-management",
    name: "State management",
    shortName: "STATE",
    experienceLabel: "Used in Projects",
    summary:
      "Coordinating interface state so selections, filters and asynchronous data remain predictable.",
    usedFor: ["Selection flows", "Async interface state"],
    relatedProjects: ["CodeProof AI", "AI Assistant Integration"],
    relatedSkills: ["react", "context-management", "api-integration"],
  },
  {
    id: "api-integration",
    name: "API integration",
    shortName: "API LINK",
    experienceLabel: "Used in Projects",
    summary:
      "Connecting interface actions to service contracts with explicit loading and error behaviour.",
    usedFor: ["Frontend-service communication", "Data-driven interfaces"],
    relatedProjects: ["AI Assistant Integration", "AutoHub AI", "BilikBot"],
    relatedSkills: ["rest-api-design", "error-handling", "state-management"],
  },
  {
    id: "codemirror",
    name: "CodeMirror",
    shortName: "EDITOR",
    experienceLabel: "Used in Projects",
    summary:
      "An embeddable code editor used to create an interactive assessment surface.",
    usedFor: ["Code input", "Editor activity signals"],
    relatedProjects: ["CodeProof AI"],
    relatedSkills: ["react", "javascript", "accessible-interaction"],
  },
  {
    id: "threejs",
    name: "Three.js",
    shortName: "THREE",
    experienceLabel: "Used in Projects",
    summary:
      "A browser 3D engine used to construct controlled spatial product experiences.",
    usedFor: ["3D scenes", "Geometry and materials"],
    relatedProjects: ["Interactive portfolio experience"],
    relatedSkills: ["react-three-fiber", "gsap", "typescript"],
  },
  {
    id: "react-three-fiber",
    name: "React Three Fiber",
    shortName: "R3F",
    experienceLabel: "Used in Projects",
    summary:
      "A React renderer used to compose Three.js scenes with component-based state and lifecycle control.",
    usedFor: ["Interactive 3D components", "Scene lifecycle"],
    relatedProjects: ["Interactive portfolio experience"],
    relatedSkills: ["react", "threejs", "typescript", "gsap"],
  },
  {
    id: "gsap",
    name: "GSAP",
    shortName: "GSAP",
    experienceLabel: "Used in Projects",
    summary:
      "A timeline and motion system used for deliberate, scroll-aware transitions.",
    usedFor: ["Scroll narratives", "Mechanical transitions"],
    relatedProjects: ["Interactive portfolio experience"],
    relatedSkills: ["threejs", "react-three-fiber", "framer-motion"],
  },
  {
    id: "framer-motion",
    name: "Framer Motion",
    shortName: "MOTION",
    experienceLabel: "Used in Projects",
    summary:
      "A React motion layer used for component entry, state transitions and presence.",
    usedFor: ["Interface transitions", "Stateful motion"],
    relatedProjects: ["Interactive portfolio experience", "CodeProof AI"],
    relatedSkills: ["react", "gsap", "accessible-interaction"],
  },
  {
    id: "accessible-interaction",
    name: "Accessible interaction",
    shortName: "A11Y",
    experienceLabel: "Current Focus",
    summary:
      "Designing equivalent keyboard, touch and semantic paths for interactive interfaces.",
    usedFor: ["Keyboard access", "HTML alternatives to canvas"],
    relatedProjects: ["Interactive portfolio experience", "CodeProof AI"],
    relatedSkills: [
      "responsive-design",
      "component-architecture",
      "codemirror",
    ],
  },
]);

const dataSkills = createSkills("data", [
  {
    id: "pandas",
    name: "Pandas",
    shortName: "PANDAS",
    experienceLabel: "Core Tool",
    summary:
      "A Python data toolkit used for inspection, cleaning, feature construction and analysis.",
    usedFor: ["Tabular analysis", "Feature preparation"],
    relatedProjects: ["DataRace Feedback Classifier", "AutoHub AI"],
    relatedSkills: ["python", "numpy", "data-cleaning"],
  },
  {
    id: "numpy",
    name: "NumPy",
    shortName: "NUMPY",
    experienceLabel: "Core Tool",
    summary:
      "An array toolkit used for numerical transformations and model-ready data structures.",
    usedFor: ["Numerical operations", "Prediction arrays"],
    relatedProjects: ["DataRace Feedback Classifier", "AutoHub AI"],
    relatedSkills: ["python", "pandas", "prediction-analysis"],
  },
  {
    id: "data-cleaning",
    name: "Data cleaning",
    shortName: "CLEAN",
    experienceLabel: "Core Tool",
    summary:
      "Finding and correcting inconsistent, missing or noisy values before modelling.",
    usedFor: ["Input consistency", "Noise reduction"],
    relatedProjects: ["DataRace Feedback Classifier", "AutoHub AI"],
    relatedSkills: ["pandas", "feature-inspection", "data-validation"],
  },
  {
    id: "exploratory-data-analysis",
    name: "Exploratory data analysis",
    shortName: "EDA",
    experienceLabel: "Core Tool",
    summary:
      "Inspecting distributions, relationships and anomalies before choosing a modelling path.",
    usedFor: ["Assumption testing", "Data understanding"],
    relatedProjects: ["DataRace Feedback Classifier", "AutoHub AI"],
    relatedSkills: [
      "feature-inspection",
      "class-distribution-analysis",
      "data-visualisation",
    ],
  },
  {
    id: "feature-inspection",
    name: "Feature inspection",
    shortName: "INSPECT",
    experienceLabel: "Used in Projects",
    summary:
      "Reviewing the behaviour and usefulness of individual model inputs.",
    usedFor: ["Feature quality", "Leakage checks"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: ["feature-engineering", "error-analysis"],
  },
  {
    id: "class-distribution-analysis",
    name: "Class-distribution analysis",
    shortName: "BALANCE",
    experienceLabel: "Used in Projects",
    summary:
      "Measuring label frequency so evaluation and training choices reflect imbalance.",
    usedFor: ["Imbalance discovery", "Validation planning"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: ["class-weighting", "validation-design", "confusion-analysis"],
  },
  {
    id: "validation-design",
    name: "Validation design",
    shortName: "VALIDATE",
    experienceLabel: "Core Tool",
    summary:
      "Choosing evaluation splits and metrics that reflect how a model will actually be used.",
    usedFor: ["Reliable experiments", "Generalisation checks"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: [
      "cross-validation",
      "out-of-fold-evaluation",
      "model-comparison",
    ],
  },
  {
    id: "experiment-tracking",
    name: "Experiment tracking",
    shortName: "TRACK",
    experienceLabel: "Learning",
    summary:
      "Recording hypotheses, configurations and outcomes so experiments remain comparable.",
    usedFor: ["Reproducible notes", "Iteration history"],
    relatedProjects: ["DataRace Feedback Classifier", "Lab Experiments"],
    relatedSkills: ["model-comparison", "technical-documentation"],
  },
  {
    id: "prediction-analysis",
    name: "Prediction analysis",
    shortName: "PREDICT",
    experienceLabel: "Used in Projects",
    summary:
      "Inspecting predicted values and probabilities to understand model confidence and failure.",
    usedFor: ["Threshold review", "Probability inspection"],
    relatedProjects: ["DataRace Feedback Classifier", "CodeProof AI"],
    relatedSkills: [
      "error-analysis",
      "confusion-analysis",
      "model-ensembling",
    ],
  },
  {
    id: "confusion-analysis",
    name: "Confusion analysis",
    shortName: "CONFUSE",
    experienceLabel: "Applied Concept",
    summary:
      "Studying which classes a model confuses to reveal systematic decision boundaries.",
    usedFor: ["Class-level errors", "Feature priorities"],
    relatedProjects: ["DataRace Feedback Classifier"],
    relatedSkills: [
      "error-analysis",
      "class-distribution-analysis",
      "prediction-analysis",
    ],
  },
  {
    id: "model-comparison",
    name: "Model comparison",
    shortName: "COMPARE",
    experienceLabel: "Core Tool",
    summary:
      "Comparing approaches under the same validation structure before choosing complexity.",
    usedFor: ["Baseline selection", "Architecture trade-offs"],
    relatedProjects: ["DataRace Feedback Classifier", "AutoHub AI"],
    relatedSkills: [
      "cross-validation",
      "experiment-tracking",
      "prediction-analysis",
    ],
  },
  {
    id: "data-visualisation",
    name: "Data visualisation",
    shortName: "VISUAL",
    experienceLabel: "Used in Projects",
    summary:
      "Using charts to reveal structure, imbalance, model behaviour and experiment results.",
    usedFor: ["Distribution views", "Model diagnostics"],
    relatedProjects: ["DataRace Feedback Classifier", "Lab Experiments"],
    relatedSkills: ["pandas", "exploratory-data-analysis"],
  },
]);

const toolSkills = createSkills("tools", [
  {
    id: "git",
    name: "Git",
    shortName: "GIT",
    experienceLabel: "Core Tool",
    summary:
      "A version-control system used to record, compare and integrate source changes.",
    usedFor: ["Change history", "Branch-based development"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: ["github", "version-control", "deployment-workflows"],
  },
  {
    id: "github",
    name: "GitHub",
    shortName: "GITHUB",
    experienceLabel: "Used in Projects",
    summary:
      "A collaboration surface used to organise repositories and share source history.",
    usedFor: ["Repository hosting", "Change review"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: ["git", "technical-documentation", "version-control"],
  },
  {
    id: "sql",
    name: "SQL",
    shortName: "SQL",
    experienceLabel: "Used in Projects",
    summary:
      "A structured query language used to model and retrieve application data.",
    usedFor: ["Application records", "Marketplace data"],
    relatedProjects: ["AutoHub AI", "BilikBot"],
    relatedSkills: ["data-validation", "django", "project-structure"],
  },
  {
    id: "environment-variables",
    name: "Environment variables",
    shortName: "ENV VAR",
    experienceLabel: "Core Tool",
    summary:
      "A runtime configuration mechanism used to keep environment-specific values outside source.",
    usedFor: ["Service configuration", "Secret-aware settings"],
    relatedProjects: ["AI Assistant Integration", "BilikBot", "AutoHub AI"],
    relatedSkills: ["environment-configuration", "application-settings"],
  },
  {
    id: "package-management",
    name: "Package management",
    shortName: "PACKAGES",
    experienceLabel: "Core Tool",
    summary:
      "Managing declared dependencies and repeatable project installation across ecosystems.",
    usedFor: ["Dependency control", "Reproducible setup"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: ["build-debugging", "project-structure"],
  },
  {
    id: "build-debugging",
    name: "Build debugging",
    shortName: "BUILD",
    experienceLabel: "Used in Projects",
    summary:
      "Tracing compilation, typing and bundling failures back to concrete source causes.",
    usedFor: ["Production builds", "Dependency integration"],
    relatedProjects: ["Interactive portfolio experience", "CodeProof AI"],
    relatedSkills: [
      "package-management",
      "deployment-workflows",
      "typescript",
    ],
  },
  {
    id: "deployment-workflows",
    name: "Deployment workflows",
    shortName: "DEPLOY",
    experienceLabel: "Used in Projects",
    summary:
      "Moving a validated application revision from source to a hosted environment.",
    usedFor: ["Build packaging", "Release validation"],
    relatedProjects: ["Interactive portfolio experience"],
    relatedSkills: ["git", "build-debugging", "environment-variables"],
  },
  {
    id: "api-testing",
    name: "API testing",
    shortName: "API TEST",
    experienceLabel: "Used in Projects",
    summary:
      "Checking service contracts, validation paths and failure responses before interface integration.",
    usedFor: ["Endpoint verification", "Error-path checks"],
    relatedProjects: ["BilikBot", "AI Assistant Integration", "AutoHub AI"],
    relatedSkills: ["rest-api-design", "data-validation", "error-handling"],
  },
  {
    id: "version-control",
    name: "Version control",
    shortName: "VERSIONS",
    experienceLabel: "Core Tool",
    summary:
      "Using explicit source history to make change scope and recovery understandable.",
    usedFor: ["Safe iteration", "Release provenance"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: ["git", "github", "deployment-workflows"],
  },
  {
    id: "project-structure",
    name: "Project structure",
    shortName: "STRUCTURE",
    experienceLabel: "Core Tool",
    summary:
      "Organising code by responsibility so features and boundaries remain discoverable.",
    usedFor: ["Maintainable modules", "Clear ownership"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: [
      "component-architecture",
      "service-layer-architecture",
      "technical-documentation",
    ],
  },
  {
    id: "technical-documentation",
    name: "Technical documentation",
    shortName: "DOCS",
    experienceLabel: "Current Focus",
    summary:
      "Recording architecture, decisions and workflows so systems remain understandable.",
    usedFor: ["Implementation notes", "Project handoff"],
    relatedProjects: ["All portfolio projects"],
    relatedSkills: ["project-structure", "experiment-tracking", "github"],
  },
]);

export const SKILL_DOMAINS: SkillDomain[] = [
  {
    id: "ai-engineering",
    faceCode: "FACE // A",
    title: "AI ENGINEERING",
    shortTitle: "AI",
    description:
      "Building intelligent application layers that connect models, backend services, user context and reliable product behaviour.",
    accent: "#bd9652",
    secondaryAccent: "#d8cbae",
    cubeRotation: [-0.2, -0.42, 0.04],
    cubeSkillIds: aiSkills.map((skill) => skill.id),
    skills: aiSkills,
  },
  {
    id: "machine-learning",
    faceCode: "FACE // M",
    title: "MACHINE LEARNING",
    shortTitle: "ML",
    description:
      "Designing learning pipelines that transform raw data into patterns, predictions and understandable model-assisted decisions.",
    accent: "#62758f",
    secondaryAccent: "#c0c9d1",
    cubeRotation: [-0.16, 1.1, -0.04],
    cubeSkillIds: [
      "python",
      "scikit-learn",
      "text-classification",
      "regression",
      "feature-engineering",
      "tf-idf",
      "cross-validation",
      "model-ensembling",
      "multilingual-modelling",
    ],
    skills: machineLearningSkills,
  },
  {
    id: "backend",
    faceCode: "FACE // B",
    title: "BACKEND SYSTEMS",
    shortTitle: "BACKEND",
    description:
      "Creating structured application backends, APIs and service boundaries that keep intelligent features maintainable and reliable.",
    accent: "#70373b",
    secondaryAccent: "#9298a1",
    cubeRotation: [-0.14, -1.18, 0.02],
    cubeSkillIds: [
      "fastapi",
      "django",
      "python-backend",
      "rest-api-design",
      "authentication-workflows",
      "service-layer-architecture",
      "environment-configuration",
      "data-validation",
      "async-request-handling",
    ],
    skills: backendSkills,
  },
  {
    id: "frontend",
    faceCode: "FACE // F",
    title: "FRONTEND & INTERACTION",
    shortTitle: "FRONTEND",
    description:
      "Turning technical systems into clear, responsive and interactive interfaces that people can understand and use.",
    accent: "#70617f",
    secondaryAccent: "#c8c0ae",
    cubeRotation: [-0.14, 2.02, -0.03],
    cubeSkillIds: [
      "react",
      "nextjs",
      "typescript",
      "responsive-design",
      "api-integration",
      "threejs",
      "react-three-fiber",
      "gsap",
      "accessible-interaction",
    ],
    skills: frontendSkills,
  },
  {
    id: "data",
    faceCode: "FACE // D",
    title: "DATA & EXPERIMENTATION",
    shortTitle: "DATA",
    description:
      "Inspecting data, testing assumptions and designing experiments that reveal where a system succeeds, fails or needs improvement.",
    accent: "#386d70",
    secondaryAccent: "#a8c2c4",
    cubeRotation: [1.08, -0.52, 0.04],
    cubeSkillIds: [
      "pandas",
      "numpy",
      "data-cleaning",
      "exploratory-data-analysis",
      "feature-inspection",
      "validation-design",
      "prediction-analysis",
      "model-comparison",
      "data-visualisation",
    ],
    skills: dataSkills,
  },
  {
    id: "tools",
    faceCode: "FACE // T",
    title: "TOOLS & DELIVERY",
    shortTitle: "TOOLS",
    description:
      "Using practical development tools to organise code, test changes, integrate services and move projects from concept towards deployment.",
    accent: "#8a7043",
    secondaryAccent: "#a6a6a0",
    cubeRotation: [-1.12, 0.58, -0.04],
    cubeSkillIds: [
      "git",
      "github",
      "sql",
      "environment-variables",
      "package-management",
      "build-debugging",
      "deployment-workflows",
      "api-testing",
      "technical-documentation",
    ],
    skills: toolSkills,
  },
];

export const SKILLS = SKILL_DOMAINS.flatMap((domain) => domain.skills);

export const SKILL_WORKFLOWS: SkillWorkflow[] = [
  {
    id: "intelligent-application",
    index: "01",
    title: "INTELLIGENT APPLICATION",
    steps: [
      "React",
      "Next.js",
      "FastAPI",
      "AI Service Layer",
      "OpenAI API",
      "Structured Response",
    ],
    description:
      "A full interaction path from user interface to backend intelligence and back to a reliable user-facing response.",
    relatedProject: "AI ASSISTANT INTEGRATION",
  },
  {
    id: "text-classification",
    index: "02",
    title: "TEXT CLASSIFICATION",
    steps: [
      "Data Inspection",
      "Text Normalisation",
      "TF-IDF",
      "Linear Model",
      "Cross-Validation",
      "Probability Blending",
    ],
    description:
      "A practical machine-learning pipeline for multilingual and noisy text classification.",
    relatedProject: "DATARACE FEEDBACK CLASSIFIER",
  },
  {
    id: "intelligent-assessment",
    index: "03",
    title: "INTELLIGENT ASSESSMENT",
    steps: [
      "Code Editor",
      "Activity Signals",
      "Correctness Checker",
      "Feature Engineering",
      "Risk Model",
      "Combined Evaluation",
    ],
    description:
      "A system that combines deterministic checking with model-assisted behavioural risk estimation.",
    relatedProject: "CODEPROOF AI",
  },
  {
    id: "ai-marketplace",
    index: "04",
    title: "AI-ASSISTED MARKETPLACE",
    steps: [
      "Structured Listings",
      "Data Validation",
      "Comparable Features",
      "Regression Model",
      "Price Estimate",
      "User Recommendation",
    ],
    description:
      "A product workflow connecting marketplace data with an explainable price-estimation concept.",
    relatedProject: "AUTOHUB AI",
  },
];

export const SKILLS_INTRO = {
  label: "03 // SKILLS",
  title: "THE CUBE OF CAPABILITIES",
  statement: "A TOOL HAS VALUE ONLY WHEN IT BECOMES PART OF A SYSTEM.",
  supporting:
    "My technical work combines artificial intelligence, machine learning, backend architecture, modern interfaces, data analysis and the tools required to turn an idea into a reliable product.",
  secondary: [
    "Complex problems are not solved by one technology.",
    "They are solved by understanding how different technologies move together.",
  ],
  principle: ["TOOLS DO NOT BUILD SYSTEMS.", "UNDERSTANDING BUILDS SYSTEMS."],
} as const;

export const PHILOSOPHY_HANDOFF = {
  label: "BEYOND THE TOOLS",
  title: ["TECHNOLOGY EXPLAINS HOW.", "PHILOSOPHY ASKS WHY."],
  supporting:
    "Behind every model, interface and system is a set of choices about purpose, uncertainty, responsibility and meaning.",
  action: "ENTER THE INNER LAYER",
} as const;

export function getSkillById(id: string | null | undefined) {
  return SKILLS.find((skill) => skill.id === id) ?? null;
}

export function getDomainById(id: SkillDomainId | null | undefined) {
  return SKILL_DOMAINS.find((domain) => domain.id === id) ?? null;
}
