USE recycling_candidates;

-- Sample candidates
INSERT INTO candidates (name, experience_years, skills) VALUES
('Amit Sharma', 8, 'Operations Management, Safety Compliance, Team Leadership'),
('Riya Sen', 5, 'Sustainability, Waste Processing, Data Reporting'),
('Arjun Mehta', 10, 'Crisis Handling, Process Optimization, Workforce Planning');

-- Sample evaluations
INSERT INTO evaluations (
    candidate_id,
    crisis_management_score,
    sustainability_score,
    team_motivation_score
) VALUES
(1, 85, 78, 90),
(2, 70, 92, 75),
(3, 95, 80, 88);
