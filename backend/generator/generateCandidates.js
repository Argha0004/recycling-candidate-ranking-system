import { faker } from '@faker-js/faker';
import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

const TOTAL_CANDIDATES = 50;

const skillsPool = [
  "Java", "Python", "Node.js", "SQL",
  "System Design", "AWS", "Docker",
  "Cybersecurity", "Blockchain", "IoT"
];

(async () => {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
  });

  for (let i = 0; i < TOTAL_CANDIDATES; i++) {
    const name = faker.person.fullName();
    const experience = faker.number.int({ min: 0, max: 15 });
    const skills = faker.helpers.arrayElements(skillsPool, 3).join(', ');

    await connection.execute(
      `INSERT INTO candidates (name, experience_years, skills)
       VALUES (?, ?, ?)`,
      [name, experience, skills]
    );
  }

  console.log("✅ Candidates generated successfully");
  await connection.end();
})();
