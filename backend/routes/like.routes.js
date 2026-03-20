const express = require('express');
const router = express.Router();
const likeController = require('../controllers/like.controller');
const { auth } = require('../middleware/auth');

// Защищённые маршруты
router.post('/:postId/like', auth, likeController.addLike);
router.delete('/:postId/like', auth, likeController.removeLike);
router.get('/:postId/like/check', auth, likeController.checkLike);

module.exports = router;
