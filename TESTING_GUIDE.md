# Syllagen MVP Testing Guide

## Quick Status Check

**Backend:** Running on http://localhost:3000 ✅  
**Frontend:** Running on http://localhost:4200 (should auto-compile)  
**Database:** MongoDB connected with 5 courses, 8 books, 4 teachers ✅

---

## Step-by-Step Testing

### 1. Dashboard Page (Main Page)

**URL:** http://localhost:4200/dashboard

**Test:**
- [ ] Page loads without errors
- [ ] 4 metric cards show at top (Average Coverage, Compliant Courses, Below Standard, Books to Acquire)
- [ ] Algorithm visualization shows (Syllabuses → AI → Textbooks → Coverage)
- [ ] "Courses Below Standard" table shows 4 rows
- [ ] "Recommended Book Acquisitions" table shows 3 books
- [ ] "Book Availability Report by Course" table shows all 5 courses
- [ ] Click course code → Should navigate to Course Detail page
- [ ] Click "Export Deficit Report" → Should download Excel file
- [ ] Click "Excel" button → Should download Excel file
- [ ] Click "PDF" button → Should download PDF file

**Expected Data:**
- Average Coverage: ~28%
- Compliant Courses: 1/5
- Below Standard: 4

---

### 2. Library Page

**URL:** http://localhost:4200/library

**Test:**
- [ ] Shows 8 books in table
- [ ] Search box works (try typing "Algorithm")
- [ ] Availability tags show correctly (Physical & Online, Physical Only, etc.)
- [ ] Statistics at bottom show correct counts
- [ ] Click "View Details" on any book → Should go to Book Detail page

---

### 3. Book Detail Page (NEW)

**URL:** Click any book from Library page

**Test:**
- [ ] Book information displays (title, author, ISBN, publisher, year)
- [ ] Availability status shows correctly
- [ ] Physical copies count displays
- [ ] Online access link shows (if applicable)
- [ ] Topics covered section shows tags
- [ ] "Courses Using This Textbook" section shows courses
- [ ] "Used by Top Universities" shows 4 university cards with rankings
- [ ] Click "Generate Syllabus from This Book" → Should navigate to Syllabus Generator
- [ ] Click "Back to Library" → Returns to library page

---

### 4. Book Recommendations Page (NEW)

**URL:** http://localhost:4200/library/recommendations  
**Or:** Click "Library" → "Recommendations" in sidebar

**Test:**
- [ ] Page loads with 3 recommended books
- [ ] Summary card shows: 3 books, budget total
- [ ] "Recommended Books for Purchase" table has 3 rows
- [ ] Priority tags show (High, Medium, Critical)
- [ ] Course tags show which courses need each book
- [ ] "Used by Top Universities" section shows 4 cards with rankings
- [ ] "Suitable for Your Courses" section shows 6 book cards
- [ ] Budget summary at bottom shows total cost

---

### 5. Courses Page

**URL:** http://localhost:4200/courses

**Test:**
- [ ] Shows 5 courses
- [ ] Each course shows teacher name, students, textbooks
- [ ] Search works (try "CS401")
- [ ] Statistics at bottom correct
- [ ] Click "View Details" on any course → Goes to Course Detail
- [ ] Click "Create New Course" button → Goes to New Course Wizard

---

### 6. Course Detail Page (NEW)

**URL:** Click any course from Courses page or Dashboard

**Test:**
- [ ] Course header shows code, name, back button
- [ ] Descriptions show: instructor, students, semester, level, department, coverage
- [ ] "Syllabus Topics" card shows list of topics
- [ ] "Assigned Textbooks" shows books for the course
- [ ] "Topic Coverage Analysis" table shows each topic vs textbook coverage
- [ ] Checkmarks/X marks show which books cover which topics
- [ ] "Recommended Books for Uncovered Topics" section appears if topics not covered
- [ ] Recommended books show which topics they cover
- [ ] Tags show "In Library" or "Purchase Needed"
- [ ] "Back to Courses" button works
- [ ] "Adjust Syllabus" button present

---

### 7. Teachers Page

**URL:** http://localhost:4200/teachers

**Test:**
- [ ] Shows 4 teacher cards
- [ ] Each card shows name, email, department, expertise
- [ ] Search works
- [ ] Statistics at bottom correct (CS: 3, SE: 1)

---

### 8. AI Course Creation (NEW - CRITICAL)

**URL:** http://localhost:4200/ai/create-course  
**Or:** Sidebar → "AI Tools" → "Course Creator"

**Test:**
- [ ] Input field visible
- [ ] Enter course name (e.g., "Blockchain Technologies")
- [ ] Click "Generate Course with AI" button
- [ ] Loading animation shows 4 steps progressively:
  - Analyzing course name... ✓
  - Searching global curricula... ✓
  - Matching with library... ✓
  - Generating details... ✓
- [ ] Progress bar advances
- [ ] After ~6-10 seconds, AI results appear
- [ ] Shows: course code, level, description
- [ ] Shows learning outcomes (5 items)
- [ ] Shows suggested topics (8-10 topics)
- [ ] Shows recommended textbooks from library (up to 4 books)
- [ ] Shows prerequisites
- [ ] "Create Course" button visible
- [ ] Click "Create Course" → Should save and navigate to new course

**⚠️ Requires:** Valid Gemini API key in backend/.env

**If it fails:** Check backend terminal for Gemini API errors

---

### 9. Syllabus Generation (NEW - CRITICAL)

**URL:** http://localhost:4200/ai/generate-syllabus  
**Or:** Sidebar → "AI Tools" → "Syllabus Generator"  
**Or:** From Book Detail page, click "Generate Syllabus from This Book"

**Test:**
- [ ] Book dropdown shows all available books (7-8 books)
- [ ] Select a book (e.g., "Introduction to Algorithms")
- [ ] Configure: Standard (ABET), Weeks (14), Level (undergraduate), Credits (3)
- [ ] Click "Generate Syllabus with AI"
- [ ] Loading state shows
- [ ] After 5-10 seconds, generated syllabus appears
- [ ] Shows: syllabus name, description, weekly topics (14 topics)
- [ ] Shows learning outcomes
- [ ] Shows prerequisites
- [ ] "Save Syllabus" button works
- [ ] Click "Regenerate" → Clears results

**⚠️ Requires:** Valid Gemini API key in backend/.env

---

### 10. New Course Wizard (NEW)

**URL:** http://localhost:4200/courses/new/wizard  
**Or:** Courses page → "Create New Course" button

**Test:**
- [ ] Step progress indicator shows 4 steps at top
- [ ] **Step 1 - Basic Info:**
  - [ ] Enter course code (e.g., "CS501")
  - [ ] Enter course name (e.g., "Advanced AI")
  - [ ] Select semester
  - [ ] Set student count
  - [ ] Click "Next"
- [ ] **Step 2 - Details:**
  - [ ] Select level (undergraduate/graduate)
  - [ ] Select department
  - [ ] Enter description (required)
  - [ ] Click "Next"
- [ ] **Step 3 - Syllabus:**
  - [ ] Choose "Choose Existing Syllabus"
  - [ ] Select from dropdown (3 syllabuses available)
  - [ ] Click "Next"
- [ ] **Step 4 - Textbooks:**
  - [ ] Select instructor from dropdown (4 teachers)
  - [ ] "AI-Recommended Textbooks" section shows matching books
  - [ ] Checkboxes to select books
  - [ ] Click "Create Course"
  - [ ] Success message appears
  - [ ] Redirects to new course detail page

---

## Common Issues & Solutions

### ❌ Empty Dashboard
**Problem:** No data showing  
**Solution:** Backend not running - check it's on port 3000

### ❌ 404 Errors in Console
**Problem:** API calls failing  
**Solution:** Check backend is running, verify CORS settings

### ❌ AI Features Return Errors
**Problem:** Gemini API calls fail  
**Solution:** 
1. Check Gemini API key in `backend/.env`
2. Verify key is active at https://makersuite.google.com/
3. Check backend terminal for error messages

### ❌ Export Buttons Don't Download
**Problem:** Click doesn't trigger download  
**Solution:** Backend must be running - check `/api/reports/*` endpoints

### ❌ New Pages Show 404
**Problem:** Routes not found  
**Solution:** Restart Angular dev server (Ctrl+C and `npm start`)

---

## Testing Priority

**Critical (Must Work for Demo):**
1. Dashboard with real data ✅
2. Course Detail page with coverage analysis
3. AI Course Creation (if Gemini key works)
4. Export functionality (Excel/PDF downloads)

**Important (Should Work):**
5. Book Detail page
6. Book Recommendations
7. All navigation links
8. Search functionality

**Nice to Have:**
9. Syllabus Generation
10. New Course Wizard full flow

---

## Browser Console Check

Press **F12** in browser to open DevTools:

**Console Tab:**
- Should see NO red errors
- May see some warnings (ignore them)
- API calls should show 200 status codes

**Network Tab:**
- Filter by "XHR"
- Should see successful calls to localhost:3000/api/*
- Status: 200 OK

---

## API Endpoint Quick Test

Test these in browser or Postman:

```
http://localhost:3000/api/health
http://localhost:3000/api/books
http://localhost:3000/api/courses
http://localhost:3000/api/teachers
http://localhost:3000/api/reports/dashboard
http://localhost:3000/api/correlation/availability
```

All should return JSON data.

---

## What's Next

1. **User tests all features** (30 minutes)
2. **Report any bugs** found during testing
3. **Fix bugs** (as needed)
4. **Test AI features** with Gemini (if key configured)
5. **Polish UI** based on feedback
6. **Prepare demo** script

---

**Current Status: 90% Complete**  
**Remaining: Testing + Bug Fixes + AI Integration Testing**

