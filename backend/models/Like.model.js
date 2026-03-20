const db = require('../config/database');

class Like {
    // Добавление лайка
    static async create({ post_id, user_id }) {
        // Проверяем, есть ли уже лайк
        const existing = await this.findByPostAndUser(post_id, user_id);
        if (existing) {
            throw new Error('Вы уже лайкнули этот пост');
        }
        
        const [result] = await db.query(
            'INSERT INTO likes (post_id, user_id) VALUES (?, ?)',
            [post_id, user_id]
        );
        
        // Инкремент счётчика лайков в посте
        const Post = require('./Post.model');
        await Post.incrementLikes(post_id);
        
        return { id: result.insertId, post_id, user_id };
    }
    
    // Удаление лайка
    static async delete(post_id, user_id) {
        const existing = await this.findByPostAndUser(post_id, user_id);
        if (!existing) {
            throw new Error('Лайк не найден');
        }
        
        const [result] = await db.query(
            'DELETE FROM likes WHERE post_id = ? AND user_id = ?',
            [post_id, user_id]
        );
        
        if (result.affectedRows > 0) {
            // Декремент счётчика лайков в посте
            const Post = require('./Post.model');
            await Post.decrementLikes(post_id);
        }
        
        return result.affectedRows > 0;
    }
    
    // Проверка лайка
    static async findByPostAndUser(post_id, user_id) {
        const [rows] = await db.query(
            'SELECT * FROM likes WHERE post_id = ? AND user_id = ?',
            [post_id, user_id]
        );
        return rows[0] || null;
    }
    
    // Получение количества лайков для поста
    static async countByPostId(post_id) {
        const [rows] = await db.query(
            'SELECT COUNT(*) as count FROM likes WHERE post_id = ?',
            [post_id]
        );
        return rows[0].count;
    }
    
    // Проверка, лайкнул ли пользователь пост
    static async userHasLiked(post_id, user_id) {
        const like = await this.findByPostAndUser(post_id, user_id);
        return !!like;
    }
}

module.exports = Like;
