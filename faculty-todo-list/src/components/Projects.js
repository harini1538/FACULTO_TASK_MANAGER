// project.js
import React, { useState } from 'react';
import axios from 'axios';
import Navbar from './Navbar';
<Navbar />
const Projects = () => {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('incomplete');
  const [image, setImage] = useState('');
  const [projects, setProjects] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const newProject = { title, status, image };

    axios.post('http://localhost:5000/projects', newProject)
      .then(response => {
        setProjects([...projects, response.data]);
        setTitle('');
        setStatus('incomplete');
        setImage('');
      })
      .catch(error => console.error("Error adding project:", error));
  };

  return (
    <div className="projects-container">
      <h2>Manage Projects</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Project Title"
          required
        />
        <select value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="incomplete">Incomplete</option>
          <option value="complete">Complete</option>
        </select>
        <input
          type="text"
          value={image}
          onChange={(e) => setImage(e.target.value)}
          placeholder="Image URL"
        />
        <button type="submit">Add Project</button>
      </form>
      <div className="projects-list">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>
            <p>Status: {project.status}</p>
            <img src={project.image} alt={project.title} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;
