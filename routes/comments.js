const express = require('express');
const router = express.Router();
const commentsController = require('../controllers/commentsController');
const { validateComment } = require('../middleware/validation');

router.get('/posts/:id/comments', commentsController.getCommentsByPost);
router.post('/posts/:id/comments', validateComment, commentsController.createComment);
router.delete('/comments/:id', commentsController.deleteComment);

module.exports = router;
