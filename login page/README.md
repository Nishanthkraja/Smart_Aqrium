# Smart Aquarium Management System

A modern web application for managing aquarium parameters built with Node.js and React.js.

## Features

- **Login System**: Secure authentication with username/password
- **Dashboard**: Real-time monitoring of aquarium parameters
  - Water Temperature monitoring
  - pH Level monitoring
  - Water Level monitoring with visual bar
  - Automated Feeding system
  - pH Correction controls
  - Water Level Adjustment controls

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js, React Router
- **Styling**: CSS3 with modern design

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Setup

1. Install server dependencies:
```bash
npm install
```

2. Install client dependencies:
```bash
cd client
npm install
cd ..
```

Or install all dependencies at once:
```bash
npm run install-all
```

## Running the Application

### Development Mode

Run both server and client concurrently:
```bash
npm run dev
```

Or run them separately:

1. Start the server (in one terminal):
```bash
npm run server
```

2. Start the client (in another terminal):
```bash
npm run client
```

### Access the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## Default Login Credentials

- Username: `admin`
- Password: `admin`

## API Endpoints

- `POST /api/login` - User authentication
- `GET /api/aquarium/data` - Get all aquarium data
- `POST /api/aquarium/feed` - Trigger feeding
- `POST /api/aquarium/adjust-ph` - Adjust pH level (increase/decrease)
- `POST /api/aquarium/adjust-water-level` - Adjust water level (increase/decrease)

## Project Structure

```
├── server/
│   └── index.js          # Express server and API routes
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Login.js
│       │   ├── Login.css
│       │   ├── Dashboard.js
│       │   └── Dashboard.css
│       ├── App.js
│       ├── App.css
│       ├── index.js
│       └── index.css
├── package.json
└── README.md
```

## Features Description

### Login Page
- Clean, modern design with light blue background
- Username and password input fields
- Authentication validation

### Dashboard
- **Water Temperature Card**: Displays current temperature with optimal status
- **pH Level Card**: Shows pH level with status indicator
- **Water Level Card**: Visual bar representation of water level (0-100%)
- **Automated Feeding Card**: Trigger feeding and view last feed time
- **pH Correction Card**: Increase or decrease pH levels
- **Water Level Adjust Card**: Increase or decrease water levels

## Future Enhancements

- Database integration for persistent data storage
- User authentication with JWT tokens
- Real-time updates using WebSockets
- Historical data charts and analytics
- Alert system for critical parameters
- Multiple aquarium support

## License

ISC

