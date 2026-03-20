require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');

// Импорт маршрутов
const authRoutes = require('./routes/auth.routes');
const postRoutes = require('./routes/post.routes');
const commentRoutes = require('./routes/comment.routes');
const likeRoutes = require('./routes/like.routes');

// Импорт конфигурации базы данных
const db = require('./config/database');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Статические файлы (для загруженных изображений)
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Проверка подключения к базе данных
db.getConnection((err, connection) => {
    if (err) {
        console.error('❌ Ошибка подключения к базе данных:', err.message);
    } else {
        console.log('✅ Подключение к базе данных успешно');
        connection.release();
    }
});

// Маршруты API
app.use('/api/auth', authRoutes);
app.use('/api/posts', postRoutes);
app.use('/api/posts', commentRoutes);
app.use('/api/posts', likeRoutes);

// Корневой маршрут
app.get('/api', (req, res) => {
    res.json({
        message: 'My Blog API',
        version: '1.0.0',
        endpoints: {
            auth: '/api/auth',
            posts: '/api/posts',
            comments: '/api/posts/:postId/comments',
            likes: '/api/posts/:postId/like'
        }
    });
});

// Корневой маршрут для браузера
app.get('/', (req, res) => {
    res.json({
        message: 'Добро пожаловать в My Blog API!',
        version: '1.0.0',
        frontend: 'http://localhost:3000',
        endpoints: {
            auth: '/api/auth',
            posts: '/api/posts',
            comments: '/api/posts/:postId/comments',
            likes: '/api/posts/:postId/like'
        }
    });
});

// Обработка 404
app.use((req, res) => {
    res.status(404).json({ error: 'Маршрут не найден' });
});

// Глобальная обработка ошибок
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(err.status || 500).json({
        error: err.message || 'Внутренняя ошибка сервера'
    });
});

// Запуск сервера
app.listen(PORT, () => {
    console.log(`🚀 Сервер запущен на порту ${PORT}`);
    console.log(`📡 API доступно по адресу: http://localhost:${PORT}/api`);
});

module.exports = app;
