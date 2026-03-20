const mysql = require('mysql2');
require('dotenv').config();

// Создание пула подключений
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASS || '',
    database: process.env.DB_NAME || 'my_blog_db',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0
});

// Проверка подключения
pool.getConnection((err, connection) => {
    if (err) {
        console.error('Ошибка подключения к MySQL:', err.message);
    } else {
        console.log('MySQL подключён');
        connection.release();
    }
});

// Экспорт промисифицированной версии для удобства
const promisePool = pool.promise();

module.exports = promisePool;
