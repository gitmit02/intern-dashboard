import React, { useEffect, useState } from 'react';
import './Leaderboard.css';
import axios from 'axios';

function FundraisingLeaderboard() {
  const [campaigns, setCampaigns] = useState([]);
  const [sortBy, setSortBy] = useState('amountRaised');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await axios.get(`http://localhost:3001/api/leaderboard?sortBy=${sortBy}`);
        setCampaigns(res.data.data);
      } catch (error) {
        console.error('Error fetching leaderboard:', error);
      } finally {
        setIsLoading(false);
      }
    }
    fetchData();
  }, [sortBy]);

  const getBadgeIcon = (rank) => {
    switch (rank) {
      case 1: return '🥇';
      case 2: return '🥈';
      case 3: return '🥉';
      default: return '🏅';
    }
  };

  if (isLoading) {
    return (
      <div className="leaderboard-container">
        <div className="leaderboard-loading">
          <div className="loading-spinner"></div>
          <p>Loading fundraising leaderboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="leaderboard-container animate-fade-in">
      <div className="leaderboard-header">
        <h1>💖 Fundraising Leaderboard</h1>
        <p>Celebrate the top campaigns and contributors!</p>
      </div>

      <div className="controls-section">
        <div className="control-group">
          <label htmlFor="sort-select">Sort by:</label>
          <select 
            id="sort-select"
            value={sortBy} 
            onChange={(e) => setSortBy(e.target.value)}
            className="control-select"
          >
            <option value="amountRaised">Amount Raised</option>
            <option value="donors">Donors</option>
            <option value="progress">Progress</option>
          </select>
        </div>
      </div>

      {/* Podium */}
      <div className="podium-section">
        <div className="podium">
          {campaigns.slice(0, 3).map((campaign, index) => (
            <div key={campaign.id} className={`podium-place place-${index + 1}`}>
              <div className="podium-intern">
                <div className="podium-avatar">
                  {campaign.avatar || '🎯'}
                  <div className="podium-badge">{getBadgeIcon(index + 1)}</div>
                </div>
                <h3 className="podium-name">{campaign.title}</h3>
                <p className="podium-department">{campaign.donors} donors</p>
                <div className="podium-score">₹{campaign.amountRaised.toLocaleString()}</div>
              </div>
              <div className="podium-base">
                <span className="podium-rank">{index + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="leaderboard-table-container">
        <div className="table-wrapper">
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Campaign</th>
                <th>Raised</th>
                <th>Goal</th>
                <th>Progress</th>
                <th>Donors</th>
                <th>Highlight</th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((c, index) => (
                <tr key={c.id} className={`table-row ${index < 3 ? 'top-performer' : ''}`} style={{ animationDelay: `${index * 0.1}s` }}>
                  <td>{getBadgeIcon(index + 1)}</td>
                  <td>{c.title}</td>
                  <td>₹{c.amountRaised.toLocaleString()}</td>
                  <td>₹{c.goalAmount.toLocaleString()}</td>
                  <td>{c.progress}%</td>
                  <td>{c.donors}</td>
                  <td>{c.recentHighlight}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FundraisingLeaderboard;
