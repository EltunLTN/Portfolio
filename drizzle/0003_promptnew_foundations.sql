ALTER TABLE `chess_games` ADD `provider_game_id` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `provider_archive` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `provider_white_username` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `provider_black_username` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `provider_end_time` integer;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `provider_synced_at` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `pgn_hash` text;
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `variant` text NOT NULL DEFAULT 'standard';
--> statement-breakpoint
ALTER TABLE `chess_games` ADD `analysis_multi_pv` integer;
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_games_provider_id_unique` ON `chess_games` (`platform`, `provider_game_id`);
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_games_provider_url_unique` ON `chess_games` (`platform_game_url`);
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_games_pgn_hash_unique` ON `chess_games` (`pgn_hash`);
--> statement-breakpoint

CREATE TABLE `chess_connections` (
  `id` text PRIMARY KEY NOT NULL,
  `provider` text NOT NULL,
  `username` text NOT NULL,
  `last_archive` text,
  `last_game_at` integer,
  `last_synced_at` text,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_connections_provider_unique` ON `chess_connections` (`provider`);
--> statement-breakpoint

CREATE TABLE `chess_import_runs` (
  `id` text PRIMARY KEY NOT NULL,
  `provider` text NOT NULL,
  `username` text,
  `status` text NOT NULL,
  `cursor` text,
  `discovered` integer DEFAULT 0 NOT NULL,
  `imported` integer DEFAULT 0 NOT NULL,
  `skipped` integer DEFAULT 0 NOT NULL,
  `error_code` text,
  `completed_at` text,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `chess_import_runs_provider` ON `chess_import_runs` (`provider`, `created_at`);
--> statement-breakpoint

CREATE TABLE `projects` (
  `id` text PRIMARY KEY NOT NULL,
  `slug` text NOT NULL,
  `title` text NOT NULL,
  `short_description` text,
  `full_description` text,
  `problem` text,
  `solution` text,
  `role` text,
  `key_features_json` text DEFAULT '[]' NOT NULL,
  `technologies_json` text DEFAULT '[]' NOT NULL,
  `languages_json` text DEFAULT '[]' NOT NULL,
  `topics_json` text DEFAULT '[]' NOT NULL,
  `challenges_json` text DEFAULT '[]' NOT NULL,
  `lessons_json` text DEFAULT '[]' NOT NULL,
  `github_owner` text NOT NULL,
  `github_repo` text NOT NULL,
  `github_repo_id` text,
  `github_url` text NOT NULL,
  `live_url` text,
  `proposed_live_url` text,
  `live_url_status` text DEFAULT 'pending' NOT NULL,
  `readme_markdown` text,
  `default_branch` text,
  `licence` text,
  `stars` integer DEFAULT 0 NOT NULL,
  `forks` integer DEFAULT 0 NOT NULL,
  `cover_url` text,
  `screenshots_json` text DEFAULT '[]' NOT NULL,
  `metadata_complete` integer DEFAULT 1 NOT NULL,
  `featured` integer DEFAULT 0 NOT NULL,
  `published` integer DEFAULT 0 NOT NULL,
  `sort_order` integer DEFAULT 0 NOT NULL,
  `github_created_at` text,
  `github_updated_at` text,
  `last_synced_at` text,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
  `updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `projects_slug_unique` ON `projects` (`slug`);
--> statement-breakpoint
CREATE UNIQUE INDEX `projects_github_repo_id_unique` ON `projects` (`github_repo_id`);
--> statement-breakpoint
CREATE UNIQUE INDEX `projects_github_repo_unique` ON `projects` (`github_owner`, `github_repo`);
--> statement-breakpoint
CREATE INDEX `projects_public_order` ON `projects` (`published`, `featured`, `sort_order`);
--> statement-breakpoint
CREATE VIEW `public_projects` AS SELECT * FROM `projects` WHERE `published` = 1;
--> statement-breakpoint

CREATE TABLE `contact_rate_limits` (
  `id` text PRIMARY KEY NOT NULL,
  `ip_hash` text NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX `contact_rate_limits_ip_time` ON `contact_rate_limits` (`ip_hash`, `created_at`);
--> statement-breakpoint
CREATE TABLE `contact_submissions` (
  `id` text PRIMARY KEY NOT NULL,
  `request_hash` text NOT NULL,
  `idempotency_key` text NOT NULL,
  `provider_id` text,
  `status` text DEFAULT 'pending' NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `contact_submissions_request_hash_unique` ON `contact_submissions` (`request_hash`);
--> statement-breakpoint
CREATE UNIQUE INDEX `contact_submissions_idempotency_unique` ON `contact_submissions` (`idempotency_key`);
--> statement-breakpoint

INSERT INTO `projects` (`id`,`slug`,`title`,`short_description`,`full_description`,`problem`,`solution`,`role`,`key_features_json`,`technologies_json`,`languages_json`,`github_owner`,`github_repo`,`github_repo_id`,`github_url`,`proposed_live_url`,`default_branch`,`licence`,`featured`,`published`,`sort_order`,`last_synced_at`) VALUES
('project-car-price','car-price-predictor','Car Price Predictor','A Flask interface serving a Random Forest pipeline trained on Azerbaijani vehicle listings.','An end-to-end learning project covering data collection, tabular preprocessing, model training, persistence and an HTTP prediction interface.','Vehicle prices depend on mixed categorical and numeric attributes that require consistent preprocessing.','A scikit-learn Pipeline one-hot encodes make and model, passes numeric features through, and fits a Random Forest regressor to log-transformed prices.','Implemented the scraper, training pipeline, persisted model and Flask prediction flow.','["Vehicle-data collection","Model training pipeline","Make/model dependent form","JSON prediction endpoint"]','["Python","Flask","scikit-learn","Pandas","NumPy","Beautiful Soup"]','["Python","HTML"]','EltunLTN','car-price-predictor','1054040280','https://github.com/EltunLTN/car-price-predictor','https://car-price.probabil.dpdns.org','main',NULL,1,1,10,CURRENT_TIMESTAMP),
('project-finance','finance-project','SmartBank Finance Project','A Django learning project for bank accounts, account types and transaction records.','A compact server-rendered finance application built around Django models, authentication primitives and account dashboards.','Financial records need explicit ownership, account state and transaction relationships.','Django models connect users, account types, bank accounts and indexed transactions, with server-rendered account views.','Designed the data model and Django views/templates as an academic implementation.','["Account types","User-owned bank accounts","Account status","Transaction records","Django admin foundation"]','["Python","Django","SQLite","HTML","CSS"]','["Python","HTML","CSS"]','EltunLTN','finance-project','1110525855','https://github.com/EltunLTN/finance-project','https://finance.probabil.dpdns.org','main',NULL,0,1,20,CURRENT_TIMESTAMP),
('project-gesture','gesture-login','Gesture Login','A webcam-based V-sign authentication prototype using MediaPipe landmarks.','A local computer-vision prototype that detects hand landmarks and grants access when the configured gesture is observed.','Password-free experiments need a repeatable way to turn camera frames into an explicit authentication signal.','OpenCV captures the camera stream while MediaPipe landmarks are reduced to finger states and matched to supported gesture patterns.','Implemented the landmark rules, camera loop and login verification prototype.','["Live camera capture","Hand landmark detection","Finger-state rules","V-sign verification"]','["Python","OpenCV","MediaPipe","NumPy"]','["Python"]','EltunLTN','Gesture-Login','1109130820','https://github.com/EltunLTN/Gesture-Login','https://gesture-login.probabil.dpdns.org','main','MIT',0,1,30,CURRENT_TIMESTAMP),
('project-rps','rock-paper-scissors-ai','Rock Paper Scissors AI Challenge','A Flask webcam game that recognises hand gestures and tracks a first-to-five match.','An interactive computer-vision demo combining MediaPipe gesture rules with a streamed Flask camera view and game state.','A familiar game creates a concrete way to test real-time gesture recognition and feedback.','Landmarks are classified as rock, paper or scissors, compared with a random computer move, and returned through a live video stream.','Built the gesture classifier, Flask stream, scoring logic and browser UI.','["Rock/paper/scissors gestures","Live MJPEG stream","Round scoring","Reset endpoint"]','["Python","Flask","OpenCV","MediaPipe","JavaScript"]','["Python","HTML","CSS","JavaScript"]','EltunLTN','Rock-Paper-Scissors-AI-Challenge','1109124358','https://github.com/EltunLTN/Rock-Paper-Scissors-AI-Challenge','https://rps-ai.probabil.dpdns.org','main','MIT',0,1,40,CURRENT_TIMESTAMP),
('project-rental','car-rental-system','Car Rental Management System','A tested FastAPI and React system for vehicle inventory, clients, rentals and cost strategies.','A full-stack course project organised as a modular monolith with service and repository layers, a TypeScript SPA and PostgreSQL persistence.','Rental operations combine inventory availability, customer records, pricing rules and recoverable data changes.','FastAPI exposes domain services and PostgreSQL repositories; Strategy and Decorator patterns calculate costs while React Query powers the management interface.','Contributed to the domain architecture, API, persistence, validation, tests and frontend workflows.','["Vehicle and client management","Rental lifecycle","Pricing strategies","Soft-delete recovery","Dashboard","JWT authentication","Automated tests"]','["Python","FastAPI","PostgreSQL","React","TypeScript","Docker","Pytest","Vitest"]','["TypeScript","Python"]','EltunLTN','car-rental-system','1102502357','https://github.com/EltunLTN/car-rental-system','https://car-rental.probabil.dpdns.org','main','MIT',1,1,50,CURRENT_TIMESTAMP),
('project-red-pill','red-pill','Kairo Platform Foundation','A Next.js architecture scaffold for a DIM-aligned education platform in Azerbaijan.','A private, production-oriented foundation separating public, authentication, student and admin route boundaries with modular education, payments and audit domains.','An education platform needs clear permission, import, payment and audit boundaries before feature expansion.','Next.js modules, Prisma models and central permission contracts provide the foundation for student and admin experiences and future DIM workflows.','Structured the application boundaries, domain modules, permissions and persistence foundation.','["Role and permission boundaries","Student/admin route shells","DIM import contracts","Payment lifecycle schema","Audit models"]','["Next.js","TypeScript","PostgreSQL","Prisma","Tailwind CSS"]','["TypeScript","TSX"]','EltunLTN','Red-Pill','1204641171','https://github.com/EltunLTN/Red-Pill','https://red-pill.probabil.dpdns.org','main',NULL,0,1,60,CURRENT_TIMESTAMP),
('project-chess-api','ff-php','Chess Tournament Manager API','A Flask-RESTX and SQLite API for players, games and Elo updates.','A small REST service that records tournament results, maintains player ratings and exposes a leaderboard through documented JSON endpoints.','Tournament records need consistent game validation and rating updates.','A single Flask service persists players and games in SQLite, applies the standard expected-score formula with K=32, and documents endpoints with Swagger UI.','Implemented the schema, CRUD endpoints, game constraints and Elo update logic.','["Player CRUD","Game recording","Automatic Elo updates","Leaderboard","Swagger documentation"]','["Python","Flask","Flask-RESTX","SQLite"]','["Python"]','EltunLTN','ff-php','1217822852','https://github.com/EltunLTN/ff-php','https://ff-php.probabil.dpdns.org','main',NULL,0,1,70,CURRENT_TIMESTAMP),
('project-arsen','arsen-ai','AI Arsen / BakıFlow','A traffic-signal dashboard and intersection simulation with live WebSocket state.','A hackathon-scale traffic-control demo pairing a FastAPI data stream with browser dashboards and a standalone Matplotlib simulation.','Traffic operators need a clear view of changing intersection load and a way to switch regimes during emergency conditions.','The backend streams four-intersection state over WebSocket; dashboard charts and simulation views expose timing and emergency-mode changes.','Built the simulation logic, FastAPI stream and dashboard experiences.','["Four-intersection state","WebSocket updates","Emergency mode","Signal regime switching","Chart dashboards","Desktop simulation"]','["Python","FastAPI","WebSocket","Matplotlib","Chart.js","HTML"]','["Python","HTML"]','EltunLTN','ArsenAI','1220901148','https://github.com/EltunLTN/ArsenAI','https://arsen-ai.probabil.dpdns.org','main',NULL,1,1,80,CURRENT_TIMESTAMP),
('project-codeproof','codeproof-v2','Sherlock AI','An explainable code-forensics assessment demo separating correctness from behavioural risk.','A presentation-ready system that runs bounded Python checks and models aggregate coding-session behaviour with a reproducible Random Forest trained on synthetic sessions.','Traditional autograders evaluate correctness but do not explain how a coding session developed.','The product keeps test correctness separate from an 18-feature behaviour model, then presents probabilities, evidence and a human-review notice instead of making an accusation.','Built the React experience, bounded Python checker, feature pipeline, synthetic training workflow, scoring model and tests.','["Five Python tasks","Visible and hidden tests","18 aggregate behaviour features","Explainable risk report","Instructor analytics","Local drafts and attempts"]','["React","TypeScript","Python","Random Forest","scikit-learn","vinext"]','["TypeScript","Python","TSX"]','EltunLTN','CodeProof-v2','1309881924','https://github.com/EltunLTN/CodeProof-v2','https://codeproof.probabil.dpdns.org','main',NULL,1,1,90,CURRENT_TIMESTAMP);
