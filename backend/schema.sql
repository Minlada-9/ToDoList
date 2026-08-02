-- Reference only: AdonisJS/Lucid manages this table automatically via
-- migrations (database/migrations/1_todos.ts). Run `node ace migration:run`
-- instead of executing this file by hand. Kept here for documentation and
-- for anyone inspecting the schema directly in phpMyAdmin / a MySQL client.

CREATE TABLE IF NOT EXISTS todos (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    title       VARCHAR(255) NOT NULL,
    is_done     BOOLEAN NOT NULL DEFAULT FALSE,
    created_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at  TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
