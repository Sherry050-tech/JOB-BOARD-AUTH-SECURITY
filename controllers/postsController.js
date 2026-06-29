const { posts, comments } = require('../data/store');

const getPosts = (req, res) => {
    let page = parseInt(req.query.page) || 1;
    let limit = 10;
    
    if (page < 1) page = 1;
    
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    
    const paginatedPosts = posts.slice(startIndex, endIndex);
    
    res.status(200).json({
        page,
        limit,
        total: posts.length,
        data: paginatedPosts
    });
};

const getPostById = (req, res) => {
    const post = posts.find(p => p.id === req.params.id);
    if (!post) {
        return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }
    res.status(200).json(post);
};

const createPost = (req, res) => {
    const { title, body } = req.body;
    const newPost = {
        id: Date.now().toString(),
        title,
        body,
        createdAt: new Date().toISOString()
    };
    posts.push(newPost);
    res.status(201).json(newPost);
};

const updatePost = (req, res) => {
    const { id } = req.params;
    const { title, body } = req.body;
    
    const postIndex = posts.findIndex(p => p.id === id);
    if (postIndex === -1) {
        return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }
    
    if (title) posts[postIndex].title = title;
    if (body) posts[postIndex].body = body;
    posts[postIndex].updatedAt = new Date().toISOString();
    
    res.status(200).json(posts[postIndex]);
};

const deletePost = (req, res) => {
    const { id } = req.params;
    const postIndex = posts.findIndex(p => p.id === id);
    
    if (postIndex === -1) {
        return res.status(404).json({ error: 'Not Found', message: 'Post not found' });
    }
    
    posts.splice(postIndex, 1);
    
    // Delete associated comments
    for (let i = comments.length - 1; i >= 0; i--) {
        if (comments[i].postId === id) {
            comments.splice(i, 1);
        }
    }
    
    res.status(200).json({ message: 'Post deleted successfully' });
};

module.exports = {
    getPosts,
    getPostById,
    createPost,
    updatePost,
    deletePost
};
