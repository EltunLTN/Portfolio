export type SkillDomainId = "foundations" | "deep-learning" | "computer-vision" | "nlp" | "recommenders" | "reinforcement-learning" | "scientific-computing" | "mlops";
export type SkillExperienceLabel = "CORE" | "PRACTISED" | "PROJECT EXPERIENCE" | "CURRENTLY DEVELOPING";
export type Skill = { id:string; name:string; shortName:string; domain:SkillDomainId; experienceLabel:SkillExperienceLabel; summary:string; usedFor:string[]; relatedProjects:string[]; relatedSkills:string[]; modulePosition:[number,number]; documentationUrl?:string; isOptional?:boolean };
export type SkillDomain = { id:SkillDomainId; faceCode:string; title:string; shortTitle:string; description:string; accent:string; secondaryAccent:string; cubeRotation:[number,number,number]; cubeSkillIds:string[]; skills:Skill[] };
export type SkillWorkflow = { id:string; index:string; title:string; steps:string[]; description:string; relatedProject:string };
type Seed = Omit<Skill,"domain"|"modulePosition"|"relatedSkills"> & { relatedSkills?:string[] };
const positions:[number,number][]=[[-1,1],[0,1],[1,1],[-1,0],[0,0],[1,0],[-1,-1],[0,-1],[1,-1]];
const make=(domain:SkillDomainId,seeds:Seed[]):Skill[]=>seeds.map((seed,index)=>({...seed,domain,modulePosition:positions[index%positions.length],relatedSkills:seed.relatedSkills??[]}));
const s=(id:string,name:string,level:SkillExperienceLabel,summary:string,usedFor:string[],projects:string[]=[]):Seed=>({id,name,shortName:name.toUpperCase(),experienceLabel:level,summary,usedFor,relatedProjects:projects});

const foundations=make("foundations",[
  s("supervised-learning","Supervised learning","CORE","Training models from labelled examples with explicit validation.",["Classification","Regression"],["Sherlock AI","Car Price Predictor"]),
  s("unsupervised-learning","Unsupervised learning","PRACTISED","Exploring structure in unlabelled data without inventing ground truth.",["Clustering","Representation exploration"]),
  s("feature-engineering","Feature engineering","CORE","Turning raw signals into stable, meaningful model inputs.",["Behaviour features","Tabular preprocessing"],["Sherlock AI","Car Price Predictor"]),
  s("model-evaluation","Model evaluation","CORE","Comparing models with metrics and splits that match the intended decision.",["Cross-validation","Error analysis"],["Sherlock AI","Car Price Predictor"]),
  s("imbalanced-learning","Imbalanced learning","PRACTISED","Reviewing class balance and choosing metrics or weighting accordingly.",["Class weighting","Stratified validation"]),
]);
const deep=make("deep-learning",[
  s("neural-networks","Neural networks","PRACTISED","Building and reasoning about layered differentiable models.",["Dense networks","Optimisation"]),
  s("tensorflow-keras","TensorFlow / Keras","PRACTISED","Coursework and experiments with model construction and training loops.",["Training prototypes","Model evaluation"]),
  s("cnn","Convolutional networks","PRACTISED","Learning spatial filters for visual data.",["Image classification","Feature maps"]),
  s("sequence-models","RNNs and attention","CURRENTLY DEVELOPING","Studying sequence modelling from recurrent networks toward attention.",["Sequence representation","Attention"]),
  s("transformers","Transformers","CURRENTLY DEVELOPING","Developing practical understanding of transformer-based model applications.",["Language tasks","Transfer learning"]),
]);
const vision=make("computer-vision",[
  s("image-classification","Image classification","PRACTISED","Preparing and evaluating supervised image classifiers.",["Class prediction","Augmentation"]),
  s("opencv","OpenCV","PROJECT EXPERIENCE","Capturing and transforming live camera frames for interactive prototypes.",["Video capture","Frame annotation"],["Gesture Login","Rock Paper Scissors AI Challenge"]),
  s("mediapipe","MediaPipe landmarks","PROJECT EXPERIENCE","Using pretrained hand landmarks as input to transparent gesture rules.",["Hand tracking","Gesture features"],["Gesture Login","Rock Paper Scissors AI Challenge"]),
  s("object-detection","Object detection","CURRENTLY DEVELOPING","Developing practical experience with localisation and detection metrics.",["Bounding boxes","Detection evaluation"]),
]);
const nlp=make("nlp",[
  s("text-preprocessing","Text preprocessing","PRACTISED","Normalising noisy text while retaining task-relevant information.",["Token cleaning","Dataset preparation"]),
  s("embeddings","Word embeddings","PRACTISED","Representing language as vectors for learning and retrieval.",["Semantic features","Similarity"]),
  s("transformer-applications","Transformer applications","CURRENTLY DEVELOPING","Applying pretrained transformer representations to language tasks.",["Classification","Question answering"]),
  s("nlp-evaluation","NLP evaluation","PRACTISED","Choosing metrics and error slices suited to language outputs.",["Precision/recall","Qualitative error review"]),
]);
const recommenders=make("recommenders",[
  s("content-recommendations","Content-based recommendations","PRACTISED","Ranking items from interpretable item and user features.",["Similarity ranking","Cold-start baselines"]),
  s("collaborative-filtering","Collaborative filtering","CURRENTLY DEVELOPING","Studying interaction-based preference models and their data constraints.",["User-item signals","Latent factors"]),
  s("hybrid-recommenders","Hybrid recommenders","CURRENTLY DEVELOPING","Combining content and interaction evidence without hiding fallback behaviour.",["Blended ranking","Cold-start strategy"]),
]);
const reinforcement=make("reinforcement-learning",[
  s("q-learning","Q-learning","PRACTISED","Learning value estimates from state, action and reward transitions.",["Tabular control","Exploration"]),
  s("deep-q-learning","Deep Q-learning","CURRENTLY DEVELOPING","Extending value learning with neural approximation and replay.",["DQN concepts","Replay buffers"]),
  s("policy-gradients","Policy gradients","CURRENTLY DEVELOPING","Studying direct policy optimisation and variance trade-offs.",["Policy optimisation","Reward design"]),
]);
const scientific=make("scientific-computing",[
  s("python","Python","CORE","Primary language for model, data, simulation and service work.",["Training pipelines","APIs","Simulation"],["Sherlock AI","Car Price Predictor","AI Arsen / BakıFlow"]),
  s("numpy","NumPy","CORE","Array computation for model-ready numerical data.",["Vectorised transforms","Numerical features"]),
  s("pandas","Pandas","CORE","Tabular inspection, cleaning and feature preparation.",["Data cleaning","Dataset analysis"],["Car Price Predictor"]),
  s("scikit-learn","scikit-learn","PROJECT EXPERIENCE","Pipelines, preprocessing, classical estimators and validation.",["Random Forest","Column transforms","Metrics"],["Sherlock AI","Car Price Predictor"]),
  s("matplotlib","Matplotlib","PROJECT EXPERIENCE","Diagnostics and simulation visualisation.",["Model plots","Simulation"],["AI Arsen / BakıFlow"]),
  s("sql-ml","SQL for ML data","PRACTISED","Querying structured data as an input to modelling systems.",["Dataset extraction","Feature foundations"]),
]);
const mlops=make("mlops",[
  s("model-serving","Model serving","PROJECT EXPERIENCE","Exposing validated model inputs and outputs behind server APIs.",["Prediction endpoints","Schema validation"],["Car Price Predictor","Sherlock AI"]),
  s("fastapi","FastAPI","PROJECT EXPERIENCE","Typed Python APIs for model and simulation services.",["Inference APIs","WebSocket streams"],["AI Arsen / BakıFlow","Car Rental Management System"]),
  s("reproducible-pipelines","Reproducible pipelines","CORE","Keeping preprocessing, training metadata and tests repeatable.",["Fixed seeds","Saved artefacts","Versioned code"],["Sherlock AI"]),
  s("model-monitoring","Model monitoring","CURRENTLY DEVELOPING","Developing operational understanding of drift, quality and service signals.",["Data drift","Prediction quality","Service health"]),
  s("docker-ml","Docker for deployment","PRACTISED","Packaging service dependencies for repeatable deployment.",["Service packaging","Environment parity"],["Car Rental Management System"]),
]);

const domains:Array<Omit<SkillDomain,"skills"|"cubeSkillIds"> & {skills:Skill[]}> = [
  {id:"foundations",faceCode:"01",title:"MACHINE LEARNING FOUNDATIONS",shortTitle:"FOUNDATIONS",description:"Validated foundations for classification, regression, features and evaluation.",accent:"#bd9652",secondaryAccent:"#d8cbae",cubeRotation:[-.2,-.42,.04],skills:foundations},
  {id:"deep-learning",faceCode:"02",title:"DEEP LEARNING",shortTitle:"DEEP",description:"Neural architectures practised in coursework and continuing study.",accent:"#70617f",secondaryAccent:"#c8c0ae",cubeRotation:[-.16,1.1,-.04],skills:deep},
  {id:"computer-vision",faceCode:"03",title:"COMPUTER VISION",shortTitle:"VISION",description:"Image and live-camera systems with evidence in gesture projects.",accent:"#386d70",secondaryAccent:"#a8c2c4",cubeRotation:[-.14,-1.18,.02],skills:vision},
  {id:"nlp",faceCode:"04",title:"NATURAL LANGUAGE PROCESSING",shortTitle:"NLP",description:"Text representation, preprocessing and careful evaluation.",accent:"#62758f",secondaryAccent:"#c0c9d1",cubeRotation:[-.14,2.02,-.03],skills:nlp},
  {id:"recommenders",faceCode:"05",title:"RECOMMENDER SYSTEMS",shortTitle:"RECS",description:"Content, interaction and hybrid recommendation foundations.",accent:"#8a7043",secondaryAccent:"#d1bd91",cubeRotation:[1.08,-.52,.04],skills:recommenders},
  {id:"reinforcement-learning",faceCode:"06",title:"REINFORCEMENT LEARNING",shortTitle:"RL",description:"Value learning and policy methods under active development.",accent:"#70373b",secondaryAccent:"#c3a1a4",cubeRotation:[-1.12,.58,-.04],skills:reinforcement},
  {id:"scientific-computing",faceCode:"07",title:"DATA & SCIENTIFIC COMPUTING",shortTitle:"DATA",description:"Python numerical tooling used across verified repositories.",accent:"#4f6f82",secondaryAccent:"#aec0cb",cubeRotation:[.3,.8,.02],skills:scientific},
  {id:"mlops",faceCode:"08",title:"MLOPS & DEPLOYMENT",shortTitle:"MLOPS",description:"Serving, reproducibility and operational model foundations.",accent:"#7b6044",secondaryAccent:"#cab698",cubeRotation:[-.5,-.8,.03],skills:mlops},
];
export const SKILL_DOMAINS:SkillDomain[]=domains.map((domain)=>({...domain,cubeSkillIds:domain.skills.slice(0,9).map((skill)=>skill.id)}));
export const SKILLS=SKILL_DOMAINS.flatMap((domain)=>domain.skills);
export const SKILL_WORKFLOWS:SkillWorkflow[]=[];
export const SKILLS_INTRO={label:"03 // SKILLS",title:"THE ML CAPABILITY MAP",statement:"EVIDENCE BEFORE LABELS.",supporting:"A focused map of machine-learning foundations, domains and production skills supported by coursework and repository work.",secondary:["Levels describe exposure, not percentages.","Developing areas remain explicitly labelled."],principle:["MODELS NEED EVIDENCE.","SYSTEMS NEED DISCIPLINE."]} as const;
export const PHILOSOPHY_HANDOFF={label:"BEYOND THE MODEL",title:["METRICS EXPLAIN PERFORMANCE.","PHILOSOPHY ASKS PURPOSE."],supporting:"Technical capability matters most when its limits and consequences remain visible.",action:"ENTER THE INNER LAYER"} as const;
export function getSkillById(id:string|null|undefined){return SKILLS.find((skill)=>skill.id===id)??null}
export function getDomainById(id:SkillDomainId|null|undefined){return SKILL_DOMAINS.find((domain)=>domain.id===id)??null}
