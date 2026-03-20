const Comment = require('../models/Comment.model');
const Post = require('../models/Post.model');

// Получение всех комментариев для поста
exports.getCommentsByPostId = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        
        // Проверка существования поста
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        const comments = await Comment.findByPostId(postId);
        
        res.json({ comments });
    } catch (error) {
        next(error);
    }
};

// Получение комментария по ID
exports.getCommentById = async (req, res, next) => {
    try {
        const comment = await Comment.findById(req.params.commentId);
        
        if (!comment) {
            return res.status(404).json({ error: 'Комментарий не найден' });
        }
        
        res.json({ comment });
    } catch (error) {
        next(error);
    }
};

// Создание комментария
exports.createComment = async (req, res, next) => {
    try {
        const { content } = req.body;
        const postId = req.params.postId;
        
        // Валидация
        if (!content || !content.trim()) {
            return res.status(400).json({ error: 'Содержимое комментария обязательно' });
        }
        
        // Проверка существования поста
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        const comment = await Comment.create({
            content,
            post_id: postId,
            user_id: req.user.id
        });
        
        res.status(201).json({
            message: 'Комментарий успешно добавлен',
            comment
        });
    } catch (error) {
        next(error);
    }
};

// Обновление комментария
exports.updateComment = async (req, res, next) => {
    try {
        const { content } = req.body;
        const commentId = req.params.commentId;
        
        // Проверка существования комментария
        const existingComment = await Comment.findById(commentId);
        if (!existingComment) {
            return res.status(404).json({ error: 'Комментарий не найден' });
        }
        
        // Проверка прав доступа
        if (existingComment.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Нет прав на редактирование этого комментария' });
        }
        
        const updatedComment = await Comment.update(commentId, { content });
        
        res.json({
            message: 'Комментарий успешно обновлён',
            comment: updatedComment
        });
    } catch (error) {
        next(error);
    }
};

// Удаление комментария
exports.deleteComment = async (req, res, next) => {
    try {
        const commentId = req.params.commentId;
        
        // Проверка существования комментария
        const comment = await Comment.findById(commentId);
        if (!comment) {
            return res.status(404).json({ error: 'Комментарий не найден' });
        }
        
        // Проверка прав доступа
        if (comment.user_id !== req.user.id) {
            return res.status(403).json({ error: 'Нет прав на удаление этого комментария' });
        }
        
        await Comment.delete(commentId);
        
        res.json({ message: 'Комментарий успешно удалён' });
    } catch (error) {
        next(error);
    }
};
