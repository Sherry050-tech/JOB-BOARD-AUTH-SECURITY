require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const postsRoutes = require('./routes/posts');
const commentsRoutes = require('./routes/comments');
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/logger');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Custom request logger as per requirements (logs method, path, and response time)
app.use(requestLogger);

// Morgan logger (also requested)
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Blog API!' });
});
app.use('/posts', postsRoutes);
app.use('/', commentsRoutes);

// 404 Error handler
app.use((req, res, next) => {
    res.status(404).json({ error: 'Not Found', message: 'The requested resource was not found on this server.' });
});

// 500 Global Error handler
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
