ALTER TABLE `films` ADD `imdb_id` text;--> statement-breakpoint
ALTER TABLE `films` ADD `import_source` text;--> statement-breakpoint
ALTER TABLE `films` ADD `date_rated` text;--> statement-breakpoint
ALTER TABLE `films` ADD `imdb_rating_snapshot` real;--> statement-breakpoint
ALTER TABLE `films` ADD `imdb_vote_count_snapshot` integer;--> statement-breakpoint
ALTER TABLE `films` ADD `last_imported_at` text;--> statement-breakpoint
ALTER TABLE `films` ADD `last_metadata_sync_at` text;--> statement-breakpoint
CREATE UNIQUE INDEX `films_imdb_id_unique` ON `films` (`imdb_id`);