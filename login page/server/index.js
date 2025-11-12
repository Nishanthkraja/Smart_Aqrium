const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// In-memory data store (in production, use a database)
let aquariumData = {
  waterTemperature: 25.0,
  pHLevel: 6.80,
  waterLevel: 75,
  lastFeedTime: null
};

// Authentication endpoint
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // Simple authentication (in production, use proper authentication)
  if (username === 'admin' && password === 'admin') {
    res.json({ success: true, message: 'Login successful' });
  } else {
    res.status(401).json({ success: false, message: 'Invalid credentials' });
  }
});

// Get aquarium data
app.get('/api/aquarium/data', (req, res) => {
  res.json(aquariumData);
});

// Update water temperature
app.post('/api/aquarium/temperature', (req, res) => {
  const { temperature } = req.body;
  if (temperature !== undefined) {
    aquariumData.waterTemperature = temperature;
    res.json({ success: true, data: aquariumData });
  } else {
    res.status(400).json({ success: false, message: 'Temperature value required' });
  }
});

// Update pH level
app.post('/api/aquarium/ph', (req, res) => {
  const { pH } = req.body;
  if (pH !== undefined) {
    aquariumData.pHLevel = pH;
    res.json({ success: true, data: aquariumData });
  } else {
    res.status(400).json({ success: false, message: 'pH value required' });
  }
});

// Update water level
app.post('/api/aquarium/water-level', (req, res) => {
  const { level } = req.body;
  if (level !== undefined && level >= 0 && level <= 100) {
    aquariumData.waterLevel = level;
    res.json({ success: true, data: aquariumData });
  } else {
    res.status(400).json({ success: false, message: 'Water level must be between 0 and 100' });
  }
});

// Feed fish
app.post('/api/aquarium/feed', (req, res) => {
  aquariumData.lastFeedTime = new Date().toISOString();
  res.json({ success: true, data: aquariumData });
});

// Adjust pH (increase/decrease)
app.post('/api/aquarium/adjust-ph', (req, res) => {
  const { action } = req.body; // 'increase' or 'decrease'
  const adjustment = action === 'increase' ? 0.1 : -0.1;
  aquariumData.pHLevel = Math.round((aquariumData.pHLevel + adjustment) * 100) / 100;
  aquariumData.pHLevel = Math.max(0, Math.min(14, aquariumData.pHLevel)); // Clamp between 0-14
  res.json({ success: true, data: aquariumData });
});

// Adjust water level (increase/decrease)
app.post('/api/aquarium/adjust-water-level', (req, res) => {
  const { action } = req.body; // 'increase' or 'decrease'
  const adjustment = action === 'increase' ? 5 : -5;
  aquariumData.waterLevel = Math.max(0, Math.min(100, aquariumData.waterLevel + adjustment));
  res.json({ success: true, data: aquariumData });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

