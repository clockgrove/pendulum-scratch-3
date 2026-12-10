-- A per-note counter, incremented by `notes bump-m121019092 <id>` (src/commands/bump-m121019092.mjs).
ALTER TABLE notes ADD COLUMN m121019092_count INTEGER NOT NULL DEFAULT 0;
