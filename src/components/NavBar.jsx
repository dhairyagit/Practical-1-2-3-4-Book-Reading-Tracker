import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <NavLink to="/" className="navbar-logo">
          BookTracker
        </NavLink>

        <button 
          className="navbar-toggle" 
          onClick={() => setIsOpen(!isOpen)} 
          aria-label="Toggle Navigation"
          aria-expanded={isOpen}
        >
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </button>

        <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
          <NavLink 
            to="/" 
            className={({ isActive }) => `navbar-item ${isActive ? 'active-link' : ''}`}
            onClick={() => setIsOpen(false)}
            end
          >
            Home
          </NavLink>
          <NavLink 
            to="/books" 
            className={({ isActive }) => `navbar-item ${isActive ? 'active-link' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            Books
          </NavLink>
          <NavLink 
            to="/about" 
            className={({ isActive }) => `navbar-item ${isActive ? 'active-link' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
