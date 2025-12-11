# Setup Guide - Daily Expenses Tracker

## Prerequisites

Before running this project, you need to install:

1. **Node.js** (includes npm)
   - Download from: https://nodejs.org/
   - Choose the LTS (Long Term Support) version
   - Run the installer and follow the prompts
   - Make sure to check "Add to PATH" during installation

2. **MongoDB**
   - Option 1: Install MongoDB locally
     - Download from: https://www.mongodb.com/try/download/community
     - Or use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas
   - Option 2: Use MongoDB Atlas (recommended for beginners)
     - Free tier available
     - Get connection string from Atlas dashboard

## Installation Steps

1. **Install Node.js** (if not already installed)
   - Visit https://nodejs.org/ and download the LTS version
   - Run the installer
   - Restart your terminal/PowerShell after installation

2. **Verify Installation**
   ```powershell
   node --version
   npm --version
   ```

3. **Install Project Dependencies**
   ```powershell
   npm install
   ```

4. **Set Up MongoDB Connection**
   
   Create a `.env` file in the project root:
   ```
   MONGODB_URI=mongodb://localhost:27017/expenses_db
   PORT=3000
   ```
   
   Or for MongoDB Atlas:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/expenses_db
   PORT=3000
   ```

5. **Start MongoDB** (if using local MongoDB)
   - Make sure MongoDB service is running
   - Or start it manually: `mongod`

6. **Run the Project**
   ```powershell
   npm start
   ```

7. **Open in Browser**
   - Navigate to: http://localhost:3000

## Troubleshooting

- **"npm is not recognized"**: Node.js is not installed or not in PATH. Reinstall Node.js and restart terminal.
- **MongoDB connection error**: Make sure MongoDB is running or check your connection string in `.env`
- **Port already in use**: Change PORT in `.env` file to a different number (e.g., 3001)

