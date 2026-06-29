const { comments, posts } = require('../data/store');

const getCommentsByPost = (req, res) => {
    const { id: postId } = req.params;
    
    const postExists = posts.some(p => p.id === postId);
    if (!postExists) {
        return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }
    
    const postComments = comments.filter(c => c.postId === postId);
    res.status(200).json(postComments);
};

const createComment = (req, res) => {
    const { id: postId } = req.params;
    const { text } = req.body;
    
    const postExists = posts.some(p => p.id === postId);
    if (!postExists) {
        return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }
    
    const newComment = {
        id: Date.now().toString(),
        postId,
        text,
        createdAt: new Date().toISOString()
    };
    
    comments.push(newComment);
    res.status(201).json(newComment);
};

const deleteComment = (req, res) => {
    const { id } = req.params;
    
    const commentIndex = comments.findIndex(c => c.id === id);
    if (commentIndex === -1) {
        return res.status(404).json({ error: 'Not Found', message: 'Comment not found' });
    }
    
    comments.splice(commentIndex, 1);
    res.status(200).json({ message: 'Comment deleted successfully' });
};

module.exports = {
    getCommentsByPost,
    createComment,
    deleteComment
};
