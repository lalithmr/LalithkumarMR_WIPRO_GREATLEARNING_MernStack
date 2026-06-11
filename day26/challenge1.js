require('dotenv').config();
const mysql = require('mysql2');

// Challenge 1 (Easy): MySQL Integration
// Insert course information into MySQL

const connection = mysql.createConnection({
  host: process.env.MYSQL_HOST || 'localhost',
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'test'
});

connection.connect((err) => {
  if (err) {
    console.error('Error connecting to MySQL:', err.message);
    console.log('Make sure MySQL is running and the database exists.');
    return;
  }
  console.log('Connected to MySQL database.');

  // Create table if it doesn't exist
  const createTableQuery = `
    CREATE TABLE IF NOT EXISTS courses (
      id INT AUTO_INCREMENT PRIMARY KEY,
      title VARCHAR(255) NOT NULL,
      description TEXT,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `;

  connection.query(createTableQuery, (err) => {
    if (err) {
      console.error('Error creating table:', err);
      connection.end();
      return;
    }
    
    // Insert new course data
    const insertQuery = `INSERT INTO courses (title, description) VALUES (?, ?)`;
    const courseData = ['Node.js Fundamentals', 'Learn the basics of Node.js and Express'];

    connection.query(insertQuery, courseData, (err, results) => {
      if (err) {
        console.error('Error inserting course:', err);
      } else {
        console.log('INSERT INTO courses successful. Insert ID:', results.insertId);
      }
      connection.end();
    });
  });
});
