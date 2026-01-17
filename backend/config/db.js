const mysql = require('mysql2');
require('dotenv').config();

const db = mysql.createPool({ // Pakai createPool lebih bagus untuk performa
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

module.exports = db.promise(); // Agar bisa pakai async/await