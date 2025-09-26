import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css'; // Ensure to link this CSS file for styling

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // State to manage mobile menu visibility

  const toggleMenu = () => {
    setIsOpen(!isOpen); // Toggle the menu open/close state
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">Faculto</Link>
        <div className="menu-icon" onClick={toggleMenu}>
          <span className={isOpen ? 'bar open' : 'bar'}></span>
          <span className={isOpen ? 'bar open' : 'bar'}></span>
          <span className={isOpen ? 'bar open' : 'bar'}></span>
        </div>
        <ul className={isOpen ? 'nav-menu active' : 'nav-menu'}>
          <li>
            <Link to="/dashboard" onClick={toggleMenu}>Dashboard</Link>
          </li>
          <li>
            <Link to="/tasks" onClick={toggleMenu}>Tasks</Link>
          </li>
          <li>
            <Link to="/deadlines" onClick={toggleMenu}>Deadlines</Link>
          </li>
          <li>
            <Link to="/projects" onClick={toggleMenu}>Projects</Link>
          </li>
          <li>
            <Link to="/progress" onClick={toggleMenu}>Progress</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
