import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Header({ darkMode, toggleDarkMode, toggleSidebar, onLogout }) {
  const location = useLocation();

  return (
    <header className="header">
      <div className="header-left">
        <button className="menu-toggle" onClick={toggleSidebar}>
          ☰
        </button>
        <Link to="/dashboard" className="header-logo">
          <img src="./logo.png" height={40}/>
          Intern Dashboard
        </Link>
        <nav className="header-nav">
          <Link 
            to="/dashboard" 
            className={`nav-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
          >
            Dashboard
          </Link>
          <Link 
            to="/leaderboard" 
            className={`nav-link ${location.pathname === '/leaderboard' ? 'active' : ''}`}
          >
            Leaderboard
          </Link>
        </nav>
      </div>
      
      <div className="header-right">
        <button 
          className="theme-toggle" 
          onClick={toggleDarkMode}
          title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {darkMode ? '☀️' : '🌙'}
        </button>
        <button 
          className="btn btn-secondary"
          onClick={onLogout}
          title="Logout"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

export default Header;