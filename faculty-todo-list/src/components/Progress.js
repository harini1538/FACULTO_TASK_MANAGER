// progress.js
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Progress.css';


const Progress = () => {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/projects')
      .then(response => setProjects(response.data))
      .catch(error => console.error("Error fetching projects!", error));
  }, []);

  const handleDelete = (projectId) => {
    axios.delete(`http://localhost:5000/projects/${projectId}`)
      .then(() => setProjects(projects.filter(project => project.id !== projectId)))
      .catch(error => console.error("Error deleting project!", error));
  };

  return (
    <div className="progress-container">
      <h2>Track Your Progress</h2>
      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>Status: {project.status}</p>
            <button className="delete-button" onClick={() => handleDelete(project.id)}>
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Progress;
