require('dotenv').config();
const express = require('express');
const morgan = require('morgan');
const mongoose = require('mongoose');
const errorHandler = require('./middleware/errorHandler');
const requestLogger = require('./middleware/logger');

// Route files
const companies = require('./routes/companies');
const jobs = require('./routes/jobs');
const applications = require('./routes/applications');
const auth = require('./routes/auth');

// Connect to database
const connectDB = async () => {
    try {
        if (!process.env.MONGODB_URI) {
            console.warn('WARNING: No MONGODB_URI found in .env, skipping MongoDB connection.');
            return;
        }
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Custom request logger
app.use(requestLogger);

// Morgan logger
app.use(morgan('dev'));

// Routes
app.get('/', (req, res) => {
    res.status(200).json({ message: 'Welcome to the Job Board API!' });
});

// Mount routers
app.use('/auth', auth);
app.use('/companies', companies);
app.use('/jobs', jobs);
app.use('/applications', applications);

// 404 Error handler
app.use((req, res, next) => {
    res.status(404).json({ error: 'Not Found', message: 'The requested resource was not found on this server.' });
});

// 500 Global Error handler
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
