-- Codeforge database schema (MySQL 8, utf8mb4)
-- mysql -u <user> -p <db> < db/schema.sql

CREATE TABLE IF NOT EXISTS services (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(80) NOT NULL,
  number VARCHAR(8) NOT NULL,
  title VARCHAR(120) NOT NULL,
  card_title VARCHAR(120) NOT NULL DEFAULT '',
  headline VARCHAR(220) NOT NULL DEFAULT '',
  summary TEXT NOT NULL,
  description TEXT NOT NULL,
  scope_title VARCHAR(160) NOT NULL DEFAULT '',
  scope_intro VARCHAR(1000) NOT NULL DEFAULT '',
  features JSON NULL,
  cta_title VARCHAR(200) NOT NULL DEFAULT '',
  cta_text VARCHAR(1000) NOT NULL DEFAULT '',
  cta_label VARCHAR(120) NOT NULL DEFAULT '',
  metric_value VARCHAR(32) NOT NULL DEFAULT '',
  metric_label VARCHAR(140) NOT NULL DEFAULT '',
  from_price VARCHAR(40) NOT NULL DEFAULT '',
  included JSON NOT NULL,
  stages JSON NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_services_slug (slug),
  KEY idx_services_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS service_tech (
  service_id INT UNSIGNED NOT NULL,
  name VARCHAR(60) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (service_id, name),
  CONSTRAINT fk_service_tech_service FOREIGN KEY (service_id) REFERENCES services (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS case_studies (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(80) NOT NULL,
  number VARCHAR(8) NOT NULL,
  client VARCHAR(120) NOT NULL,
  industry VARCHAR(80) NOT NULL,
  type VARCHAR(80) NOT NULL,
  title VARCHAR(200) NOT NULL,
  metric_value VARCHAR(32) NOT NULL,
  metric_label VARCHAR(140) NOT NULL,
  cover_image VARCHAR(255) NOT NULL,
  body JSON NOT NULL,
  featured TINYINT(1) NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_case_studies_slug (slug),
  KEY idx_case_studies_sort (sort_order),
  KEY idx_case_studies_featured (featured)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS clients (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  name VARCHAR(120) NOT NULL,
  result VARCHAR(160) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_clients_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS team_members (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(80) NOT NULL,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(120) NOT NULL,
  bio TEXT NOT NULL,
  photo VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_team_slug (slug),
  KEY idx_team_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS reviews (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  client VARCHAR(120) NOT NULL,
  author VARCHAR(120) NOT NULL,
  author_role VARCHAR(120) NOT NULL,
  avatar VARCHAR(255) NOT NULL DEFAULT '',
  initials VARCHAR(4) NOT NULL DEFAULT '',
  quote TEXT NOT NULL,
  pr_number INT NOT NULL,
  pr_title VARCHAR(200) NOT NULL,
  filename VARCHAR(160) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_reviews_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS pricing_plans (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(80) NOT NULL,
  name VARCHAR(120) NOT NULL,
  tagline VARCHAR(200) NOT NULL,
  price INT NOT NULL,
  billing_label VARCHAR(60) NOT NULL,
  is_popular TINYINT(1) NOT NULL DEFAULT 0,
  cta_label VARCHAR(80) NOT NULL,
  base_price INT NOT NULL DEFAULT 0,
  engineer_price INT NOT NULL DEFAULT 0,
  engineers_default INT NOT NULL DEFAULT 0,
  designer_addon INT NOT NULL DEFAULT 0,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_plans_slug (slug),
  KEY idx_plans_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS plan_features (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  plan_id INT UNSIGNED NOT NULL,
  text VARCHAR(200) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_plan_features_plan (plan_id, sort_order),
  CONSTRAINT fk_plan_features_plan FOREIGN KEY (plan_id) REFERENCES pricing_plans (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS faqs (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  question VARCHAR(255) NOT NULL,
  answer TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_faqs_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS blog_posts (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  slug VARCHAR(120) NOT NULL,
  category VARCHAR(60) NOT NULL,
  read_minutes INT NOT NULL,
  published_at DATE NOT NULL,
  title VARCHAR(200) NOT NULL,
  excerpt TEXT NOT NULL,
  body MEDIUMTEXT NOT NULL,
  cover_image VARCHAR(255) NOT NULL,
  author VARCHAR(120) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  UNIQUE KEY uq_posts_slug (slug),
  KEY idx_posts_published (published_at)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS tech_tools (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  monogram VARCHAR(4) NOT NULL,
  name VARCHAR(80) NOT NULL,
  category VARCHAR(40) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_tools_sort (sort_order),
  KEY idx_tools_category (category)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS process_steps (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  number VARCHAR(8) NOT NULL,
  title VARCHAR(80) NOT NULL,
  week_range VARCHAR(40) NOT NULL,
  summary TEXT NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_process_sort (sort_order)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS process_tickets (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  step_id INT UNSIGNED NOT NULL,
  code VARCHAR(20) NOT NULL,
  title VARCHAR(120) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0,
  PRIMARY KEY (id),
  KEY idx_tickets_step (step_id, sort_order),
  CONSTRAINT fk_tickets_step FOREIGN KEY (step_id) REFERENCES process_steps (id) ON DELETE CASCADE
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_stats (
  `key` VARCHAR(60) NOT NULL,
  value VARCHAR(60) NOT NULL,
  label VARCHAR(140) NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS commit_activity (
  day DATE NOT NULL,
  commits INT NOT NULL DEFAULT 0,
  PRIMARY KEY (day),
  KEY idx_commits_commits (commits)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS site_settings (
  `key` VARCHAR(60) NOT NULL,
  value TEXT NOT NULL,
  PRIMARY KEY (`key`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS leads (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  plan_slug VARCHAR(80) NULL,
  message TEXT NULL,
  source_page VARCHAR(160) NOT NULL DEFAULT '',
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  ip_hash CHAR(64) NOT NULL DEFAULT '',
  PRIMARY KEY (id),
  KEY idx_leads_created (created_at),
  KEY idx_leads_ip (ip_hash, created_at),
  KEY idx_leads_plan (plan_slug)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS admin_users (
  id INT UNSIGNED NOT NULL AUTO_INCREMENT,
  email VARCHAR(255) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  UNIQUE KEY uq_admin_email (email)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
