# Quick Setup Guide

## Step 1: Install Dependencies

Run this command to install all dependencies for both server and client:

```bash
npm run install-all
```

Or install them separately:

```bash
# Install server dependencies
npm install

# Install client dependencies
cd client
npm install
cd ..
```

## Step 2: Start the Application

### Option 1: Run Both Server and Client Together (Recommended)

```bash
npm run dev
```

This will start:
- Backend server on http://localhost:5000
- React frontend on http://localhost:3000

### Option 2: Run Separately

**Terminal 1 - Start Server:**
```bash
npm run server
```

**Terminal 2 - Start Client:**
```bash
npm run client
```

## Step 3: Access the Application

1. Open your browser and navigate to: http://localhost:3000
2. You will see the login page
3. Use these credentials to login:
   - Username: `admin`
   - Password: `admin`
4. After login, you'll be redirected to the dashboard

## Troubleshooting

### Port Already in Use

If port 5000 or 3000 is already in use:

1. **Change server port**: Edit `server/index.js` and change `PORT` variable
2. **Change client port**: Create a `.env` file in `client/` folder and add:
   ```
   PORT=3001
   ```

### Dependencies Installation Issues

If you encounter issues installing dependencies:

1. Clear npm cache: `npm cache clean --force`
2. Delete `node_modules` folders
3. Delete `package-lock.json` files
4. Run `npm install` again

### CORS Issues

The server is configured to allow CORS from the React app. If you encounter CORS errors, make sure:
- The server is running on port 5000
- The client proxy is configured correctly in `client/package.json`

## Testing the Features

### Dashboard Features:
1. **Water Temperature**: Displays current temperature (default: 25.0°C)
2. **pH Level**: Shows pH level (default: 6.80)
3. **Water Level**: Visual bar showing water level (default: 75%)
4. **Feed Now**: Click to trigger feeding (updates last feed time)
5. **pH Correction**: Use Increase/Decrease buttons to adjust pH
6. **Water Level Adjust**: Use Increase/Decrease buttons to adjust water level

### API Testing:
You can test the API endpoints using curl or Postman:

```bash
# Login
curl -X POST http://localhost:5000/api/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin"}'

# Get aquarium data
curl http://localhost:5000/api/aquarium/data

# Feed fish
curl -X POST http://localhost:5000/api/aquarium/feed

# Adjust pH
curl -X POST http://localhost:5000/api/aquarium/adjust-ph \
  -H "Content-Type: application/json" \
  -d '{"action":"increase"}'

# Adjust water level
curl -X POST http://localhost:5000/api/aquarium/adjust-water-level \
  -H "Content-Type: application/json" \
  -d '{"action":"increase"}'
```

## Next Steps

- Customize the styling to match your preferences
- Add database integration for persistent data
- Implement real-time updates using WebSockets
- Add user authentication with JWT tokens
- Create historical data charts
- Add alert notifications for critical parameters

