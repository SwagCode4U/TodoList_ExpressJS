// Import required modules
const express = require('express');
const path = require('path');
const tasksRouter = require('./routes/tasks');

// Create an Express application
const app = express();
const PORT = process.env.PORT || 3012;

// Middleware to parse JSON data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve static files from the public directory
app.use(express.static(path.join(__dirname, 'public')));

// Use the tasks router for handling task-related routes
app.use('/tasks', tasksRouter);

// Render the main HTML page
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});