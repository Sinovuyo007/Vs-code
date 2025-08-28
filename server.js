const express = require('express');
const mysql = require('mysql2');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3301;

// Database connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'password', 
  database: 'company'
});

db.connect(err => {
  if (err) throw err;
  console.log('Connected to MySQL database.');
});

// Middleware
app.use(cors());
app.use(express.json()); // Add this to parse JSON bodies
app.use(express.static(path.join(__dirname, 'public')));//this for the html and js files

// Routes
app.get('/employees', (req, res) => {
  const sql = `
    SELECT 
    *
    FROM employees;
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});