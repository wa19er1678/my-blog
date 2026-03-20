const db = require('../config/database');

class Comment {
    // Получение всех комментариев для поста
    static async findByPostId(postId) {
        const [rows] = await db.query(`
            SELECT c.*, u.username as author
            FROM comments c
            JOIN users u ON c.user_id = u.id
            WHERE c.post_id = ?
            ORDER BY c.created_at ASC
        `, [postId]);
        return rows;
    }
    
    // Получение комментария по ID
    static async findById(id) {
        const [rows] = await db.query(`
            SELECT c.*, u.username as author
            FROM comments c
            JOIN users u ON c.user_id = u.id
            WHERE c.id = ?
        `, [id]);
        return rows[0] || null;
    }
    
    // Создание комментария
    static async create({ content, post_id, user_id }) {
        const [result] = await db.query(
            'INSERT INTO comments (content, post_id, user_id) VALUES (?, ?, ?)',
            [content, post_id, user_id]
        );
        
        // Инкремент счётчика комментариев в посте
        const Post = require('./Post.model');
        await Post.incrementComments(post_id);
        
        return this.findById(result.insertId);
    }
    
    // Обновление комментария
    static async update(id, { content }) {
        const [result] = await db.query(
            'UPDATE comments SET content = ? WHERE id = ?',
            [content, id]
        );
        
        if (result.affectedRows === 0) return null;
        
        return this.findById(id);
    }
    
    // Удаление комментария
    static async delete(id) {
        // Сначала получаем post_id для декремента счётчика
        const comment = await this.findById(id);
        if (!comment) return false;
        
        const [result] = await db.query(
            'DELETE FROM comments WHERE id = ?',
            [id]
        );
        
        if (result.affectedRows > 0) {
            // Декремент счётчика комментариев в посте
            const Post = require('./Post.model');
            await Post.decrementComments(comment.post_id);
        }
        
        return result.affectedRows > 0;
    }
}

module.exports = Comment;
