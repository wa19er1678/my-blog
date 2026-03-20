const db = require('../config/database');
const bcrypt = require('bcryptjs');

class User {
    // Создание нового пользователя
    static async create({ username, email, password }) {
        const hashedPassword = await bcrypt.hash(password, 10);
        
        const [result] = await db.query(
            'INSERT INTO users (username, email, password) VALUES (?, ?, ?)',
            [username, email, hashedPassword]
        );
        
        return { id: result.insertId, username, email };
    }
    
    // Поиск пользователя по email
    static async findByEmail(email) {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE email = ?',
            [email]
        );
        return rows[0] || null;
    }
    
    // Поиск пользователя по username
    static async findByUsername(username) {
        const [rows] = await db.query(
            'SELECT * FROM users WHERE username = ?',
            [username]
        );
        return rows[0] || null;
    }
    
    // Поиск пользователя по ID
    static async findById(id) {
        const [rows] = await db.query(
            'SELECT id, username, email, created_at FROM users WHERE id = ?',
            [id]
        );
        return rows[0] || null;
    }
    
    // Проверка пароля
    static async verifyPassword(plainPassword, hashedPassword) {
        return await bcrypt.compare(plainPassword, hashedPassword);
    }
    
    // Обновление пользователя
    static async update(id, { username, email }) {
        const [result] = await db.query(
            'UPDATE users SET username = ?, email = ? WHERE id = ?',
            [username, email, id]
        );
        return result.affectedRows > 0;
    }
    
    // Удаление пользователя
    static async delete(id) {
        const [result] = await db.query(
            'DELETE FROM users WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }
}

module.exports = User;
