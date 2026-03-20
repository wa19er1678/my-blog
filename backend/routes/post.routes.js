const express = require('express');
const router = express.Router();
const postController = require('../controllers/post.controller');
const { auth, optionalAuth } = require('../middleware/auth');

// Публичные маршруты (с опциональной авторизацией)
router.get('/', optionalAuth, postController.getAllPosts);
router.get('/:id', optionalAuth, postController.getPostById);

// Защищённые маршруты
router.post('/', auth, postController.createPost);
router.put('/:id', auth, postController.updatePost);
router.delete('/:id', auth, postController.deletePost);

module.exports = router;
