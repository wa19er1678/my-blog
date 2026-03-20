const Post = require('../models/Post.model');

// Получение всех постов с пагинацией и поиском
exports.getAllPosts = async (req, res, next) => {
    try {
        const { page = 1, limit = 10, search = '', tag = '' } = req.query;

        const result = await Post.findAll({
            page: parseInt(page),
            limit: parseInt(limit),
            search,
            tag
        });

        res.json({
            posts: result.posts,
            pagination: {
                page: result.page,
                totalPages: result.totalPages,
                total: result.total,
                hasPrev: result.page > 1,
                hasNext: result.page < result.totalPages
            }
        });
    } catch (error) {
        next(error);
    }
};

// Получение поста по ID
exports.getPostById = async (req, res, next) => {
    try {
        const post = await Post.findById(req.params.id);
        
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        res.json({ post });
    } catch (error) {
        next(error);
    }
};

// Создание поста
exports.createPost = async (req, res, next) => {
    try {
        const { title, content, tags } = req.body;
        
        // Валидация
        if (!title || !content) {
            return res.status(400).json({ error: 'Заголовок и содержимое обязательны' });
        }
        
        const post = await Post.create({
            title,
            content,
            user_id: req.user.id,
            tags: tags || []
        });
        
        res.status(201).json({
            message: 'Пост успешно создан',
            post
        });
    } catch (error) {
        next(error);
    }
};

// Обновление поста
exports.updatePost = async (req, res, next) => {
    try {
        const { title, content, tags } = req.body;
        const postId = req.params.id;
        
        // Проверка существования поста
        const existingPost = await Post.findById(postId);
        if (!existingPost) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        // Проверка прав доступа
        if (existingPost.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Нет прав на редактирование этого поста' });
        }
        
        const updatedPost = await Post.update(postId, {
            title: title || existingPost.title,
            content: content !== undefined ? content : existingPost.content,
            tags
        });
        
        res.json({
            message: 'Пост успешно обновлён',
            post: updatedPost
        });
    } catch (error) {
        next(error);
    }
};

// Удаление поста
exports.deletePost = async (req, res, next) => {
    try {
        const postId = req.params.id;
        
        // Проверка существования поста
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        // Проверка прав доступа
        if (post.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Нет прав на удаление этого поста' });
        }
        
        await Post.delete(postId);
        
        res.json({ message: 'Пост успешно удалён' });
    } catch (error) {
        next(error);
    }
};
