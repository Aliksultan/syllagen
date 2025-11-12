# Quick Start Guide

## Installation & Running

### Option 1: Using the setup script (Recommended)
```bash
./setup.sh
```

### Option 2: Manual installation
```bash
npm install
npm run dev
```

## Access the Application

Once the development server is running, open your browser and go to:
```
http://localhost:5173
```

## Navigation Guide

### Main Dashboard (/)
- View overall statistics
- See all courses with assigned teachers
- Quick overview of department status

### Library (/library)
- Browse all available textbooks
- View book details and availability
- Click "Book Recommendations" to see AI-powered purchase suggestions
- Click any book to see:
  - Which courses use this book
  - Top universities using this book
  - Option to generate syllabus from the book

### Courses (/courses)
- View all courses
- Create new course (traditional method)
- Use "Automatic Creation" for AI-powered course setup
- Manage syllabuses

### Teachers (/teachers)
- View all faculty members
- See teaching assignments
- Track course load and student counts

## Features to Explore

1. **Book Recommendations**: Click the button on the Library page to see AI-recommended books based on top university curricula

2. **Syllabus Generation**: Click any book → "Generate Syllabus from Book" → Configure settings → Generate

3. **Automatic Course Creation**: Go to Courses → "Automatic Creation" → Enter course name → Get AI-recommended textbooks

4. **Manual Course Creation**: Go to Courses → "New Course" → Fill form with options to:
   - Select existing syllabus
   - Create new syllabus (manual or PDF upload)
   - Choose multiple textbooks

## Note

This is a **demonstration project** with mock data. All buttons and forms will show alerts instead of performing actual database operations. The focus is on UI/UX and user flow demonstration.

## Troubleshooting

If you encounter any issues:
1. Make sure Node.js (v16+) is installed: `node --version`
2. Clear node_modules and reinstall: `rm -rf node_modules package-lock.json && npm install`
3. Make sure port 5173 is not in use by another application

