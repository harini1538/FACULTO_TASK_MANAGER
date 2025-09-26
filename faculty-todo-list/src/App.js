import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/login';
import Dashboard from './components/Dashboard';
import Tasks from './components/Task';
import Deadlines from './components/Deadlines';
import Projects from './components/Projects';
import Progress from './components/Progress';
import './App.css'; // Add your CSS file for general styles

const App = () => {
  return (
    <Router>
    
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/tasks" element={<Tasks />} />
        <Route path="/deadlines" element={<Deadlines />} />
        <Route path="/projects" element={<Projects />} />
        <Route path="/progress" element={<Progress />} />
      </Routes>
    </Router>
  );
};

export default App;
