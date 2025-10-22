const express = require('express');
const router = express.Router();

// Array to store tasks
let tasks = [];

// Route to get all tasks
router.get('/', (req, res) => {
    res.json(tasks);
});

// Route to add a new task
router.post('/', (req, res) => {
    const { text } = req.body;
    const newTask = {
        text,
        done: false,
        timestamp: new Date().toLocaleString(),
    };
    tasks.push(newTask);
    res.status(201).json(newTask);
});

// Route to mark a task as complete
router.patch('/:index/complete', (req, res) => {
    const index = req.params.index;
    if (tasks[index]) {
        tasks[index].done = true;
        res.json(tasks[index]);
    } else {
        res.status(404).send('Task not found');
    }
});

// Route to delete a task
router.delete('/:index', (req, res) => {
    const index = req.params.index;
    if (tasks[index]) {
        tasks.splice(index, 1);
        res.status(204).send();
    } else {
        res.status(404).send('Task not found');
    }
});

module.exports = router;