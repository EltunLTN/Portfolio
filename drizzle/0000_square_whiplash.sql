CREATE TABLE `admin_profiles` (
	`id` text PRIMARY KEY NOT NULL,
	`email` text NOT NULL,
	`role` text DEFAULT 'owner' NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `admin_profiles_email_unique` ON `admin_profiles` (`email`);--> statement-breakpoint
CREATE TABLE `books` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`provider` text NOT NULL,
	`provider_id` text,
	`title` text NOT NULL,
	`subtitle` text,
	`authors` text DEFAULT '[]' NOT NULL,
	`description` text,
	`cover_url` text,
	`thumbnail_url` text,
	`publisher` text,
	`published_date` text,
	`page_count` integer,
	`language` text,
	`isbn_10` text,
	`isbn_13` text,
	`categories` text DEFAULT '[]' NOT NULL,
	`preview_url` text,
	`info_url` text,
	`reading_status` text DEFAULT 'planned' NOT NULL,
	`personal_rating` real,
	`personal_note` text,
	`favourite_quote` text,
	`started_at` text,
	`completed_at` text,
	`featured` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `books_slug_unique` ON `books` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `books_provider_unique` ON `books` (`provider`,`provider_id`);--> statement-breakpoint
CREATE INDEX `books_public_order` ON `books` (`published`,`featured`,`sort_order`,`created_at`);--> statement-breakpoint
CREATE INDEX `books_status` ON `books` (`reading_status`);--> statement-breakpoint
CREATE TABLE `chess_games` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`title` text NOT NULL,
	`pgn` text NOT NULL,
	`event` text,
	`site` text,
	`game_date` text,
	`round` text,
	`white_name` text NOT NULL,
	`black_name` text NOT NULL,
	`white_rating` integer,
	`black_rating` integer,
	`result` text DEFAULT '*' NOT NULL,
	`owner_colour` text,
	`platform` text,
	`platform_game_url` text,
	`time_control` text,
	`eco` text,
	`opening` text,
	`variation` text,
	`initial_fen` text,
	`final_fen` text,
	`analysis_status` text DEFAULT 'not-started' NOT NULL,
	`analysis_progress` integer DEFAULT 0 NOT NULL,
	`analysis_error` text,
	`engine_name` text,
	`engine_version` text,
	`analysis_depth` integer,
	`analysis_preset` text,
	`analysed_at` text,
	`accuracy_white` real,
	`accuracy_black` real,
	`white_summary` text,
	`black_summary` text,
	`brilliant_count` integer DEFAULT 0 NOT NULL,
	`blunder_count` integer DEFAULT 0 NOT NULL,
	`personal_title` text,
	`personal_note` text,
	`featured` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_games_slug_unique` ON `chess_games` (`slug`);--> statement-breakpoint
CREATE INDEX `chess_games_public_order` ON `chess_games` (`published`,`featured`,`sort_order`,`game_date`);--> statement-breakpoint
CREATE INDEX `chess_games_analysis` ON `chess_games` (`analysis_status`);--> statement-breakpoint
CREATE TABLE `chess_moves` (
	`id` text PRIMARY KEY NOT NULL,
	`game_id` text NOT NULL,
	`ply` integer NOT NULL,
	`move_number` integer NOT NULL,
	`colour` text NOT NULL,
	`san` text NOT NULL,
	`lan` text NOT NULL,
	`uci` text NOT NULL,
	`fen_before` text NOT NULL,
	`fen_after` text NOT NULL,
	`evaluation_before` real,
	`evaluation_after` real,
	`mate_before` integer,
	`mate_after` integer,
	`best_move_uci` text,
	`best_move_san` text,
	`principal_variation` text DEFAULT '[]' NOT NULL,
	`centipawn_loss` real,
	`classification` text NOT NULL,
	`explanation` text,
	`is_capture` integer DEFAULT false NOT NULL,
	`is_check` integer DEFAULT false NOT NULL,
	`is_checkmate` integer DEFAULT false NOT NULL,
	`is_promotion` integer DEFAULT false NOT NULL,
	`is_castling` integer DEFAULT false NOT NULL,
	`is_sacrifice_candidate` integer DEFAULT false NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	FOREIGN KEY (`game_id`) REFERENCES `chess_games`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `chess_moves_game_ply_unique` ON `chess_moves` (`game_id`,`ply`);--> statement-breakpoint
CREATE INDEX `chess_moves_public_lookup` ON `chess_moves` (`game_id`,`ply`);--> statement-breakpoint
CREATE INDEX `chess_moves_classification` ON `chess_moves` (`classification`);--> statement-breakpoint
CREATE TABLE `films` (
	`id` text PRIMARY KEY NOT NULL,
	`slug` text NOT NULL,
	`provider` text NOT NULL,
	`provider_id` text,
	`title` text NOT NULL,
	`original_title` text,
	`overview` text,
	`poster_url` text,
	`backdrop_url` text,
	`release_date` text,
	`release_year` integer,
	`runtime` integer,
	`genres` text DEFAULT '[]' NOT NULL,
	`original_language` text,
	`countries` text DEFAULT '[]' NOT NULL,
	`director` text,
	`cast` text DEFAULT '[]' NOT NULL,
	`tmdb_rating` real,
	`tmdb_vote_count` integer,
	`trailer_url` text,
	`external_url` text,
	`watch_status` text DEFAULT 'planned' NOT NULL,
	`personal_rating` real,
	`personal_note` text,
	`watched_at` text,
	`featured` integer DEFAULT false NOT NULL,
	`published` integer DEFAULT false NOT NULL,
	`sort_order` integer DEFAULT 0 NOT NULL,
	`created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL,
	`updated_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `films_slug_unique` ON `films` (`slug`);--> statement-breakpoint
CREATE UNIQUE INDEX `films_provider_unique` ON `films` (`provider`,`provider_id`);--> statement-breakpoint
CREATE INDEX `films_public_order` ON `films` (`published`,`featured`,`sort_order`,`created_at`);--> statement-breakpoint
CREATE INDEX `films_status` ON `films` (`watch_status`);--> statement-breakpoint

-- D1 does not expose PostgreSQL-style row-level security. These read-only
-- views define the anonymous/public boundary; application writes are further
-- protected by verified owner checks on every server action and route.
CREATE VIEW `public_books` AS
SELECT * FROM `books` WHERE `published` = 1;--> statement-breakpoint
CREATE VIEW `public_films` AS
SELECT * FROM `films` WHERE `published` = 1;--> statement-breakpoint
CREATE VIEW `public_chess_games` AS
SELECT * FROM `chess_games` WHERE `published` = 1;--> statement-breakpoint
CREATE VIEW `public_chess_moves` AS
SELECT moves.*
FROM `chess_moves` AS moves
INNER JOIN `chess_games` AS games ON games.`id` = moves.`game_id`
WHERE games.`published` = 1;
