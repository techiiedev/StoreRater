-- StoreRater
-- Migration: 001_initial_schema
-- Database: MySQL 8.0+

CREATE DATABASE IF NOT EXISTS store_rater
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE store_rater;


-- 1. Schema migration tracking


CREATE TABLE IF NOT EXISTS schema_migrations (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
    migration_name VARCHAR(255) NOT NULL UNIQUE,
    applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;


-- 2. Users table


CREATE TABLE IF NOT EXISTS users (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(60) NOT NULL,
    email VARCHAR(255) NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    address VARCHAR(400) NOT NULL,

    role ENUM(
        'admin',
        'user',
        'store_owner'
    ) NOT NULL DEFAULT 'user',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_users_email UNIQUE (email),

    CONSTRAINT chk_users_name_length
        CHECK (CHAR_LENGTH(name) BETWEEN 20 AND 60),

    CONSTRAINT chk_users_address_length
        CHECK (CHAR_LENGTH(address) <= 400),

    INDEX idx_users_name (name),
    INDEX idx_users_role (role),
    INDEX idx_users_created_at (created_at)

) ENGINE=InnoDB;


-- 3. Stores table


CREATE TABLE IF NOT EXISTS stores (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    owner_user_id BIGINT UNSIGNED NOT NULL,

    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    address VARCHAR(400) NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_stores_email UNIQUE (email),

    CONSTRAINT fk_stores_owner
        FOREIGN KEY (owner_user_id)
        REFERENCES users(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT chk_stores_address_length
        CHECK (CHAR_LENGTH(address) <= 400),

    INDEX idx_stores_name (name),
    INDEX idx_stores_owner (owner_user_id),
    INDEX idx_stores_address (address)

) ENGINE=InnoDB;


-- 4. Ratings table


CREATE TABLE IF NOT EXISTS ratings (
    id BIGINT UNSIGNED AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT UNSIGNED NOT NULL,
    store_id BIGINT UNSIGNED NOT NULL,

    rating TINYINT UNSIGNED NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT uq_user_store_rating
        UNIQUE (user_id, store_id),

    CONSTRAINT chk_rating_range
        CHECK (rating BETWEEN 1 AND 5),

    CONSTRAINT fk_ratings_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    CONSTRAINT fk_ratings_store
        FOREIGN KEY (store_id)
        REFERENCES stores(id)
        ON UPDATE CASCADE
        ON DELETE RESTRICT,

    INDEX idx_ratings_store (store_id),
    INDEX idx_ratings_user (user_id),
    INDEX idx_ratings_created_at (created_at)

) ENGINE=InnoDB;


INSERT INTO schema_migrations (migration_name)
VALUES ('001_initial_schema');

