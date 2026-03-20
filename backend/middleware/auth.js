const jwt = require('jsonwebtoken');

// Middleware для проверки JWT токена
const auth = (req, res, next) => {
    try {
        // Получаем токен из заголовка Authorization
        const authHeader = req.headers.authorization;
        
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ error: 'Токен не предоставлен' });
        }
        
        const token = authHeader.split(' ')[1];
        
        // Верификация токена
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        // Добавляем пользователя в запрос
        req.user = decoded;
        
        next();
    } catch (error) {
        if (error.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Токен истёк' });
        }
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Неверный токен' });
        }
        return res.status(500).json({ error: 'Ошибка авторизации' });
    }
};

// Опциональный middleware - не требует авторизацию, но добавляет user если есть токен
const optionalAuth = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;
        
        if (authHeader && authHeader.startsWith('Bearer ')) {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            req.user = decoded;
        }
    } catch (error) {
        // Игнорируем ошибки токена для опциональной авторизации
    }
    next();
};

module.exports = { auth, optionalAuth };
