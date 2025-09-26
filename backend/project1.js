// project1.js
const express = require('express');
const fs = require('fs-extra');
const path = require('path');

const router = express.Router();
const projectsFilePath = path.join(__dirname, 'projects.json');

// Helper functions to load and save projects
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

// Load initial projects
let projects = loadProjects();

// Project Routes
router.post('/projects', (req, res) => {
  const { title, status, image } = req.body;
  const newProject = {
    id: new Date().toISOString(), // Simple unique ID based on timestamp
    title,
    status,
    image,
  };
  projects.push(newProject);
  saveProjects(projects);
  res.status(201).json(newProject);
});

router.get('/projects', (req, res) => {
  res.json(projects);
});

router.put('/projects/:projectId', (req, res) => {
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

router.delete('/projects/:projectId', (req, res) => {
  const { projectId } = req.params;

  const projectIndex = projects.findIndex((p) => p.id === projectId);
  if (projectIndex === -1) {
    return res.status(404).send('Project not found');
  }

  projects.splice(projectIndex, 1);
  saveProjects(projects);
  res.status(200).send('Project deleted successfully');
});

module.exports = router;
