CREATE TABLE IF NOT EXISTS `chess_connections` (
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
CREATE UNIQUE INDEX IF NOT EXISTS `chess_connections_provider_unique` ON `chess_connections` (`provider`);
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS `chess_import_runs` (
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
CREATE INDEX IF NOT EXISTS `chess_import_runs_provider` ON `chess_import_runs` (`provider`, `created_at`);
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS `projects` (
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
CREATE UNIQUE INDEX IF NOT EXISTS `projects_slug_unique` ON `projects` (`slug`);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `projects_github_repo_id_unique` ON `projects` (`github_repo_id`);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `projects_github_repo_unique` ON `projects` (`github_owner`, `github_repo`);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `projects_public_order` ON `projects` (`published`, `featured`, `sort_order`);
--> statement-breakpoint
CREATE VIEW IF NOT EXISTS `public_projects` AS SELECT * FROM `projects` WHERE `published` = 1;
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS `contact_rate_limits` (
  `id` text PRIMARY KEY NOT NULL,
  `ip_hash` text NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS `contact_rate_limits_ip_time` ON `contact_rate_limits` (`ip_hash`, `created_at`);
--> statement-breakpoint

CREATE TABLE IF NOT EXISTS `contact_submissions` (
  `id` text PRIMARY KEY NOT NULL,
  `request_hash` text NOT NULL,
  `idempotency_key` text NOT NULL,
  `provider_id` text,
  `status` text DEFAULT 'pending' NOT NULL,
  `created_at` text DEFAULT CURRENT_TIMESTAMP NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `contact_submissions_request_hash_unique` ON `contact_submissions` (`request_hash`);
--> statement-breakpoint
CREATE UNIQUE INDEX IF NOT EXISTS `contact_submissions_idempotency_unique` ON `contact_submissions` (`idempotency_key`);
--> statement-breakpoint

PRAGMA optimize;
