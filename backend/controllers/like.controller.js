const Like = require('../models/Like.model');
const Post = require('../models/Post.model');

// Добавление лайка к посту
exports.addLike = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        
        // Проверка существования поста
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        // Добавление лайка
        const like = await Like.create({
            post_id: postId,
            user_id: req.user.id
        });
        
        // Получаем обновлённое количество лайков
        const updatedPost = await Post.findById(postId);
        
        res.json({
            message: 'Лайк добавлен',
            likesCount: updatedPost.likes_count
        });
    } catch (error) {
        if (error.message === 'Вы уже лайкнули этот пост') {
            return res.status(400).json({ error: error.message });
        }
        next(error);
    }
};

// Удаление лайка с поста
exports.removeLike = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        
        // Проверка существования поста
        const post = await Post.findById(postId);
        if (!post) {
            return res.status(404).json({ error: 'Пост не найден' });
        }
        
        // Удаление лайка
        await Like.delete(postId, req.user.id);
        
        // Получаем обновлённое количество лайков
        const updatedPost = await Post.findById(postId);
        
        res.json({
            message: 'Лайк удалён',
            likesCount: updatedPost.likes_count
        });
    } catch (error) {
        if (error.message === 'Лайк не найден') {
            return res.status(404).json({ error: error.message });
        }
        next(error);
    }
};

// Проверка, лайкнул ли пользователь пост
exports.checkLike = async (req, res, next) => {
    try {
        const postId = req.params.postId;
        
        const hasLiked = await Like.userHasLiked(postId, req.user.id);
        
        res.json({ hasLiked });
    } catch (error) {
        next(error);
    }
};
