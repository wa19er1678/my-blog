const jwt = require('jsonwebtoken');
const User = require('../models/User.model');

// Генерация JWT токена
const generateToken = (user) => {
    return jwt.sign(
        { id: user.id, email: user.email, username: user.username },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRE || '7d' }
    );
};

// Регистрация пользователя
exports.register = async (req, res, next) => {
    try {
        const { username, email, password } = req.body;
        
        // Валидация
        if (!username || !email || !password) {
            return res.status(400).json({ error: 'Все поля обязательны' });
        }
        
        if (password.length < 6) {
            return res.status(400).json({ error: 'Пароль должен быть не менее 6 символов' });
        }
        
        // Проверка существующего пользователя
        const existingUser = await User.findByEmail(email);
        if (existingUser) {
            return res.status(400).json({ error: 'Email уже зарегистрирован' });
        }
        
        const existingUsername = await User.findByUsername(username);
        if (existingUsername) {
            return res.status(400).json({ error: 'Имя пользователя занято' });
        }
        
        // Создание пользователя
        const user = await User.create({ username, email, password });
        
        // Генерация токена
        const token = generateToken(user);
        
        res.status(201).json({
            message: 'Пользователь успешно зарегистрирован',
            user,
            token
        });
    } catch (error) {
        next(error);
    }
};

// Вход пользователя
exports.login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        
        // Валидация
        if (!email || !password) {
            return res.status(400).json({ error: 'Email и пароль обязательны' });
        }
        
        // Поиск пользователя
        const user = await User.findByEmail(email);
        if (!user) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }
        
        // Проверка пароля
        const isValid = await User.verifyPassword(password, user.password);
        if (!isValid) {
            return res.status(401).json({ error: 'Неверный email или пароль' });
        }
        
        // Генерация токена
        const token = generateToken({
            id: user.id,
            email: user.email,
            username: user.username
        });
        
        res.json({
            message: 'Вход выполнен успешно',
            user: {
                id: user.id,
                username: user.username,
                email: user.email
            },
            token
        });
    } catch (error) {
        next(error);
    }
};

// Получение профиля текущего пользователя
exports.getProfile = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
        
        res.json({ user });
    } catch (error) {
        next(error);
    }
};

// Обновление профиля
exports.updateProfile = async (req, res, next) => {
    try {
        const { username, email } = req.body;
        
        const updated = await User.update(req.user.id, { username, email });
        if (!updated) {
            return res.status(404).json({ error: 'Пользователь не найден' });
        }
        
        res.json({ message: 'Профиль обновлён' });
    } catch (error) {
        next(error);
    }
};

// Выход из системы (клиент должен удалить токен)
exports.logout = async (req, res, next) => {
    try {
        // В реальном приложении здесь можно добавить токен в чёрный список
        res.json({ message: 'Выход выполнен успешно' });
    } catch (error) {
        next(error);
    }
};
