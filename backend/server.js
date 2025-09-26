// server.js
const cors = require('cors'); // Import cors
const express = require('express');
const fs = require('fs-extra');
const path = require('path');

const app = express();
app.use(cors()); // Use CORS for all routes
const port = 5000;

// Middleware to parse JSON request bodies
app.use(express.json());

// Paths to the projects and tasks JSON files
const projectsFilePath = path.join(__dirname, 'projects.json');
const tasksFilePath = path.join(__dirname, 'tasks.json');

// Helper functions to load and save projects and tasks
const loadProjects = () => {
  if (fs.existsSync(projectsFilePath)) {
    return fs.readJsonSync(projectsFilePath);
  } else {
    return [];
  }
};

const saveProjects = (projects) => {
  fs.writeJsonSync(projectsFilePath, projects);
};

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

// Load initial data
let projects = loadProjects();
let tasks = loadTasks();

// Project Routes
app.post('/projects', (req, res) => {
  const { title, status, image } = req.body;
  const newProject = {
    id: new Date().toISOString(),
    title,
    status,
    image,
  };
  projects.push(newProject);
  saveProjects(projects);
  res.status(201).json(newProject);
});

app.get('/projects', (req, res) => {
  res.json(projects);
});

app.put('/projects/:projectId', (req, res) => {
  const { projectId } = req.params;
  const { status, image } = req.body;

  const projectIndex = projects.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) {
    return res.status(404).send('Project not found');
  }

  projects[projectIndex] = { ...projects[projectIndex], status, image };
  saveProjects(projects);
  res.json(projects[projectIndex]);
});

app.delete('/projects/:projectId', (req, res) => {
  const { projectId } = req.params;

  const projectIndex = projects.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) {
    return res.status(404).send('Project not found');
  }

  projects.splice(projectIndex, 1);
  saveProjects(projects);
  res.status(200).send('Project deleted successfully');
});

// Task Routes
app.get('/tasks', (req, res) => {
  res.json(tasks);
});

app.post('/tasks', (req, res) => {
  const newTask = req.body;
  const id = tasks.length ? Math.max(tasks.map((task) => task.id)) + 1 : 1;
  const taskWithId = { ...newTask, id };
  tasks.push(taskWithId);
  saveTasks(tasks);
  res.status(201).json(taskWithId);
});
app.put('/tasks/:id', (req, res) => {
  const { id } = req.params;
  const updatedTask = req.body;
  
  console.log(`PUT request received for task with ID: ${id}`); // Debugging log

  const taskIndex = tasks.findIndex((task) => task.id === parseInt(id, 10));
  if (taskIndex !== -1) {
    tasks[taskIndex] = { ...tasks[taskIndex], ...updatedTask };
    saveTasks(tasks);
    console.log(`Task with ID: ${id} updated successfully.`);
    res.status(200).json(updatedTask);
  } else {
    console.log(`Task with ID: ${id} not found.`);
    res.status(404).send('Task not found');
  }
});

app.delete('/tasks/:id', (req, res) => {
  const { id } = req.params;
  console.log(`DELETE request received for task with ID: ${id}`); // Debugging log

  const taskIndex = tasks.findIndex((task) => task.id === parseInt(id, 10));
  if (taskIndex !== -1) {
    tasks.splice(taskIndex, 1);
    saveTasks(tasks);
    console.log(`Task with ID: ${id} deleted successfully.`);
    res.status(200).send('Task deleted');
  } else {
    console.log(`Task with ID: ${id} not found for deletion.`);
    res.status(404).send('Task not found');
  }
});

// Start the server
app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
