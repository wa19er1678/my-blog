const express = require('express');
const router = express.Router();
const commentController = require('../controllers/comment.controller');
const { auth, optionalAuth } = require('../middleware/auth');

// Публичные маршруты (с опциональной авторизацией)
router.get('/:postId/comments', optionalAuth, commentController.getCommentsByPostId);
router.get('/:postId/comments/:commentId', optionalAuth, commentController.getCommentById);

// Защищённые маршруты
router.post('/:postId/comments', auth, commentController.createComment);
router.put('/:postId/comments/:commentId', auth, commentController.updateComment);
router.delete('/:postId/comments/:commentId', auth, commentController.deleteComment);

module.exports = router;
