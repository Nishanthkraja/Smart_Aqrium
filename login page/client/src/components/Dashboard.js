import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Dashboard.css';

const Dashboard = ({ onLogout }) => {
  const [aquariumData, setAquariumData] = useState({
    waterTemperature: 25.0,
    pHLevel: 6.80,
    waterLevel: 75,
    lastFeedTime: null
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchAquariumData();
    // Fetch data every 5 seconds to keep it updated
    const interval = setInterval(fetchAquariumData, 5000);
    return () => clearInterval(interval);
  }, []);

  const fetchAquariumData = async () => {
    try {
      const response = await axios.get('/api/aquarium/data');
      setAquariumData(response.data);
    } catch (error) {
      console.error('Error fetching aquarium data:', error);
    }
  };

  const handleFeedNow = async () => {
    setLoading(true);
    try {
      const response = await axios.post('/api/aquarium/feed');
      setAquariumData(response.data.data);
    } catch (error) {
      console.error('Error feeding:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdjustPH = async (action) => {
    try {
      const response = await axios.post('/api/aquarium/adjust-ph', { action });
      setAquariumData(response.data.data);
    } catch (error) {
      console.error('Error adjusting pH:', error);
    }
  };

  const handleAdjustWaterLevel = async (action) => {
    try {
      const response = await axios.post('/api/aquarium/adjust-water-level', { action });
      setAquariumData(response.data.data);
    } catch (error) {
      console.error('Error adjusting water level:', error);
    }
  };

  const getStatusColor = (type, value) => {
    if (type === 'temperature') {
      return value >= 24 && value <= 26 ? 'green' : 'orange';
    } else if (type === 'ph') {
      return value >= 6.5 && value <= 7.5 ? 'green' : 'orange';
    } else if (type === 'waterLevel') {
      return value >= 70 && value <= 80 ? 'green' : 'orange';
    }
    return 'green';
  };

  const formatLastFeedTime = (time) => {
    if (!time) return 'N/A';
    const date = new Date(time);
    return date.toLocaleString();
  };

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-left">
          <span className="header-icon">🌐</span>
          <h1 className="dashboard-title">Aquarium Command Center</h1>
        </div>
        <button className="logout-button" onClick={onLogout}>
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        {/* Top Row - Status Cards */}
        <div className="cards-row">
          {/* Water Temperature Card */}
          <div className="status-card">
            <div className="card-header">
              <h2 className="card-title">Water Temperature</h2>
              <span className={`status-badge ${getStatusColor('temperature', aquariumData.waterTemperature)}`}>
                Optimal
              </span>
            </div>
            <div className="card-value">
              <span className="value-number">{aquariumData.waterTemperature.toFixed(1)}</span>
              <span className="value-unit">°C</span>
            </div>
            <div className="card-footer">
              <span className="footer-icon">🌿</span>
              <span className="footer-text">Optimal</span>
            </div>
          </div>

          {/* pH Level Card */}
          <div className="status-card">
            <div className="card-header">
              <h2 className="card-title">pH Level</h2>
              <span className={`status-badge ${getStatusColor('ph', aquariumData.pHLevel)}`}>
                Optimal
              </span>
            </div>
            <div className="card-value">
              <span className="value-number">{aquariumData.pHLevel.toFixed(2)}</span>
              <span className="value-unit">pH</span>
            </div>
            <div className="card-footer">
              <span className="footer-icon">🔗</span>
              <span className="footer-text">Optimal</span>
            </div>
          </div>

          {/* Water Level Card */}
          <div className="status-card">
            <div className="card-header">
              <h2 className="card-title">Water Level</h2>
              <span className={`status-badge ${getStatusColor('waterLevel', aquariumData.waterLevel)}`}>
                Normal
              </span>
            </div>
            <div className="water-level-container">
              <div className="water-level-bar">
                <div 
                  className="water-level-fill" 
                  style={{ width: `${aquariumData.waterLevel}%` }}
                >
                  <span className="water-level-text">{aquariumData.waterLevel}%</span>
                </div>
              </div>
            </div>
            <div className="card-footer">
              <span className="footer-icon">⬜</span>
              <span className="footer-text">Depth is Normal</span>
            </div>
          </div>

          {/* Automated Feeding Card */}
          <div className="action-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="card-icon">📦</span>
                Automated Feeding
              </h2>
            </div>
            <p className="card-description">
              Dispense food immediately or review the schedule.
            </p>
            <p className="card-info">Last Dispense: {formatLastFeedTime(aquariumData.lastFeedTime)}</p>
            <button 
              className="feed-button"
              onClick={handleFeedNow}
              disabled={loading}
            >
              <span className="button-icon">🕐</span>
              Feed Now
            </button>
          </div>
        </div>

        {/* Bottom Row - Control Cards */}
        <div className="cards-row">
          {/* pH Correction Card */}
          <div className="control-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="card-icon">⚡</span>
                pH Correction
              </h2>
            </div>
            <p className="card-description">
              Stabilize the pH by adjusting the input level.
            </p>
            <div className="control-buttons">
              <button 
                className="control-button increase-button"
                onClick={() => handleAdjustPH('increase')}
              >
                Increase
              </button>
              <button 
                className="control-button decrease-button"
                onClick={() => handleAdjustPH('decrease')}
              >
                Decrease
              </button>
            </div>
          </div>

          {/* Water Level Adjust Card */}
          <div className="control-card">
            <div className="card-header">
              <h2 className="card-title">
                <span className="card-icon">⬇️</span>
                Water Level Adjust
              </h2>
            </div>
            <p className="card-description">
              Manually correct water level discrepancies.
            </p>
            <div className="control-buttons">
              <button 
                className="control-button increase-button"
                onClick={() => handleAdjustWaterLevel('increase')}
              >
                Increase
              </button>
              <button 
                className="control-button decrease-button"
                onClick={() => handleAdjustWaterLevel('decrease')}
              >
                Decrease
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

