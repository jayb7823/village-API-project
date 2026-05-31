const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// Sample data
const states = [
  { code: "27", name: "Maharashtra" },
  { code: "08", name: "Rajasthan" },
  { code: "09", name: "Uttar Pradesh" }
];

const villages = [
  {
    villageCode: "525002",
    villageName: "Manibeli",
    subDistrictName: "Akkalkuwa",
    districtName: "Nandurbar",
    stateName: "Maharashtra",
    stateCode: "27",
    districtCode: "497",
    subDistrictCode: "03950",
    population: 2500
  },
  {
    villageCode: "525003",
    villageName: "Dhankhedi",
    subDistrictName: "Akkalkuwa",
    districtName: "Nandurbar",
    stateName: "Maharashtra",
    stateCode: "27",
    districtCode: "497",
    subDistrictCode: "03950",
    population: 3200
  },
  {
    villageCode: "080001",
    villageName: "Bagru",
    subDistrictName: "Sanganer",
    districtName: "Jaipur",
    stateName: "Rajasthan",
    stateCode: "08",
    districtCode: "101",
    subDistrictCode: "00500",
    population: 8500
  }
];

// Root endpoint
app.get('/', (req, res) => {
  res.json({
    message: 'Village API Server',
    version: '1.0.0',
    endpoints: {
      health: '/health',
      states: '/api/v1/states',
      search: '/api/v1/search?q=query',
      autocomplete: '/api/v1/autocomplete?q=query'
    }
  });
});

// Health check (no auth required)
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// API Key check middleware (for /api routes only)
app.use('/api/v1', (req, res, next) => {
  const validKeys = (process.env.VALID_API_KEYS || 'dev-key-123').split(',');
  const apiKey = req.headers['x-api-key'];
  
  if (!apiKey || !validKeys.includes(apiKey.trim())) {
    return res.status(401).json({
      success: false,
      error: { code: 'INVALID_API_KEY', message: 'API key required' }
    });
  }
  next();
});

// GET /api/v1/states
app.get('/api/v1/states', (req, res) => {
  res.json({
    success: true,
    count: states.length,
    data: states
  });
});

// GET /api/v1/search
app.get('/api/v1/search', (req, res) => {
  const q = req.query.q;
  
  if (!q || q.length < 2) {
    return res.status(400).json({
      success: false,
      error: { code: 'INVALID_QUERY', message: 'Query too short' }
    });
  }
  
  const results = villages.filter(v => 
    v.villageName.toLowerCase().includes(q.toLowerCase())
  ).map(v => ({
    value: `village_${v.villageCode}`,
    label: v.villageName,
    fullAddress: `${v.villageName}, ${v.subDistrictName}, ${v.districtName}, ${v.stateName}, India`,
    hierarchy: {
      village: v.villageName,
      subDistrict: v.subDistrictName,
      district: v.districtName,
      state: v.stateName,
      country: "India"
    }
  }));
  
  res.json({
    success: true,
    count: results.length,
    data: results
  });
});

// GET /api/v1/autocomplete
app.get('/api/v1/autocomplete', (req, res) => {
  const q = req.query.q;
  
  if (!q || q.length < 2) {
    return res.status(400).json({
      success: false,
      error: { code: 'INVALID_QUERY', message: 'Query too short' }
    });
  }
  
  const results = villages
    .filter(v => v.villageName.toLowerCase().includes(q.toLowerCase()))
    .slice(0, 10)
    .map(v => ({
      value: `village_${v.villageCode}`,
      label: `${v.villageName} (${v.subDistrictName}, ${v.districtName})`,
      fullAddress: `${v.villageName}, ${v.subDistrictName}, ${v.districtName}, ${v.stateName}, India`
    }));
  
  res.json({
    success: true,
    count: results.length,
    data: results
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log('============================================');
  console.log('🚀 Server is running!');
  console.log('📍 URL: http://localhost:' + PORT);
  console.log('📚 API: http://localhost:' + PORT + '/api/v1');
  console.log('============================================');
});