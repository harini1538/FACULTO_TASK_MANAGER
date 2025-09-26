// task1.js
const express = require('express');
const fs = require('fs-extra');
const path = require('path');

const router = express.Router();
const tasksFilePath = path.join(__dirname, 'tasks.json');

// Helper functions to load and save tasks
const loadTasks = () => {
  if (fs.existsSync(tasksFilePath)) {
    return fs.readJsonSync(tasksFilePath);
  } else {
    return [];
  }
};

const saveTasks = (tasks) => {
  fs.writeJsonSync(tasksFilePath, tasks);
};

// Load initial tasks
let tasks = loadTasks();

// Task Routes
router.post('/tasks', (req, res) => {
  const { task, deadline } = req.body;
  const newTask = {
    id: new Date().toISOString(), // Unique ID based on timestamp
    task,
    deadline,
    isCompleted: false
  };
  tasks.push(newTask);
  saveTasks(tasks);
  res.status(201).json(newTask);
});

router.get('/tasks', (req, res) => {
  res.json(tasks);
});

router.put('/tasks/:taskId', (req, res) => {
  const { taskId } = req.params;
  const { isCompleted } = req.body;

  const taskIndex = tasks.findIndex((t) => t.id === taskId);
  if (taskIndex === -1) {
    return res.status(404).send('Task not found');
  }

  tasks[taskIndex] = { ...tasks[taskIndex], isCompleted };
  saveTasks(tasks);
  res.json(tasks[taskIndex]);
});

router.delete('/tasks/:taskId', (req, res) => {
  const { taskId } = req.params;

  const taskIndex = tasks.findIndex((t) => t.id === taskId);
  if (taskIndex === -1) {
    return res.status(404).send('Task not found');
  }

  tasks.splice(taskIndex, 1);
  saveTasks(tasks);
  res.status(200).send('Task deleted successfully');
});

module.exports = router;
