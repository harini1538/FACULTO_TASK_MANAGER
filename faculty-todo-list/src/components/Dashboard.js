import React from 'react';
import { Link } from 'react-router-dom';
import Navbar from './Navbar'; // Import the Navbar component
import './Dashboard.css'; // Make sure to link this CSS file

const Dashboard = () => {
  return (
    <div className="dashboard">
      <Navbar /> {/* Include the Navbar */}

      <div className="main-content">
        {/* Left Text Section */}
        <div className="text-section">
          <h2>Faculto</h2>
          <p>Welcome to your personalized dashboard! Here you can manage your tasks, deadlines, and projects.</p>
        </div>

        {/* Right Image Section */}
        <div className="image-section">
          <img src="https://ideaexplainers.com/wp-content/uploads/2023/05/Teacher-With-Animation.png" alt="Dashboard Illustration" />
        </div>
      </div>
      
      <h1>FEATURES</h1>

      {/* Feature Cards Container */}
      <div className="feature-container">
        <Link to="/tasks" className="feature-card">
          <h3>Manage Tasks</h3>
          <p>Add tasks for lectures, grading, meetings, and research.</p>
        </Link>

        <Link to="/deadlines" className="feature-card">
          <h3>Manage Deadlines</h3>
          <p>Set and track deadlines for your tasks.</p>
        </Link>

        <Link to="/projects" className="feature-card">
          <h3>Manage Projects</h3>
          <p>Categorize your tasks by projects or courses.</p>
        </Link>

        <Link to="/progress" className="feature-card">
          <h3>Track Your Progress</h3>
          <p>View your progress on tasks.</p>
        </Link>
      </div>

      {/* Contact Form */}
      <div className="contact-form">
        <h2>Contact Us</h2>
        <form>
          <label htmlFor="name">Name</label>
          <input type="text" id="name" name="name" placeholder="Your name" required />

          <label htmlFor="email">Email</label>
          <input type="email" id="email" name="email" placeholder="Your email" required />

          <label htmlFor="message">Message</label>
          <textarea id="message" name="message" placeholder="Your message" required />

          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default Dashboard;
