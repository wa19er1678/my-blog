const db = require('../config/database');

class Post {
    // Получение всех постов с пагинацией и поиском
    static async findAll({ page = 1, limit = 10, search = '', tag = '' }) {
        const offset = (page - 1) * limit;
        const searchPattern = `%${search}%`;
        const tagPattern = `%${tag}%`;

        // Построение SQL запроса с поддержкой поиска по тегам
        let whereClause = '';
        let countWhereClause = '';
        let params = [];
        let countParams = [];

        // Поиск по заголовку или содержимому
        if (search) {
            whereClause = 'WHERE p.title LIKE ? OR p.content LIKE ?';
            countWhereClause = 'WHERE p.title LIKE ? OR p.content LIKE ?';
            params.push(searchPattern, searchPattern);
            countParams.push(searchPattern, searchPattern);
        }

        // Фильтрация по тегу
        if (tag) {
            const tagFilter = ' AND p.id IN (SELECT pt.post_id FROM post_tags pt JOIN tags t ON pt.tag_id = t.id WHERE t.name LIKE ?)';
            whereClause += whereClause ? tagFilter : 'WHERE p.id IN (SELECT pt.post_id FROM post_tags pt JOIN tags t ON pt.tag_id = t.id WHERE t.name LIKE ?)';
            countWhereClause += countWhereClause ? tagFilter : 'WHERE p.id IN (SELECT pt.post_id FROM post_tags pt JOIN tags t ON pt.tag_id = t.id WHERE t.name LIKE ?)';
            params.push(tagPattern);
            countParams.push(tagPattern);
        }

        // Получаем посты
        const [rows] = await db.query(`
            SELECT p.*, u.username as author
            FROM posts p
            JOIN users u ON p.user_id = u.id
            ${whereClause}
            ORDER BY p.created_at DESC
            LIMIT ? OFFSET ?
        `, [...params, limit, offset]);

        // Получаем общее количество
        const [countResult] = await db.query(`
            SELECT COUNT(*) as total
            FROM posts p
            ${countWhereClause}
        `, countParams);
        
        // Получаем теги для каждого поста
        const postsWithTags = await Promise.all(
            rows.map(async (post) => {
                const [tags] = await db.query(`
                    SELECT t.name
                    FROM tags t
                    JOIN post_tags pt ON t.id = pt.tag_id
                    WHERE pt.post_id = ?
                `, [post.id]);
                return { ...post, tags: tags.map(t => t.name) };
            })
        );
        
        return {
            posts: postsWithTags,
            total: countResult[0].total,
            page: parseInt(page),
            totalPages: Math.ceil(countResult[0].total / limit)
        };
    }
    
    // Получение поста по ID
    static async findById(id) {
        const [rows] = await db.query(`
            SELECT p.*, u.username as author
            FROM posts p
            JOIN users u ON p.user_id = u.id
            WHERE p.id = ?
        `, [id]);
        
        if (!rows[0]) return null;
        
        // Получаем теги
        const [tags] = await db.query(`
            SELECT t.name
            FROM tags t
            JOIN post_tags pt ON t.id = pt.tag_id
            WHERE pt.post_id = ?
        `, [id]);
        
        return { ...rows[0], tags: tags.map(t => t.name) };
    }
    
    // Создание поста
    static async create({ title, content, user_id, tags = [] }) {
        const [result] = await db.query(
            'INSERT INTO posts (title, content, user_id) VALUES (?, ?, ?)',
            [title, content, user_id]
        );
        
        const postId = result.insertId;
        
        // Сохраняем теги
        if (tags.length > 0) {
            await this.saveTags(postId, tags);
        }
        
        return this.findById(postId);
    }
    
    // Обновление поста
    static async update(id, { title, content, tags }) {
        const [result] = await db.query(
            'UPDATE posts SET title = ?, content = ? WHERE id = ?',
            [title, content, id]
        );
        
        if (result.affectedRows === 0) return null;
        
        // Обновляем теги
        if (tags) {
            await this.deleteTags(id);
            await this.saveTags(id, tags);
        }
        
        return this.findById(id);
    }
    
    // Удаление поста
    static async delete(id) {
        const [result] = await db.query(
            'DELETE FROM posts WHERE id = ?',
            [id]
        );
        return result.affectedRows > 0;
    }
    
    // Инкремент лайков
    static async incrementLikes(id) {
        await db.query(
            'UPDATE posts SET likes_count = likes_count + 1 WHERE id = ?',
            [id]
        );
        return this.findById(id);
    }
    
    // Декремент лайков
    static async decrementLikes(id) {
        await db.query(
            'UPDATE posts SET likes_count = GREATEST(likes_count - 1, 0) WHERE id = ?',
            [id]
        );
        return this.findById(id);
    }
    
    // Инкремент комментариев
    static async incrementComments(id) {
        await db.query(
            'UPDATE posts SET comments_count = comments_count + 1 WHERE id = ?',
            [id]
        );
    }
    
    // Декремент комментариев
    static async decrementComments(id) {
        await db.query(
            'UPDATE posts SET comments_count = GREATEST(comments_count - 1, 0) WHERE id = ?',
            [id]
        );
    }
    
    // Сохранение тегов
    static async saveTags(postId, tags) {
        for (const tagName of tags) {
            // Находим или создаём тег
            let [tagRows] = await db.query(
                'SELECT id FROM tags WHERE name = ?',
                [tagName]
            );
            
            let tagId;
            if (tagRows.length === 0) {
                const [result] = await db.query(
                    'INSERT INTO tags (name) VALUES (?)',
                    [tagName]
                );
                tagId = result.insertId;
            } else {
                tagId = tagRows[0].id;
            }
            
            // Связываем тег с постом
            await db.query(
                'INSERT IGNORE INTO post_tags (post_id, tag_id) VALUES (?, ?)',
                [postId, tagId]
            );
        }
    }
    
    // Удаление всех тегов поста
    static async deleteTags(postId) {
        await db.query(
            'DELETE FROM post_tags WHERE post_id = ?',
            [postId]
        );
    }
}

module.exports = Post;
