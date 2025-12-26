# Utilix - Management System for Utilities Camp Control

A comprehensive management system for tracking and managing electricity and water usage in refugee camps. This system enables real-time monitoring, fair resource distribution, and intelligent sharing mechanisms.

## Features

### 🏠 Admin Home Page
- Real-time electricity and water consumption monitoring
- Balance tracking with card management
- Usage statistics and charts
- Room/device management
- Notifications and alerts

### 👥 Users List Page
- Complete user management interface
- Search and filter functionality
- User status tracking (Active, Low Balance, Critical)
- Detailed usage statistics per user
- Quick actions (View, Edit, Delete)

### 🔄 Auto Resource Sharing System
- Intelligent resource distribution across camps
- Real-time sharing history and analytics
- Configurable sharing rules and modes
- System alerts and notifications
- Resource distribution charts

## Technology Stack

- **React 18** - UI framework
- **React Router** - Navigation and routing
- **Recharts** - Data visualization
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── Layout.jsx       # Main layout wrapper
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── Header.jsx       # Top header bar
│   │   └── Card.jsx         # Reusable card component
│   ├── pages/
│   │   ├── AdminHomePage.jsx           # Admin dashboard
│   │   ├── UsersList.jsx               # User management page
│   │   └── AutoResourceSharing.jsx     # Resource sharing system
│   ├── App.jsx              # Main app component with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html
├── package.json
└── vite.config.js
```

## Pages

### Admin Home Page (`/`)
- Dashboard overview with key metrics
- Electricity and water consumption cards
- Balance management
- Usage charts and statistics
- Notifications panel

### Users List (`/users`)
- User table with search and filter
- Statistics cards (Total, Active, Low Balance, Critical)
- User details and actions
- Status indicators

### Auto Resource Sharing (`/resource-sharing`)
- Resource distribution visualization
- Sharing history charts
- Active sharing rules management
- System alerts and notifications
- Sharing mode controls

## Usage

1. Navigate between pages using the sidebar menu
2. Use the search bar in the header to find specific information
3. Monitor real-time usage on the Admin Home Page
4. Manage users and their status on the Users List page
5. Configure and monitor resource sharing on the Auto Resource Sharing page

## Development

- The app uses React Router for navigation
- All components are styled with inline styles matching the dark theme
- Charts are powered by Recharts library
- Icons are from Lucide React

## Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## License

This project is developed for managing utilities in refugee camps.

