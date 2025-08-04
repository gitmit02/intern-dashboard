import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Sidebar({ collapsed, open, onClose }) {
  const location = useLocation();

  const sidebarClasses = `sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'open' : ''}`;

  const handleLinkClick = () => {
    if (window.innerWidth <= 768) {
      onClose();
    }
  };

  return (
    <aside className={sidebarClasses}>
      <nav className="sidebar-nav">
        <Link 
          to="/dashboard" 
          className={`sidebar-link ${location.pathname === '/dashboard' ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <span>📈</span>
          Dashboard
        </Link>
        
        <Link 
          to="/leaderboard" 
          className={`sidebar-link ${location.pathname === '/leaderboard' ? 'active' : ''}`}
          onClick={handleLinkClick}
        >
          <span>🏆</span>
          Leaderboard
        </Link>
        
        <div className="sidebar-link">
          <span>👥</span>
          Team Management
        </div>
        
        <div className="sidebar-link">
          <span>📋</span>
          Tasks
        </div>
        
        <div className="sidebar-link">
          <span>📊</span>
          Analytics
        </div>
        
        <div className="sidebar-link">
          <span>⚙️</span>
          Settings
        </div>
        
        <div className="sidebar-link">
          <span>📞</span>
          Support
        </div>
      </nav>
    </aside>
  );
}

export default Sidebar;