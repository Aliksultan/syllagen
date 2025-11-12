# User Flow Guide - Syllagen

## Department Head Workflows

### Workflow 1: Purchase New Books for Department

```
1. Dashboard (/)
   ↓ Click "Library" in sidebar
   
2. Library (/library)
   ↓ Click "Book Recommendations" button
   
3. Book Recommendations (/library/recommendations)
   ↓ View AI-suggested books
   ↓ See which universities use them
   ↓ See which courses they'd suit
   ↓ Click "Purchase" button
   
✅ Done: Decision made on books to purchase
```

### Workflow 2: Generate Syllabus from Book

```
1. Library (/library)
   ↓ Click on any book card
   
2. Book Detail (/library/book/:id)
   ↓ View book details
   ↓ See current usage
   ↓ Click "Generate Syllabus from Book"
   
3. Syllabus Generation (/library/book/:id/generate-syllabus)
   ↓ Configure:
     - Standard (ABET, ACM, etc.)
     - Course length
     - Level
     - Prerequisites
     - Focus areas
   ↓ Click "Generate Syllabus"
   
✅ Done: New syllabus created from textbook
```

### Workflow 3: Create Course (Traditional Method)

```
1. Courses (/courses)
   ↓ Click "New Course" button
   
2. New Course (/courses/new)
   ↓ Fill in course details:
     - Code & Semester
     - Name
     - Teacher
     - Expected students
     - Select textbooks
   ↓ Choose syllabus option:
   
   Option A: Use existing syllabus
   ↓ Select from dropdown
   
   Option B: Create new syllabus
   ↓ Click "Go to Syllabus Creation"
   
3. New Syllabus (/courses/new-syllabus)
   ↓ Choose creation method:
   
   Method A: Manual Entry
   ↓ Fill form with topics, outcomes, etc.
   ↓ Click "Create Syllabus"
   
   Method B: Upload PDF
   ↓ Upload PDF file
   ↓ Wait for auto-fill
   ↓ Review and edit
   ↓ Click "Create Syllabus"
   
   ↓ Return to New Course page
   
4. Back to New Course
   ↓ Click "Create Course"
   
✅ Done: New course with full details created
```

### Workflow 4: Create Course (Automatic AI Method)

```
1. Courses (/courses)
   ↓ Click "Automatic Creation" button
   
2. Automatic Course Creation (/courses/automatic)
   ↓ Enter course name (e.g., "Advanced Algorithms")
   ↓ Click "Analyze"
   ↓ Wait for AI analysis
   
3. View Recommendations
   ↓ See suggested textbooks
   ↓ View why each is recommended
   ↓ Check which universities use them
   ↓ Select multiple books (checkboxes)
   ↓ Click "Create Course with N Textbook(s)"
   
✅ Done: Course created with AI-selected textbooks
```

### Workflow 5: Review Book Usage

```
1. Library (/library)
   ↓ Click on any book
   
2. Book Detail (/library/book/:id)
   ↓ View "Used in Your Courses" section
   ↓ See which courses currently use this book
   ↓ View "Used by Top Universities" section
   ↓ See MIT, Stanford, Harvard, etc. courses
   
✅ Done: Understanding of book usage patterns
```

### Workflow 6: Review Teacher Workload

```
1. Dashboard (/)
   ↓ Click "Teachers" in sidebar
   
2. Teachers (/teachers)
   ↓ View all faculty members
   ↓ See statistics for each:
     - Number of courses teaching
     - Total students
     - Textbooks used
   ↓ Review course assignments
   ↓ See which textbooks each teacher uses
   
✅ Done: Complete overview of faculty workload
```

### Workflow 7: Monitor Department Statistics

```
1. Dashboard (/)
   ↓ View top statistics:
     - Total Courses (with trend)
     - Active Teachers
     - Library Books (with trend)
     - Total Students (with trend)
   ↓ Scroll to course table
   ↓ Review all courses with:
     - Course codes
     - Teachers assigned
     - Student counts
     - Current semester
   
✅ Done: Complete department overview
```

## Navigation Pattern

### Sidebar (Always Visible)
```
┌─────────────────┐
│   Syllagen      │ ← Logo
│ Department Head │ ← Role
├─────────────────┤
│ 📊 Dashboard    │ ← Always accessible
│ 📚 Library      │ ← Always accessible
│ 🎓 Courses      │ ← Always accessible
│ 👥 Teachers     │ ← Always accessible
├─────────────────┤
│ [👤] John Smith │ ← User profile
└─────────────────┘
```

### Breadcrumb Pattern
Every detail page has a "← Back to [Parent]" link at the top:
- Book Detail → Back to Library
- Book Recommendations → Back to Library
- Syllabus Generation → Back to Book
- New Course → Back to Courses
- New Syllabus → Back to Course Creation
- Automatic Creation → Back to Courses

## Page Hierarchy

```
Dashboard (/)
│
├── Library (/library)
│   ├── Book Recommendations (/library/recommendations)
│   └── Book Detail (/library/book/:id)
│       └── Syllabus Generation (/library/book/:id/generate-syllabus)
│
├── Courses (/courses)
│   ├── New Course (/courses/new)
│   │   └── New Syllabus (/courses/new-syllabus)
│   └── Automatic Course Creation (/courses/automatic)
│
└── Teachers (/teachers)
```

## Key Interactions

### Click Actions
- **Book Card** → Navigate to Book Detail
- **Course Code/Name** → (Would show course detail in full app)
- **Teacher Avatar** → (Would show teacher detail in full app)
- **"Purchase" Button** → (Would open purchase workflow)
- **"Generate" Button** → Shows loading, then success
- **Form Submit** → Shows alert with confirmation

### Hover Effects
- **Cards** → Shadow enhancement
- **Buttons** → Darker gradient
- **Book Covers** → Slight zoom
- **Table Rows** → Background highlight

### Loading States
- **AI Analysis** → Spinning icon + "Analyzing..."
- **PDF Upload** → Spinning icon + "Processing PDF..."
- **Syllabus Generation** → Spinning icon + "Generating..."

### Success States
- **Syllabus Generated** → Green box with checkmark
- **Form Submitted** → Alert message
- **Book Selected** → Blue highlight with checkmark

## Common UI Elements

### Buttons
- **Primary** (Blue): Main actions (Create, Submit, etc.)
- **Special** (Purple): AI-powered features
- **Secondary** (Gray): Cancel, Back
- **Success** (Green): Completed actions

### Status Indicators
- **Semester Tags**: Blue pill badges
- **Ranking Badges**: Yellow with hash symbol
- **Success Marks**: Green checkmarks
- **Match Numbers**: Purple pills

### Data Display
- **Statistics**: Large numbers with icons and trends
- **Tables**: Striped with hover effects
- **Cards**: White with shadows
- **Grids**: Responsive 2-3 columns

## Pro Tips

1. **Exploring Books**: Start with Library → Click any book → See university usage
2. **Quick Course Setup**: Use Automatic Creation for fastest workflow
3. **Comprehensive Setup**: Use New Course for full control
4. **Finding Gaps**: Check Book Recommendations to see what's missing
5. **Workload Balance**: Review Teachers page for distribution
6. **Trends**: Dashboard shows semester-over-semester changes

---

## Start Exploring!

Begin at the **Dashboard** to get an overview, then explore each section:
1. Check out the **Library** and click on a book
2. View **Book Recommendations** for AI suggestions
3. Try the **Automatic Course Creation** feature
4. Review the **Teachers** page for faculty overview

Every feature is fully functional (with mock data) and demonstrates the complete user experience!

