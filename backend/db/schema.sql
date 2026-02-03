-- ============================================
-- Database: Recycling Production Line Manager
-- MySQL 8+
-- ============================================

CREATE DATABASE IF NOT EXISTS recycling_candidates;
USE recycling_candidates;

-- -------------------------------
-- Table: candidates
-- -------------------------------
CREATE TABLE candidates (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    experience_years INT NOT NULL,
    skills TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- -------------------------------
-- Table: evaluations
-- -------------------------------
CREATE TABLE evaluations (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT NOT NULL,
    crisis_management_score INT CHECK (crisis_management_score BETWEEN 0 AND 100),
    sustainability_score INT CHECK (sustainability_score BETWEEN 0 AND 100),
    team_motivation_score INT CHECK (team_motivation_score BETWEEN 0 AND 100),
    total_score INT GENERATED ALWAYS AS (
        crisis_management_score +
        sustainability_score +
        team_motivation_score
    ) STORED,
    evaluated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_candidate_eval
        FOREIGN KEY (candidate_id)
        REFERENCES candidates(id)
        ON DELETE CASCADE
);

-- -------------------------------
-- Table: rankings
-- -------------------------------
CREATE TABLE rankings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    candidate_id INT UNIQUE,
    total_score INT NOT NULL,
    rank_position INT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT fk_candidate_rank
        FOREIGN KEY (candidate_id)
        REFERENCES candidates(id)
        ON DELETE CASCADE
);

-- -------------------------------
-- Indexes for performance
-- -------------------------------
CREATE INDEX idx_total_score ON evaluations(total_score);
CREATE INDEX idx_rank_position ON rankings(rank_position);

-- -------------------------------
-- Trigger: Auto-update rankings
-- -------------------------------
DELIMITER $$

CREATE TRIGGER after_evaluation_insert
AFTER INSERT ON evaluations
FOR EACH ROW
BEGIN
    -- Insert or update candidate total score
    INSERT INTO rankings (candidate_id, total_score)
    VALUES (NEW.candidate_id, NEW.total_score)
    ON DUPLICATE KEY UPDATE
        total_score = NEW.total_score,
        updated_at = CURRENT_TIMESTAMP;

    -- Recalculate ranking positions
    SET @rank := 0;
    UPDATE rankings r
    JOIN (
        SELECT candidate_id, total_score,
               (@rank := @rank + 1) AS new_rank
        FROM rankings
        ORDER BY total_score DESC
    ) ranked
    ON r.candidate_id = ranked.candidate_id
    SET r.rank_position = ranked.new_rank;
END$$

DELIMITER ;
