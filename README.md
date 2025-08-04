# 🎗️ Intern Dashboard

A modern, responsive web application for managing and tracking fundraising performance of intern with real-time data visualization, donor activity, and leaderboard functionality.

## ✨ Features

- **📊 Campaign Overview**: Real-time statistics and fundraising metrics
- **🏅 Leaderboard**: Ranking system for top fundraising campaigns
- **🌙 Dark Mode**: Toggle between light and dark themes
- **📱 Responsive Design**: Optimized for desktop, tablet, and mobile devices
- **🔐 Authentication**: Secure login system for organizers
- **📈 Data Visualization**: Interactive charts and donation indicators
- **📢 Recent Donor Activity**: Live donation feed and updates

## 🛠️ Tech Stack

### Frontend
- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and development server
- **React Router** - Client-side routing
- **Vanilla CSS** - Custom styling with CSS variables for theming
- **Google Fonts** - Inter font family for modern typography

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing
- **dotenv** - Environment variable management

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fundraising-dashboard
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd client
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../server
   npm install
   ```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd server
   npm start
   # Server will run on http://localhost:3001
   ```

2. **Start the Frontend Development Server**
   ```bash
   cd client
   npm run dev
   # Client will run on http://localhost:5173
   ```

3. **Access the Application**
   - Open your browser and navigate to `http://localhost:5173`
   - Use the demo credentials to login:
     - **Email**: demo@fundraiser.com
     - **Password**: password123

## 📁 Project Structure

```
intern-dashboard/
├── client/                     # Frontend (Vite + React)
│   ├── public/
│   │   └── vite.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── Dashboard.jsx   # Main dashboard component
│   │   │   ├── Dashboard.css   # Dashboard-specific styles
│   │   │   ├── Leaderboard.jsx # Leaderboard component
│   │   │   ├── Leaderboard.css # Leaderboard-specific styles
│   │   │   ├── Login.jsx       # Login page component
│   │   │   ├── Login.css       # Login-specific styles
│   │   │   ├── Header.jsx      # Navigation header
│   │   │   └── Sidebar.jsx     # Collapsible sidebar
│   │   ├── App.jsx             # Main app component
│   │   ├── main.jsx           # React entry point
│   │   └── index.css          # Global styles and CSS variables
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── server/                     # Backend (Node.js + Express)
│   ├── server.js              # Express server setup
│   └── package.json
├── README.md
└── .gitignore
```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/login` - Organizer authentication

### Dashboard
- `GET /api/health` - Server health check
- `GET /api/dashboard/stats` - Campaign statistics
- `GET /api/donations` - Recent donation feed

### Campaigns
- `GET /api/campaigns` - Get all fundraising campaigns
- `GET /api/campaigns/:id` - Get specific campaign details
- `GET /api/leaderboard` - Get ranked campaign data

## 📱 Responsive Breakpoints

- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile Large**: 480px - 767px
- **Mobile Small**: Below 480px

## 🎯 Key Components

### Dashboard
- Real-time campaign summary cards
- Donation trend charts
- Recent donor feed
- Quick action controls

### Leaderboard
- Top 3 campaigns podium
- Sortable donation data
- Category filtering
- Fundraising milestone badges

### Login
- Animated login UI
- Secure input validation
- Demo access support

## 🌟 Features in Detail

### Performance Optimization
- **Vite** for fast builds
- **React Router** for lazy loading
- **Minimal dependencies** for performance

### Accessibility
- **Semantic HTML**
- **ARIA** support
- **Keyboard navigation**
- **High contrast UI**

### User Experience
- **Smooth animations**
- **Loading states**
- **Toast notifications**
- **Responsive layouts**

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

If you encounter any issues or have questions:

1. Check existing GitHub issues
2. Open a new issue with full details
3. Attach screenshots or reproduction steps if UI-related

## 🔮 Future Enhancements

- Real-time donor feed with WebSockets
- Campaign-specific analytics and exports
- Email updates to campaign owners
- Role-based access (organizer, donor, admin)
- Payment gateway integration
- Public donation page view

---

Built with ❤️ using React, Node.js, and modern web technologies.
