# Complete Setup Guide for Syllagen MVP

This guide will walk you through setting up the entire Syllagen system from scratch.

## Prerequisites Installation

### 1. Install Node.js (v18 or higher)

**macOS (using Homebrew)**:
```bash
brew install node
```

**macOS (official installer)**:
Download from https://nodejs.org/

**Verify installation**:
```bash
node --version  # Should show v18.x.x or higher
npm --version   # Should show 9.x.x or higher
```

### 2. Install MongoDB

**Option A: MongoDB Community Server (Local)**

**macOS**:
```bash
brew tap mongodb/brew
brew install mongodb-community@7.0
brew services start mongodb-community@7.0
```

**Verify MongoDB is running**:
```bash
mongosh  # Should connect successfully
```

**Option B: MongoDB Atlas (Cloud - Recommended)**

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create new cluster (Free M0 tier available)
4. Get connection string:
   - Click "Connect" → "Connect your application"
   - Copy the connection string (looks like: `mongodb+srv://username:password@cluster.mongodb.net/`)

### 3. Get Gemini API Key

1. Visit https://makersuite.google.com/app/apikey
2. Sign in with Google account
3. Click "Create API Key"
4. Copy the API key (looks like: `AIzaSy...`)

## Backend Setup

### Step 1: Navigate to Backend Directory
```bash
cd ~/Desktop/syllagen/backend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install all required packages (Express, Mongoose, Gemini AI, etc.)

### Step 3: Configure Environment
```bash
cp .env.example .env
```

Now edit the `.env` file:
```bash
nano .env  # or use any text editor
```

Fill in your values:
```env
# If using local MongoDB:
MONGODB_URI=mongodb://localhost:27017/syllagen

# If using MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/syllagen

# Your Gemini API key:
GEMINI_API_KEY=AIzaSy_your_actual_api_key_here

# Server port:
PORT=3000

# Frontend URL:
FRONTEND_URL=http://localhost:4200

# JWT secret (any random string):
JWT_SECRET=your_random_secret_string_here
```

Save and exit (Ctrl+X, then Y, then Enter in nano)

### Step 4: Seed the Database
```bash
npm run seed
```

You should see:
```
✅ Connected to MongoDB
🗑️  Cleared existing data
✅ Seeded 4 teachers
✅ Seeded 8 books
✅ Seeded 3 syllabuses
✅ Seeded 5 courses
🎉 Database seeding completed successfully!
```

### Step 5: Start Backend Server
```bash
npm run dev
```

You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:3000
📊 API endpoints: http://localhost:3000/api
🏥 Health check: http://localhost:3000/api/health
```

**Test the backend**:
Open browser to http://localhost:3000/api/health

You should see:
```json
{
  "status": "OK",
  "message": "Syllagen API is running",
  "timestamp": "...",
  "database": "Connected"
}
```

**Keep this terminal window open** - the backend must stay running.

## Frontend Setup

Open a **new terminal window** (keep backend running in the first one).

### Step 1: Navigate to Frontend Directory
```bash
cd ~/Desktop/syllagen/frontend
```

### Step 2: Install Dependencies
```bash
npm install
```

This will install Angular, NG-ZORRO, and all dependencies.

### Step 3: Verify Configuration

Check `src/environments/environment.ts`:
```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:3000/api'
};
```

This should already be correct. If your backend runs on a different port, update this.

### Step 4: Start Frontend Server
```bash
npm start
```

You should see:
```
✔ Browser application bundle generation complete.
Initial Chunk Files | Names   | Size
...
** Angular Live Development Server is listening on localhost:4200 **
```

### Step 5: Open Application

Open your browser to: **http://localhost:4200**

You should see the Syllagen application with:
- Left sidebar navigation
- Dashboard page with correlation metrics
- All data loaded from backend

## Verification Checklist

Test each feature to ensure everything works:

### ✅ Dashboard
- [ ] Page loads without errors
- [ ] Metrics display correct numbers
- [ ] Tables show course data
- [ ] Excel export link works
- [ ] PDF export link works

### ✅ Library
- [ ] Books list displays
- [ ] Search functionality works
- [ ] Availability tags show correctly
- [ ] Statistics at bottom are accurate

### ✅ Courses
- [ ] Courses list displays with teacher info
- [ ] Textbooks show for each course
- [ ] Search works
- [ ] Statistics display correctly

### ✅ Teachers
- [ ] Teacher cards display
- [ ] Search works
- [ ] Expertise tags show
- [ ] All 4 teachers visible

## Troubleshooting

### Backend Issues

**Problem**: `npm: command not found`
**Solution**: Install Node.js (see Prerequisites)

**Problem**: `mongosh: command not found` or connection refused
**Solution**: Install MongoDB or use MongoDB Atlas

**Problem**: Gemini API errors in console
**Solution**: Check your API key is valid and properly set in `.env`

**Problem**: Port 3000 already in use
**Solution**: Stop other services or change PORT in `.env`

### Frontend Issues

**Problem**: `ng: command not found`
**Solution**: 
```bash
npm install -g @angular/cli
```

**Problem**: API calls fail (404 or connection refused)
**Solution**: Ensure backend is running on http://localhost:3000

**Problem**: Blank page or loading forever
**Solution**: 
1. Check browser console for errors (F12)
2. Verify backend is running and accessible
3. Check `environment.ts` has correct API URL

### Database Issues

**Problem**: Seeding fails with connection error
**Solution**: 
- Check MongoDB is running: `brew services list` (should show "started")
- Or check MongoDB Atlas connection string is correct

**Problem**: "Collection not found" errors
**Solution**: Run `npm run seed` again to recreate database

## Development Workflow

### Daily Startup

1. **Start MongoDB** (if local):
```bash
brew services start mongodb-community@7.0
```

2. **Start Backend** (Terminal 1):
```bash
cd ~/Desktop/syllagen/backend
npm run dev
```

3. **Start Frontend** (Terminal 2):
```bash
cd ~/Desktop/syllagen/frontend
npm start
```

4. **Open Browser**: http://localhost:4200

### Stopping Services

1. Press `Ctrl+C` in terminal windows (both frontend and backend)
2. Stop MongoDB (if local): `brew services stop mongodb-community@7.0`

### Resetting Database

To clear all data and start fresh:
```bash
cd ~/Desktop/syllagen/backend
npm run seed
```

## Next Steps

### For Development
- Explore the code in `backend/src` and `frontend/src/app`
- Modify seed data in `backend/src/seed.ts`
- Customize UI in Angular components
- Add new API endpoints in backend

### For Production Deployment
- Build frontend: `cd frontend && ng build --configuration production`
- Build backend: `cd backend && npm run build`
- Deploy to cloud service (e.g., Vercel, Heroku, DigitalOcean)
- Use MongoDB Atlas for production database
- Set environment variables in hosting platform

## Getting Help

1. **Check Logs**: Look at terminal output for errors
2. **Browser Console**: Press F12 and check Console tab
3. **API Testing**: Use http://localhost:3000/api/health to verify backend
4. **Documentation**: 
   - Backend: `/backend/README.md`
   - Frontend: `/frontend/README.md`
   - Main: `/README.md`

## Success!

If you can see the Dashboard with data and all navigation works, you're all set! 🎉

The system is now running and ready for:
- Testing all features
- Customization for your university
- Presentation/demo
- Further development

