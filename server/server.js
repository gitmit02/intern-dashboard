// server.js
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://127.0.0.1:5173'],
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    message: 'She Can Foundation Fundraising API running',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// --- Mock Fundraising Data ---
const mockCampaigns = [
  {
    id: 1,
    title: "Education for Girls",
    amountRaised: 45000,
    goalAmount: 100000,
    donors: 120,
    progress: 45,
    avatar: '📚',
    recentHighlight: 'Reached 100 donors milestone'
  },
  {
    id: 2,
    title: "Menstrual Hygiene Kits",
    amountRaised: 75000,
    goalAmount: 75000,
    donors: 98,
    progress: 100,
    avatar: '🩸',
    recentHighlight: 'Campaign Fully Funded!'
  },
  // Add more campaigns...
];

const mockActivities = [
  {
    id: 1,
    user: 'Anita Sharma',
    action: 'Donated ₹1000 to "Education for Girls"',
    time: '2 hours ago',
    type: 'donation'
  },
  {
    id: 2,
    user: 'Kavita Yadav',
    action: 'Started new campaign "Rural Health Drive"',
    time: '5 hours ago',
    type: 'campaign'
  }
];

// --- API Routes ---

app.get('/api/fundraising-dashboard', (req, res) => {
  res.json({
    stats: {
      totalRaised: 875000,
      totalDonors: 154,
      campaigns: 7,
      avgDonation: 5683.44
    },
    donationTrends: [
      { month: 'Jan', amount: 54000 },
      { month: 'Feb', amount: 69000 },
      { month: 'Mar', amount: 73000 },
      { month: 'Apr', amount: 91000 },
      { month: 'May', amount: 105000 },
      { month: 'Jun', amount: 123000 }
    ],
    recentActivities: [
      { id: 1, by: 'Ananya Sharma', action: 'Donated ₹5,000 to Women Education Fund', time: '2 hours ago', type: 'donation' },
      { id: 2, by: 'Volunteer Team', action: 'Organized "Walk for Change" event', time: '6 hours ago', type: 'event' },
      { id: 3, by: 'Ravi Mehta', action: 'Donated ₹2,500 to Health Aid Campaign', time: 'Yesterday', type: 'donation' },
      { id: 4, by: 'She Can Admin', action: 'Updated campaign target to ₹1,000,000', time: '2 days ago', type: 'update' }
    ]
  });
});


// Get All Campaigns
app.get('/api/campaigns', (req, res) => {
  res.json({
    success: true,
    data: mockCampaigns,
    total: mockCampaigns.length
  });
});

// Get Campaign by ID
app.get('/api/campaigns/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const campaign = mockCampaigns.find(c => c.id === id);

  if (!campaign) {
    return res.status(404).json({
      success: false,
      message: 'Campaign not found'
    });
  }

  res.json({
    success: true,
    data: campaign
  });
});

// Get Leaderboard (Top Donors or Top Campaigns)
app.get('/api/leaderboard', (req, res) => {
  const { sortBy = 'amountRaised', order = 'desc' } = req.query;

  let campaigns = [...mockCampaigns];
  campaigns.sort((a, b) => {
    const aVal = a[sortBy];
    const bVal = b[sortBy];
    return order === 'desc' ? bVal - aVal : aVal - bVal;
  });

  campaigns.forEach((c, index) => c.rank = index + 1);

  res.json({
    success: true,
    data: campaigns
  });
});

// Recent Activity
app.get('/api/activities', (req, res) => {
  const { limit = 10 } = req.query;
  const limited = mockActivities.slice(0, parseInt(limit));
  res.json({
    success: true,
    data: limited
  });
});

// Dashboard Stats
app.get('/api/dashboard/stats', (req, res) => {
  const stats = {
    totalCampaigns: mockCampaigns.length,
    totalRaised: mockCampaigns.reduce((sum, c) => sum + c.amountRaised, 0),
    totalDonors: mockCampaigns.reduce((sum, c) => sum + c.donors, 0),
    fullyFunded: mockCampaigns.filter(c => c.progress >= 100).length
  };
  res.json({
    success: true,
    data: stats
  });
});

// Authentication (Mock)
app.post('/api/auth/login', (req, res) => {
  const { email, password } = req.body;

  if (email && password) {
    res.json({
      success: true,
      data: {
        token: 'mock-fundraising-token',
        user: {
          name: 'Fundraising Admin',
          email
        }
      }
    });
  } else {
    res.status(400).json({ success: false, message: 'Email and password required' });
  }
});

// Error Handling
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ success: false, message: 'Server error', error: err.message });
});

// 404
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.originalUrl} not found`
  });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚀 Fundraising API running at http://localhost:${PORT}`);
});
