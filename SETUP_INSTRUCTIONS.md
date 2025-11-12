# Setup Instructions for Syllagen

## Prerequisites

This application requires **Node.js** to be installed on your system.

## Step 1: Install Node.js

### Option A: Official Installer (Easiest)
1. Go to: **https://nodejs.org/**
2. Download the **LTS (Long Term Support)** version
3. Run the installer and follow the prompts
4. Restart your terminal after installation

### Option B: Using Homebrew (macOS)
If you have Homebrew installed:
```bash
brew install node
```

### Option C: Using NVM (Node Version Manager)
For more control over Node versions:
```bash
# Install NVM
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash

# Restart your terminal, then:
nvm install --lts
nvm use --lts
```

## Step 2: Verify Installation

Open a new terminal window and run:
```bash
node --version
npm --version
```

You should see version numbers like:
```
v18.17.0 (or higher)
9.6.7 (or higher)
```

## Step 3: Install Project Dependencies

Navigate to the project directory and install dependencies:
```bash
cd /Users/nolanch/Desktop/syllagen
npm install
```

This will install:
- React 18
- TypeScript
- Tailwind CSS
- React Router
- Vite
- Lucide React icons
- All other dependencies

## Step 4: Run the Development Server

```bash
npm run dev
```

You should see output like:
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
  ➜  press h to show help
```

## Step 5: Open in Browser

Open your web browser and go to:
```
http://localhost:5173
```

You should see the Syllagen application!

## Troubleshooting

### "npm: command not found"
- Node.js is not installed or not in your PATH
- Try closing and reopening your terminal after installation
- Run `which node` to verify it's installed

### "Port 5173 already in use"
- Another application is using that port
- Stop the other application or change the port in `vite.config.ts`

### "Module not found" errors
- Dependencies may not be installed correctly
- Try: `rm -rf node_modules package-lock.json && npm install`

### Page shows blank screen
- Check browser console for errors (F12 or Cmd+Option+I)
- Verify all files were created correctly
- Make sure you're on the correct URL

## Quick Reference

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Need Help?

Check these files for more information:
- `README.md` - Project overview and features
- `QUICKSTART.md` - Quick start guide
- `USER_FLOW.md` - How to use the application
- `PROJECT_SUMMARY.md` - Complete feature list

---

**Note**: This is a demonstration project with mock data. All functions will show alerts instead of performing actual database operations.

