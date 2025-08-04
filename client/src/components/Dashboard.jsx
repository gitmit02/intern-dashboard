import React, { useState, useEffect } from 'react';
import './Dashboard.css';

function Dashboard() {
  const [dashboardData, setDashboardData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const res = await fetch('http://localhost:3001/api/fundraising-dashboard');
        const data = await res.json();
        setDashboardData(data);
      } catch (error) {
        console.error('Error fetching dashboard data:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const getActivityIcon = (type) => {
    switch (type) {
      case 'donation': return '💰';
      case 'event': return '🎉';
      case 'update': return '📝';
      default: return '📌';
    }
  };

  const StatCard = ({ title, value, icon, trend, color }) => (
    <div className={`stat-card ${color}`}>
      <div className="stat-icon">{icon}</div>
      <div className="stat-content">
        <h3 className="stat-value">{isLoading ? <span className="loading"></span> : value}</h3>
        <p className="stat-title">{title}</p>
        {trend !== undefined && (
          <div className={`stat-trend ${trend > 0 ? 'positive' : 'negative'}`}>
            <span>{trend > 0 ? '↗️' : '↘️'}</span>
            {Math.abs(trend)}%
          </div>
        )}
      </div>
    </div>
  );

  if (isLoading || !dashboardData) {
    return (
      <div className="dashboard-container">
        <div className="dashboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading fundraising data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-container animate-fade-in">
      <div className="dashboard-header">
        <h1>Fundraising Dashboard</h1>
        <p>Welcome back! Here’s an overview of your campaign’s performance.</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid grid grid-4">
        <StatCard
          title="Total Raised"
          value={`₹${dashboardData.stats.totalRaised.toLocaleString()}`}
          icon="💸"
          trend={15}
          color="primary"
        />
        <StatCard
          title="Donors"
          value={dashboardData.stats.totalDonors}
          icon="🤝"
          trend={10}
          color="secondary"
        />
        <StatCard
          title="Campaigns"
          value={dashboardData.stats.campaigns}
          icon="📢"
          trend={3}
          color="success"
        />
        <StatCard
          title="Avg Donation"
          value={`₹${dashboardData.stats.avgDonation.toFixed(2)}`}
          icon="📈"
          trend={5}
          color="accent"
        />
      </div>

      <div className="dashboard-content grid grid-2">
        {/* Donation Trends Chart */}
        <div className="card performance-card">
          <div className="card-header">
            <h3 className="card-title">Donation Trends</h3>
            <p className="card-subtitle">Monthly fundraising overview</p>
          </div>
          <div className="chart-container">
            <div className="chart-placeholder">
              <div className="chart-bars">
                {dashboardData.donationTrends.map((item, index) => (
                  <div key={index} className="chart-bar-group">
                    <div
                      className="chart-bar"
                      style={{
                        height: `${item.amount / 1000}%`,
                        animationDelay: `${index * 0.1}s`
                      }}
                    ></div>
                    <span className="chart-label">{item.month}</span>
                  </div>
                ))}
              </div>
              <div className="chart-info">
                <p>📊 Donations are steadily growing month-over-month.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Recent Fundraising Activities */}
        <div className="card activities-card">
          <div className="card-header">
            <h3 className="card-title">Recent Fundraising Activities</h3>
            <p className="card-subtitle">Latest donations, events, and updates</p>
          </div>
          <div className="activities-list">
            {dashboardData.recentActivities.map((activity, index) => (
              <div
                key={activity.id}
                className="activity-item"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="activity-icon">{getActivityIcon(activity.type)}</div>
                <div className="activity-content">
                  <p className="activity-action">{activity.action}</p>
                  <div className="activity-meta">
                    <span className="activity-user">{activity.by}</span>
                    <span className="activity-time">{activity.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="activities-footer">
            <button className="btn btn-secondary">View All Activities</button>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions">
        <h3>Quick Actions</h3>
        <div className="actions-grid grid grid-3">
          <button className="action-card">
            <span className="action-icon">➕</span>
            <span className="action-text">Create Campaign</span>
          </button>
          <button className="action-card">
            <span className="action-icon">💳</span>
            <span className="action-text">Record Donation</span>
          </button>
          <button className="action-card">
            <span className="action-icon">📈</span>
            <span className="action-text">View Report</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
