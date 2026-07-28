Continue developing the existing cinematic portfolio website.

This is **Phase 3** of a multi-phase portfolio project.

Phase 1 already established:

* Next.js App Router architecture
* TypeScript
* Tailwind CSS
* Global design system
* Cinematic loading experience
* Responsive navigation
* Interactive three-dimensional probability die
* Cosmic hero environment
* Sacred geometry
* Custom cursor
* Magnetic buttons
* Optional sound architecture
* Reduced-motion support
* Adaptive performance system
* WebGL fallback
* Placeholder sections

Phase 2 already established:

* Hero-to-About transition
* “The Hall of Decisions” About section
* Mythic chess architecture
* Interactive chess knight journey
* Scroll-controlled milestones
* Chaos-to-Logic sequence
* Operating principles
* Core traits
* Projects transition preparation

Do not recreate Phase 1 or Phase 2.

Inspect the existing repository before modifying it.

Preserve all stable functionality, accessibility behaviour, responsive logic, animation systems and performance optimisations.

Do not rewrite existing working components unless required for integration.

---

# PHASE 3 OBJECTIVE

Replace the existing Projects placeholder with a cinematic interactive section called:

```text
THE PROJECT BOARD
```

The Projects section must present real portfolio projects through a monumental three-dimensional chessboard.

Each major project is represented by a chess piece.

The user should feel that they have entered a strategic archive where every project is a move, every piece represents a different engineering role and every completed system changes the state of the board.

The section must communicate:

* Strategic thinking
* Problem-solving
* Technical depth
* Experimentation
* Artificial intelligence
* Software engineering
* Product thinking
* Continuous improvement
* The connection between ideas and implementation

This must not look like a chess game interface.

It must feel like a cinematic portfolio exhibition built around chess symbolism.

---

# PHASE 3 SCOPE

Build only:

1. About-to-Projects transition
2. Projects section architecture
3. Monumental 3D chessboard
4. Project chess pieces
5. Hover and focus interactions
6. Project selection system
7. Cinematic project detail presentation
8. Project metadata and technical content
9. Project filtering or category navigation
10. Accessible HTML project list
11. Mobile project experience
12. Reduced-motion version
13. WebGL fallback
14. Performance optimisation
15. Transition preparation towards Skills

Do not build the complete Rubik’s Cube Skills section yet.

Do not build the full Philosophy section yet.

Do not build the Contact portal yet.

---

# PROJECTS SECTION IDENTITY

Use this section ID:

```text
projects
```

Small section label:

```text
02 // PROJECTS
```

Main title:

```text
THE PROJECT BOARD
```

Introductory statement:

```text
EVERY PROJECT IS A POSITION.
EVERY DECISION CHANGES THE BOARD.
```

Supporting paragraph:

```text
A selection of intelligent systems, machine-learning experiments and software products built to transform ideas into working solutions.
```

Secondary statement:

```text
Different problems require different pieces.
The strategy changes, but the objective remains the same: build something meaningful.
```

All visible content must be written in English.

---

# CORE NARRATIVE

The Projects experience should tell this story:

1. The knight from the About section reaches the final square.
2. A distant doorway opens.
3. A thin gold path continues through the doorway.
4. The camera moves into a larger chamber.
5. The smaller journey board expands into a monumental chessboard.
6. Several chess pieces emerge from darkness.
7. Each piece represents a real project.
8. Selecting a piece reveals the system behind it.
9. The board changes subtly according to the selected project.
10. After exploring the projects, the board begins transforming into a Rubik’s Cube-inspired structure.
11. This prepares the transition towards the future Skills section.

The transition should feel continuous.

Do not simply place a new section below the About section without visual connection.

---

# PROJECT SYMBOL SYSTEM

Use chess pieces as project archetypes.

Each piece must communicate a different type of engineering work.

Use this mapping:

## KING

Represents:

* The central flagship project
* The project most closely connected to the portfolio identity
* A system combining AI, software engineering and product thinking

Project:

```text
CODEPROOF AI
```

Meaning:

The King represents the project around which the portfolio’s core engineering direction is organised.

---

## QUEEN

Represents:

* The most technically powerful machine-learning project
* High flexibility
* Strong analytical capability
* Broad movement across the problem space

Project:

```text
DATARACE FEEDBACK CLASSIFIER
```

Meaning:

The Queen represents multilingual machine learning, classification, experimentation and model optimisation.

---

## ROOK

Represents:

* Architecture
* Infrastructure
* Stability
* Backend systems
* Structured product development

Project:

```text
AUTOHUB AI
```

Meaning:

The Rook represents a structured vehicle marketplace system with AI-assisted price estimation.

---

## BISHOP

Represents:

* Knowledge
* Learning
* Guidance
* Long-range reasoning
* Educational intelligence

Project:

```text
BILIKBOT
```

Meaning:

The Bishop represents an AI-supported learning platform focused on assessments, learning paths and guidance.

---

## KNIGHT

Represents:

* Creative problem-solving
* Non-linear thinking
* Experimental product design
* Unexpected technical approaches

Project:

```text
AI ASSISTANT INTEGRATION
```

Meaning:

The Knight represents an intelligent assistant integrated into a modern messaging or application backend.

---

## PAWNS

Represent:

* Experiments
* Smaller applications
* Learning projects
* Technical prototypes
* Early-stage ideas

Group title:

```text
LAB EXPERIMENTS
```

The Pawns may represent multiple smaller projects without creating one full 3D object per experiment.

Use a grouped project archive instead.

---

# PROJECT DATA ACCURACY

Do not invent:

* User counts
* Revenue
* Production clients
* Companies
* Employment relationships
* Awards
* Download counts
* Accuracy scores not explicitly provided
* Deployment statistics
* Team sizes
* Completion dates
* Fake GitHub links
* Fake live-demo URLs

Use only the project descriptions provided in this prompt.

For unknown links, create central configuration placeholders:

```ts
githubUrl: ""
liveUrl: ""
caseStudyUrl: ""
```

Hide buttons automatically when their URL is empty.

Do not display disabled buttons with fake destinations.

---

# PROJECT DATA STRUCTURE

Create a typed project data file.

Suggested path:

```text
src/data/projects.ts
```

Suggested types:

```ts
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

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  piece: ProjectPiece;
  coordinate: string;
  category: ProjectCategory[];
  status: ProjectStatus;
  summary: string;
  problem: string;
  solution: string;
  role: string;
  architecture: string[];
  technologies: string[];
  machineLearning?: string[];
  keyFeatures: string[];
  challenges: string[];
  lessons: string[];
  githubUrl: string;
  liveUrl: string;
  caseStudyUrl: string;
  boardPosition: [number, number, number];
  cameraPosition?: [number, number, number];
  cameraTarget?: [number, number, number];
  accentMode: "gold" | "ivory" | "steel" | "crimson";
};
```

Improve the types if necessary.

Keep all project content centralised.

Do not hardcode project descriptions inside UI components.

---

# PROJECT 1 — CODEPROOF AI

Use:

```text
title: CODEPROOF AI
shortTitle: CODEPROOF
piece: king
coordinate: E1
status: Demo
```

Categories:

```text
AI Engineering
Machine Learning
Full-Stack
```

Summary:

```text
An intelligent coding assessment platform designed to evaluate code quality, correctness and the risk that a submitted solution was copied or generated without genuine understanding.
```

Problem:

```text
Students can submit working code without fully understanding how it works. Traditional checkers may confirm correctness, but they do not reveal the reasoning process behind the solution.
```

Solution:

```text
CodeProof combines code execution, behavioural signals and machine-learning-based risk analysis to produce a broader assessment of both technical correctness and likely authorship behaviour.
```

Role:

```text
Product concept, interface design, machine-learning logic, risk-scoring design and full-stack implementation.
```

Architecture items:

```text
Interactive code editor
Submission analysis pipeline
Code correctness checker
Behavioural activity metrics
Machine-learning risk score
Combined evaluation result
```

Technologies:

```text
Next.js
React
TypeScript
Python
Machine Learning
CodeMirror
API Integration
```

Machine-learning concepts:

```text
Feature engineering
Risk classification
Behavioural signal analysis
Weighted scoring
Model-assisted evaluation
```

Key features:

```text
Multi-language code editor
Code-execution workflow
Correctness evaluation
Risk-score calculation
Behaviour-based indicators
Combined final assessment
Demo assessment templates
```

Challenges:

```text
Balancing correctness and authorship risk
Designing understandable model outputs
Avoiding misleading certainty
Keeping the demo simple while preserving the product concept
```

Lessons:

```text
AI-assisted evaluation should explain uncertainty rather than present risk as absolute proof.
```

Do not claim that the system definitively detects cheating.

Use language such as:

* risk estimation
* behavioural indicators
* model-assisted review
* likelihood
* signals

Do not use:

* guaranteed detection
* perfect plagiarism detection
* proof of cheating

---

# PROJECT 2 — DATARACE FEEDBACK CLASSIFIER

Use:

```text
title: DATARACE FEEDBACK CLASSIFIER
shortTitle: DATARACE
piece: queen
coordinate: D1
status: Research
```

Categories:

```text
Machine Learning
Research
AI Engineering
```

Summary:

```text
A multilingual text-classification system created for categorising micromobility customer feedback into operational support classes.
```

Problem:

```text
Customer feedback can be short, noisy, multilingual and ambiguous. The system must distinguish between technical issues, customer-support requests and unrelated messages.
```

Solution:

```text
The project combines text preprocessing, TF-IDF representations, linear classifiers, multilingual modelling and handcrafted linguistic features to improve robust classification.
```

Role:

```text
Data analysis, feature engineering, model experimentation, validation strategy, ensemble design and error analysis.
```

Architecture items:

```text
Data inspection
Text normalisation
Multilingual feature extraction
Class-imbalance analysis
Model training
Out-of-fold evaluation
Prediction blending
Submission generation
```

Technologies:

```text
Python
Pandas
NumPy
scikit-learn
TF-IDF
Linear Models
Multilingual Transformers
Jupyter
```

Machine-learning concepts:

```text
Text classification
Character n-grams
Word n-grams
Class weighting
Cross-validation
Out-of-fold prediction
Model ensembling
Error analysis
```

Key features:

```text
Multilingual input handling
Sparse lexical modelling
Handcrafted text signals
Robust validation pipeline
Model comparison
Probability blending
Competition-ready prediction pipeline
```

Challenges:

```text
Short and ambiguous messages
Class imbalance
Noisy tags
Multilingual vocabulary
Public and private validation differences
Limited GPU resources
```

Lessons:

```text
Strong validation and careful error analysis often matter more than adding unnecessary model complexity.
```

Do not display a competition score unless it is stored in a clearly editable optional field.

Do not invent a final ranking.

---

# PROJECT 3 — AUTOHUB AI

Use:

```text
title: AUTOHUB AI
shortTitle: AUTOHUB
piece: rook
coordinate: A1
status: Prototype
```

Categories:

```text
Full-Stack
Machine Learning
Backend
```

Summary:

```text
A vehicle marketplace concept that combines listing management with AI-assisted market-price estimation.
```

Problem:

```text
Vehicle buyers and sellers often struggle to determine whether an advertised price is realistic when compared with similar listings.
```

Solution:

```text
AutoHub AI combines marketplace functionality with a price-estimation pipeline designed to analyse vehicle attributes and comparable market listings.
```

Role:

```text
Product architecture, backend design, marketplace workflow, machine-learning concept and user-interface implementation.
```

Architecture items:

```text
User authentication
Vehicle listings
Search and filtering
Listing details
Price-estimation request
Comparable-market analysis
Recommendation output
```

Technologies:

```text
Python
FastAPI
Django
React
TypeScript
SQL
Machine Learning
REST API
```

Machine-learning concepts:

```text
Regression
Feature preprocessing
Market-data analysis
Comparable-item modelling
Price estimation
Prediction confidence
```

Key features:

```text
Vehicle-listing workflow
Search and filtering
Structured vehicle attributes
AI-assisted price recommendation
Backend API architecture
Responsive marketplace interface
```

Challenges:

```text
Collecting consistent market data
Handling missing vehicle attributes
Avoiding unrealistic price certainty
Connecting model output with a usable marketplace flow
```

Lessons:

```text
Prediction quality depends not only on the model, but also on data consistency, market coverage and clear communication of uncertainty.
```

Do not claim live scraping unless it exists in the repository.

Use “designed for market-data integration” when functionality is incomplete.

---

# PROJECT 4 — BILIKBOT

Use:

```text
title: BILIKBOT
shortTitle: BILIKBOT
piece: bishop
coordinate: C1
status: Prototype
```

Categories:

```text
AI Engineering
Backend
Full-Stack
```

Summary:

```text
An intelligent learning platform concept that combines assessments, personalised roadmaps and conversational guidance.
```

Problem:

```text
Learners often receive generic content without a clear understanding of their current level, weaknesses or next learning step.
```

Solution:

```text
BilikBot structures the learning process around assessment results, recommended roadmaps and an AI-supported assistant.
```

Role:

```text
Backend architecture, assessment workflow, roadmap logic, API design and assistant integration.
```

Architecture items:

```text
User authentication
Assessment endpoints
Learning-level analysis
Roadmap generation
Chat assistant
Progress structure
```

Technologies:

```text
Python
FastAPI
REST API
AI Integration
SQL
Authentication
```

Machine-learning or AI concepts:

```text
Personalisation
Recommendation logic
Conversational assistance
Assessment-based routing
```

Key features:

```text
User profiles
Assessments
Personalised learning roadmaps
Assistant interaction
Structured backend endpoints
Progress-oriented learning flow
```

Challenges:

```text
Turning assessment results into useful recommendations
Maintaining consistent user context
Designing a clear learning journey
Separating deterministic learning logic from AI-generated guidance
```

Lessons:

```text
An educational assistant becomes more useful when it understands where the learner is and what the learner should do next.
```

---

# PROJECT 5 — AI ASSISTANT INTEGRATION

Use:

```text
title: AI ASSISTANT INTEGRATION
shortTitle: AI ASSISTANT
piece: knight
coordinate: G1
status: In Development
```

Categories:

```text
AI Engineering
Backend
Full-Stack
```

Summary:

```text
An AI assistant integrated into an existing application backend to support contextual conversations and intelligent user interactions.
```

Problem:

```text
Adding an AI assistant to an existing application requires more than a chat interface. The assistant must connect safely to backend settings, application context and reliable error handling.
```

Solution:

```text
The integration creates a dedicated AI service layer, API endpoints, configuration handling and a frontend interaction flow that remains separated from the core application logic.
```

Role:

```text
AI-service architecture, backend integration, API design, configuration handling and frontend interaction design.
```

Architecture items:

```text
AI client configuration
Service abstraction
Prompt and context handling
Backend API endpoint
Frontend chat integration
Error and timeout handling
```

Technologies:

```text
Python
FastAPI
OpenAI API
React
TypeScript
Environment Configuration
REST API
```

AI concepts:

```text
Prompt construction
Context management
Service abstraction
Model-response handling
Reliability controls
```

Key features:

```text
Dedicated AI service module
Environment-based configuration
Backend endpoint
Frontend assistant panel
Error handling
Timeout and retry configuration
```

Challenges:

```text
Keeping API keys secure
Separating AI logic from application logic
Managing incomplete model responses
Handling timeouts and service errors
Maintaining predictable user experience
```

Lessons:

```text
A reliable AI integration needs clear service boundaries, controlled context and graceful failure behaviour.
```

Do not expose API keys.

Do not include real secret values.

---

# LAB EXPERIMENTS

Use the Pawns as a grouped archive.

Group title:

```text
LAB EXPERIMENTS
```

Group summary:

```text
Smaller prototypes, learning projects and technical experiments used to test ideas before they become larger systems.
```

Possible categories:

```text
Data visualisation
Classification experiments
Backend prototypes
API integrations
UI experiments
Automation concepts
Computer-science exercises
```

Do not invent detailed project names unless they already exist in the repository.

Allow this archive to be extended later through the central project data file.

---

# SECTION ARCHITECTURE

Create a modular component structure.

Suggested structure:

```text
src/
  components/
    projects/
      ProjectsSection.tsx
      ProjectsCanvas.tsx
      ProjectBoard.tsx
      ProjectPiece.tsx
      ProjectPieceModel.tsx
      ProjectSelection.tsx
      ProjectDetailPanel.tsx
      ProjectDetailOverlay.tsx
      ProjectHeader.tsx
      ProjectNavigation.tsx
      ProjectFilters.tsx
      ProjectTechStack.tsx
      ProjectArchitecture.tsx
      ProjectChallengeList.tsx
      ProjectBoardLegend.tsx
      ProjectsFallback.tsx
      ProjectsTransition.tsx
      MobileProjectList.tsx

  data/
    projects.ts

  hooks/
    useProjectSelection.ts
    useProjectBoard.ts
    useProjectCamera.ts
    useProjectsVisibility.ts
```

Improve this structure if necessary.

Keep content, animation, scene rendering and selection logic separate.

---

# ABOUT-TO-PROJECTS TRANSITION

At the end of the About section:

1. The final knight faces the distant doorway.
2. The “ENTER THE PROJECT BOARD” interaction activates.
3. A gold line extends towards the doorway.
4. The doorway opens.
5. The About hall becomes darker.
6. The camera moves through the opening.
7. The journey board tiles expand.
8. The Projects board appears.
9. The project pieces emerge one by one.
10. The Projects title becomes visible.

Scrolling should also trigger this transition naturally.

The button may accelerate the scroll towards the Projects section.

Do not require the button to access the section.

Keyboard and normal scrolling must still work.

---

# MONUMENTAL CHESSBOARD

Create a large, cinematic chessboard environment.

The board should feel like a strategic archive rather than a playable chess game.

Visual direction:

* Large dark-stone tiles
* Slight tile-level variation
* Fine gold seams
* Controlled reflections
* Dark architectural void
* Distant columns or frames
* Soft fog
* Focused spotlights
* Project pieces placed with deliberate spacing
* Strong negative space
* Clean composition

Do not fill all 64 squares with pieces.

Only show the project pieces and a small number of neutral environmental pieces when necessary for composition.

Avoid visual clutter.

---

# BOARD LAYOUT

Use a fixed deterministic layout.

Suggested coordinates:

```text
King — E1 — CodeProof AI
Queen — D1 — DataRace Feedback Classifier
Rook — A1 — AutoHub AI
Bishop — C1 — BilikBot
Knight — G1 — AI Assistant Integration
Pawns — selected second-rank positions — Lab Experiments
```

Ensure the coordinates are visually consistent.

The board does not need to represent a legal active chess position.

It is a symbolic project archive.

The labels should match the coordinate system correctly.

---

# PROJECT PIECE DESIGN

Each piece should share the same design language but contain subtle unique details.

Common material:

* Dark ivory
* Brushed stone
* Aged silver
* Antique gold details
* Fine scratches
* Soft reflections
* Sculptural silhouette

King:

* Strongest vertical silhouette
* Minimal crown-like geometry
* Gold central seam
* Stable and architectural

Queen:

* Most complex silhouette
* Fine radial geometry
* Controlled luminous detail
* Elegant rather than decorative

Rook:

* Heavy architectural form
* Strong straight edges
* Structural texture

Bishop:

* Refined vertical form
* Thin luminous diagonal seam
* Knowledge-oriented visual symbolism

Knight:

* Similar visual language to the About knight
* May reuse or evolve the existing model
* Slightly more technological detailing

Pawns:

* Minimal
* Smaller
* Grouped
* Lower visual emphasis

Do not use standard glossy plastic chess pieces.

Do not use cartoon styling.

---

# PIECE IDENTIFICATION

Each project piece should include subtle identification.

Possible methods:

* Small floating coordinate
* Project short title
* Thin gold line to a label
* Minimal piece-type label
* Floor engraving
* Hover reveal

Idle labels should remain restrained.

On hover or keyboard focus, reveal:

```text
PROJECT NAME
PIECE TYPE
COORDINATE
CATEGORY
```

Example:

```text
CODEPROOF
KING // E1
AI ENGINEERING
```

Do not permanently cover the board with large labels.

---

# PIECE INTERACTION

Support:

* Pointer hover
* Pointer click
* Touch
* Keyboard focus
* Enter
* Space
* Arrow-key navigation where practical
* Escape to close project details

On hover:

1. Slight edge illumination
2. Small lift or emphasis
3. Coordinate becomes visible
4. Project name appears
5. Camera responds minimally
6. Custom cursor state changes

On selection:

1. Other pieces become visually quieter.
2. Selected tile illuminates.
3. The selected piece rotates slightly.
4. The camera moves towards the piece.
5. Project detail interface appears.
6. Background board remains visible.
7. Project-specific environment details activate.

Do not make pieces jump dramatically.

Do not add game sound effects.

---

# CUSTOM CURSOR STATES

Extend the existing cursor system.

Hovering a project piece:

```text
INSPECT PROJECT
```

Hovering a project link:

```text
OPEN PROJECT
```

Hovering the close control:

```text
RETURN TO BOARD
```

Hovering the Skills transition:

```text
DECODE THE SYSTEM
```

Disable cursor text on touch devices.

---

# PROJECT SELECTION STATE

Use URL-safe selection when appropriate.

Preferred behaviour:

* Selecting a project may update the URL hash or query parameter.
* Direct links to a project should be possible.
* Browser Back should close or change the selected project correctly.
* Reloading a valid selected project state should restore the project detail.
* Invalid project IDs should safely return to the board.

Possible URL format:

```text
#projects/codeproof
```

or:

```text
?project=codeproof
```

Choose the option that integrates most safely with the existing navigation.

Do not break `#projects`.

---

# PROJECT DETAIL PRESENTATION

When a project is selected, open a cinematic detail presentation.

Do not navigate to a completely separate generic page unless necessary.

Preferred desktop experience:

* Board remains visible in the background
* Camera focuses on the selected piece
* A dark glass information panel appears
* Project title and role are prominent
* Content is organised into clear sections
* User can move to the previous or next project
* User can return to the board

Possible layout:

Left side:

* Piece
* Project title
* Category
* Status
* Summary

Right side:

* Problem
* Solution
* Architecture
* Technologies
* Machine-learning concepts
* Key features
* Challenges
* Lessons
* Available links

Use progressive disclosure.

Do not show all content as one uninterrupted wall of text.

Use tabs or structured sections carefully.

Avoid hidden content that is difficult to access by keyboard.

---

# DETAIL PANEL CONTENT ORDER

Use this order:

1. Project identity
2. Summary
3. Problem
4. Solution
5. My role
6. System architecture
7. Technology stack
8. AI or machine-learning approach
9. Key features
10. Main challenges
11. Lessons
12. Available links

Section labels:

```text
THE POSITION
THE PROBLEM
THE RESPONSE
MY ROLE
SYSTEM ARCHITECTURE
TECHNOLOGY
INTELLIGENCE LAYER
KEY CAPABILITIES
CHALLENGES
WHAT I LEARNED
ACCESS
```

Do not display “INTELLIGENCE LAYER” when the corresponding array is empty.

---

# PROJECT STATUS

Display project status honestly.

Use only:

```text
Prototype
Demo
Research
In Development
Completed
```

Create restrained status styling.

Do not use bright SaaS-style badges.

Possible visual language:

* Small monospace label
* Thin border
* Small status point
* Muted colour difference

Do not use green to imply that an unfinished prototype is production-ready.

---

# PROJECT FILTERS

Add an optional project-filter control.

Categories:

```text
ALL
AI ENGINEERING
MACHINE LEARNING
FULL-STACK
BACKEND
RESEARCH
EXPERIMENTS
```

The filter should:

* Update visible project emphasis
* Not remove projects abruptly from the scene
* Dim non-matching pieces
* Remain keyboard accessible
* Work on mobile
* Preserve the selected project where reasonable
* Return safely to ALL when necessary

Do not animate pieces flying away.

Use opacity, lighting and label emphasis.

---

# PROJECT NAVIGATION

When a project detail is open, support:

```text
PREVIOUS POSITION
NEXT POSITION
RETURN TO BOARD
```

Keyboard support:

* Escape returns to board
* Left arrow may select previous project
* Right arrow may select next project
* Focus must remain managed correctly

Do not override arrow keys when the user is inside a horizontally scrollable content area or native control.

---

# PROJECT-SPECIFIC BOARD RESPONSES

Each selected project may subtly alter the environment.

CodeProof AI:

* Fine code-grid lines
* Risk-analysis nodes
* Controlled gold and steel accents
* No red warning overload

DataRace:

* Text fragments as abstract lines
* Classification paths
* Three restrained category nodes
* No giant charts

AutoHub AI:

* Architectural grid
* Market-comparison lines
* Subtle vehicle-profile curves
* Do not show branded cars

BilikBot:

* Expanding learning path
* Connected roadmap nodes
* Soft ivory and gold
* No cartoon school imagery

AI Assistant Integration:

* Context lines
* Message-flow nodes
* API connection path
* No generic robot avatar

Lab Experiments:

* Multiple small prototype markers
* Modular grid
* Experimental notes
* No visual clutter

These effects must remain abstract and inexpensive.

Do not create a separate heavy 3D environment for every project.

Reuse one environment with configurable visual layers.

---

# CAMERA SYSTEM

Create a controlled project-camera system.

Board overview state:

* Wide perspective
* All major pieces visible
* Strong board composition
* Minimal movement

Hover state:

* Very small camera offset
* No major zoom

Selected state:

* Smooth move towards selected piece
* Maintain context
* Avoid extreme close-ups
* Keep detail panel readable
* Preserve user orientation

Return state:

* Smoothly restore board overview
* Do not snap

Mobile:

* Use a stable or lightly animated camera
* Avoid large perspective changes
* Do not hide text behind the piece

Reduced motion:

* Use short crossfades
* Avoid camera travel

---

# PROJECT BOARD SCROLL EXPERIENCE

Use a scroll narrative before the board becomes freely interactive.

Suggested sequence:

1. Projects title appears.
2. Empty board becomes visible.
3. Gold seams illuminate.
4. Pawns appear.
5. Rook and Bishop appear.
6. Knight appears.
7. Queen appears.
8. King appears last.
9. Labels become available.
10. Board becomes interactive.

This sequence should be short and controlled.

Do not force users to scroll through hundreds of empty pixels before interaction.

Suggested desktop section setup:

```text
250vh to 350vh for introduction and transition
```

After the introduction, the interactive board may remain in a normal-height section.

Do not pin the entire Projects experience for an excessive duration.

---

# PROJECT DETAIL ACCESSIBILITY

Critical project information must be rendered in HTML.

Canvas may contain:

* Board
* Pieces
* Lights
* Fog
* Abstract project effects
* Camera transitions

HTML must contain:

* Project title
* Summary
* Status
* Problem
* Solution
* Technologies
* Features
* Challenges
* Lessons
* Links
* Navigation controls

Each project piece must have an accessible equivalent.

Possible accessible structure:

```html
<ul aria-label="Portfolio projects">
  <li>
    <button aria-controls="project-codeproof-panel">
      Open CodeProof AI project
    </button>
  </li>
</ul>
```

The accessible list may be visually integrated or visually hidden only when an equivalent focusable interface remains available.

Do not make keyboard users interact with invisible canvas coordinates.

---

# DETAIL DIALOGUE OR PANEL ACCESSIBILITY

If using a modal-like overlay:

* Use an accessible dialog pattern
* Provide a clear title
* Move focus into the panel
* Trap focus only when appropriate
* Escape closes the panel
* Return focus to the selected project
* Prevent background interaction
* Avoid screen-reader duplication

If using a non-modal side panel:

* Ensure logical tab order
* Make close and project navigation easy to find
* Announce project changes appropriately

Choose the more stable accessible pattern.

---

# MOBILE EXPERIENCE

Do not force the full desktop board interaction onto mobile.

Create a dedicated mobile project experience.

Recommended structure:

1. Compact 3D board preview
2. Horizontal piece selector or vertical project list
3. Large project cards
4. Expandable detail sections
5. Optional simplified selected-piece visual
6. Swipe support only as an enhancement
7. Visible previous and next controls
8. Native vertical scrolling

Mobile cards must maintain the chess-piece identity.

Example card header:

```text
KING // E1
CODEPROOF AI
AI ENGINEERING
```

Use:

* Large readable titles
* Controlled text length
* Expandable sections
* Sticky close or back control where appropriate
* Touch targets of sufficient size

Do not require precision tapping on small 3D pieces.

---

# TABLET EXPERIENCE

Tablet may retain an interactive board with simplified rendering.

Use:

* Reduced piece detail
* Lower DPR
* Less fog
* Simplified shadows
* Larger labels
* Touch-friendly selection
* Side or bottom detail panel depending on orientation

Test portrait and landscape.

---

# REDUCED-MOTION EXPERIENCE

When reduced motion is enabled:

* Skip the full board-assembly sequence
* Show the board already assembled
* Disable continuous piece movement
* Use simple opacity changes
* Avoid long camera travel
* Open project details using fades
* Keep project selection fully functional
* Keep filters and navigation available
* Preserve the chess symbolism

Do not remove the board entirely.

---

# WEBGL FALLBACK

If WebGL is unavailable or the Projects canvas fails:

Display:

* A polished CSS chessboard
* Static piece silhouettes
* Project cards positioned around the board concept
* Working filters
* Complete project details
* Previous and next navigation
* Skills transition
* No empty canvas

The fallback must remain visually aligned with the rest of the site.

Do not show technical error text.

---

# PERFORMANCE REQUIREMENTS

Projects may become the heaviest section, so performance must be controlled.

Implement:

* Dynamic import for ProjectsCanvas
* Lazy loading before the section enters view
* Pausing About rendering after transition
* Pausing Projects rendering outside the section
* Shared piece materials
* Reused geometry where possible
* Instanced pawns
* Adaptive DPR
* Limited shadow casting
* Frustum culling
* Texture compression
* Minimal post-processing
* Efficient project-selection state
* GSAP cleanup
* No React state updates on every frame
* No separate canvas per project
* No separate 3D scene per project
* No large uncompressed models

Use one main Projects canvas.

Project-specific effects should be lightweight configuration changes.

---

# MODEL STRATEGY

Prefer procedural or lightweight optimised piece geometry.

If using GLB models:

* Use one optimised chess set
* Reuse geometry
* Reuse materials
* Compress with Draco or Meshopt where appropriate
* Keep total asset size reasonable
* Include fallbacks
* Document source and licence
* Avoid remote runtime model URLs

Do not wait for external assets before completing the feature.

Use procedural placeholders when necessary.

---

# LIGHTING

Suggested setup:

* One soft key light
* One cool ambient light
* One gold accent light
* Limited contact shadow
* Optional selected-piece spotlight

Only the selected piece may receive stronger emphasis.

Avoid multiple expensive shadow-casting lights.

On low-quality mode:

* Disable real-time shadows
* Use fake contact shadows
* Reduce environment-map quality
* Simplify reflections

---

# AUDIO EXTENSION

Extend the optional sound system.

Possible sounds:

* Soft stone piece emergence
* Subtle selected-piece tone
* Low board ambience
* Quiet panel-open transition

Sound remains disabled by default.

Do not autoplay.

Do not play sounds repeatedly on every hover.

Trigger sound only for:

* First board reveal
* Project selection
* Project close
* Skills transition

Only when the user has enabled sound.

Missing files must fail silently.

---

# SKILLS TRANSITION PREPARATION

At the end of Projects, prepare the transition to Skills.

Small label:

```text
BEYOND THE PIECES
```

Main statement:

```text
A PROJECT SHOWS THE RESULT.
THE SYSTEM BEHIND IT REVEALS THE SKILL.
```

Supporting text:

```text
The next structure breaks each system into the tools, technologies and ideas that made it possible.
```

Button:

```text
DECODE THE SYSTEM
```

Visual concept:

1. The selected project closes.
2. All chess pieces return to their positions.
3. Gold lines connect the pieces.
4. The board divides into smaller square modules.
5. Several modules rise into the air.
6. The modules begin forming a cube-like structure.
7. Stop before creating the full Rubik’s Cube.
8. Scroll or button interaction moves to the Skills placeholder.

Do not build the complete Rubik’s Cube yet.

Only prepare the visual transition.

---

# NAVIGATION INTEGRATION

Ensure:

* `#projects` works
* Header active state updates correctly
* Direct navigation works
* Mobile navigation closes correctly
* Fixed header does not cover the section title
* Browser refresh with project selection works if deep linking is implemented
* Back navigation behaves predictably
* About navigation remains intact
* Skills placeholder remains reachable

Do not break the existing hash navigation.

---

# SEO AND STRUCTURED CONTENT

Project information should be crawlable in HTML.

Add semantic project headings.

Use:

```html
<section>
<article>
<h2>
<h3>
```

appropriately.

Do not hide all project information behind JavaScript-only canvas interactions.

Do not add fake software-application schema URLs.

Do not claim projects are commercial products unless explicitly provided.

---

# VISUAL RESTRICTIONS

Do not add:

* Chess battles
* Opponents
* Animated captures
* Checkmate explosions
* Fire
* Weapons
* Blood
* Medieval armies
* Game timers
* Scores
* Leaderboards
* Casino imagery
* Playing cards
* Bright neon outlines
* Matrix code rain
* Generic AI brains
* Robot heads
* Fake code screenshots
* Fake analytics dashboards
* Fake user metrics
* Fake GitHub contribution graphs
* Excessive holograms
* A different visual universe for every project

The board must remain elegant, architectural and strategic.

---

# IMPLEMENTATION ORDER

Follow this order:

1. Inspect the existing Phase 1 and Phase 2 implementation.
2. Confirm the current production build succeeds.
3. Review About-to-Projects transition hooks.
4. Create typed project data.
5. Replace the Projects placeholder.
6. Build semantic project HTML.
7. Build the Projects section introduction.
8. Build the About-to-Projects transition.
9. Build the board geometry.
10. Build reusable project-piece geometry.
11. Add project-piece positions.
12. Add labels and coordinates.
13. Add hover interaction.
14. Add keyboard interaction.
15. Add touch interaction.
16. Build project-selection state.
17. Build deep-linking behaviour if appropriate.
18. Build the project detail interface.
19. Add previous and next project navigation.
20. Add category filters.
21. Add project-specific visual responses.
22. Add mobile project experience.
23. Add tablet adaptation.
24. Add reduced-motion mode.
25. Add WebGL fallback.
26. Extend custom cursor states.
27. Extend optional sound behaviour.
28. Add Skills transition preparation.
29. Update active navigation.
30. Optimise scene visibility.
31. Test focus management.
32. Test browser Back behaviour.
33. Test direct project links.
34. Test all responsive layouts.
35. Run linting.
36. Run the production build.
37. Fix all errors.

---

# FINAL VALIDATION CHECKLIST

Before considering Phase 3 complete, verify:

* Phase 1 still works.
* Phase 2 still works.
* Hero interactions still work.
* About knight journey still works.
* About-to-Projects transition works.
* Projects placeholder has been replaced.
* Skills, Philosophy and Contact remain placeholders.
* The Projects title is readable.
* All major pieces are visible.
* Each piece maps to the correct project.
* Piece coordinates are correct.
* Hover interactions work.
* Touch interactions work.
* Keyboard project selection works.
* Enter and Space open a project.
* Escape closes project details.
* Focus returns correctly.
* Project information is available in HTML.
* Filters work.
* Filters are keyboard accessible.
* Project detail content is accurate.
* Empty links do not appear.
* No fake URLs are displayed.
* Previous and next navigation works.
* Browser Back behaves predictably.
* Direct project state works if implemented.
* Mobile users can access every project without tapping small 3D objects.
* Tablet layouts work in portrait and landscape.
* Reduced-motion mode works.
* WebGL fallback works.
* About rendering is reduced when no longer visible.
* Projects rendering pauses outside the section.
* No multiple full-screen canvases render unnecessarily.
* No major frame-rate problems occur.
* No horizontal overflow exists.
* No hydration errors occur.
* No runtime errors occur.
* No broken asset paths exist.
* Project-specific effects remain subtle.
* The Skills transition works.
* The full Rubik’s Cube is not built yet.
* All visible content is in English.
* No invented metrics or achievements appear.
* `npm run build` succeeds.

---

# FINAL RESPONSE FORMAT

After completing Phase 3, provide:

1. A concise summary of the implementation
2. Major files created
3. Major files modified
4. Description of the project-piece mapping
5. Description of project selection and navigation
6. Description of mobile behaviour
7. Description of reduced-motion behaviour
8. Description of WebGL fallback
9. Asset sources and licences, if external assets were used
10. Confirmation that the production build succeeded
11. Any known limitations

Do not only describe the implementation.

Work directly inside the repository.

Create and modify all necessary files.

Do not proceed to Phase 4.

Phase 3 should end with a polished, stable and cinematic Projects experience that connects naturally to the About section and prepares the website for the future Rubik’s Cube Skills universe.
