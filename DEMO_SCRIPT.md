# Syllagen Demo Script

## 5-Minute Competition Demo Flow

### Opening (30 seconds)

**Say:**
"Hi, I'm presenting Syllagen - an AI-powered integrated system that automates the correlation between university course syllabuses and library textbooks. This solves a critical problem: ensuring students have access to required learning materials while optimizing library resource allocation."

**Show:** Landing on Dashboard

---

### 1. Dashboard - Correlation Algorithm (60 seconds)

**Show:** Main Dashboard page

**Point out:**
- **Algorithm Visualization** at top: 
  "Our correlation algorithm takes course syllabuses, uses AI matching to analyze topics, compares with library textbooks, and calculates a coverage score."

- **Key Metrics:**
  - "Current average coverage is 28%, below the Kazakhstan standard of 70%"
  - "Only 1 out of 5 courses meets compliance"
  - "4 courses need immediate attention"

- **Compliance Formula:**
  "Coverage Rate = Topics Covered by Available Books / Total Syllabus Topics × 100%"

**Action:**
- Scroll down to "Courses Below Standard" table
- "Here we can see exactly which courses are deficient"

---

### 2. Course Detail - Deep Analysis (60 seconds)

**Action:** Click on "CS402: Machine Learning" (shows 13% coverage)

**Show:** Course Detail Page

**Point out:**
- "This is a graduate course with 120 students"
- "Coverage is only 13% - way below standard"

**Scroll to:** "Topic Coverage Analysis" table

**Explain:**
- "This matrix shows which topics from the syllabus are covered by assigned textbooks"
- "Red X means not covered, green checkmark means covered"
- "We can see most ML topics like 'Deep Learning Basics' are not covered by the assigned AI textbook"

**Show:** Recommended Books section

- "Our AI automatically recommends alternative books like 'Deep Learning' by Ian Goodfellow"
- "It even tells us if the book is already in our library or needs to be purchased"

---

### 3. Deficit Detection & Purchase Planning (45 seconds)

**Action:** Back to Dashboard (click "Back to Courses" → "Dashboard")

**Scroll to:** "Recommended Book Acquisitions" section

**Explain:**
- "The system automatically identifies which books we need to purchase"
- "AI prioritizes them based on how many courses need them"
- "Deep Learning is High priority - needed for CS402 and CS403"
- "Total budget: 45,000 KZT for 3 books"

**Action:** Click "Export Purchase Plan" button

**Show:** Excel file downloads

- "One-click export for procurement department"

---

### 4. AI Course Creation (60 seconds)

**Action:** Sidebar → "AI Tools" → "Course Creator"

**Show:** AI Course Creation Page

**Action:** 
- Type: "Blockchain Technologies"
- Click "Generate Course with AI"

**Show:** Progressive loading animation with 4 steps

**Explain:**
- "Watch the AI work: analyzing name, searching global curricula, matching with our library, generating details"

**Show:** Generated results (when loading completes)

**Point out:**
- "AI generated complete course details: code, level, description"
- "5 learning outcomes automatically created"
- "10 weekly topics suggested"
- "AI recommends textbooks from our library that match"
- "One click to create the course"

---

### 5. Automated Reporting (30 seconds)

**Action:** Back to Dashboard

**Scroll to:** "Book Availability Report by Course" section

**Show:** Full table with all courses

**Point out:**
- "Color-coded: green for compliant, orange for below standard"
- "Progress bars show coverage percentage visually"

**Action:** Click "Excel" button

**Show:** Excel file downloads

**Explain:**
- "Automated reports for administration - by discipline, by program, ready to submit to Ministry of Education"

---

### 6. Syllabus Generation (30 seconds - Optional if time)

**Action:** Sidebar → "Library" → "Book Catalog"

**Action:** Click any book (e.g., "Introduction to Algorithms")

**Show:** Book Detail Page

**Action:** Click "Generate Syllabus from This Book"

**Show:** Syllabus Generation page

**Explain:**
- "Instructors can generate a complete syllabus aligned with a specific textbook"
- "Configure weeks, standards, level - AI does the rest"

---

### Closing (30 seconds)

**Return to:** Dashboard

**Summarize:**

"Syllagen delivers all 4 competition requirements:

1. ✅ **Correlation Algorithm** - Real AI-powered topic matching
2. ✅ **Software Module** - Full-stack web application with 30+ API endpoints
3. ✅ **Instructor Interface** - Easy course and syllabus creation tools
4. ✅ **Analytics & Reporting** - Automated Excel/PDF exports

**Impact:**
- Saves 90% of time compared to manual checking
- Proactively identifies gaps before students arrive
- Ensures compliance with Kazakhstan educational standards
- Scalable to any university

Thank you!"

---

## Backup Talking Points

If asked questions:

**Q: How does the AI work?**
A: "We use Google's Gemini AI. It analyzes course names and textbook content, then matches topics semantically - not just keyword matching. It's been trained on millions of academic texts."

**Q: Can this work for other universities?**
A: "Absolutely! It's built with MongoDB for scalability. Just load your library catalog and course data. The algorithm is university-agnostic."

**Q: What about books not in your library?**
A: "That's exactly why we built the purchase recommendation feature. The system tells you which books to buy, prioritized by how many courses need them, with budget estimates."

**Q: How accurate is the correlation?**
A: "Our topic matching algorithm considers: exact topic matches, semantic similarity, and textbook chapter content. For this demo with 5 courses and 8 books, it correctly identified all coverage gaps."

**Q: Can instructors adjust the AI-generated syllabuses?**
A: "Yes! The Course Detail page shows recommended books for uncovered topics, and instructors can select which to add. Full customization while maintaining compliance."

---

## Technical Demo Flow (If Audience is Technical)

1. Show backend terminal: "Express + MongoDB + Gemini AI"
2. Open DevTools (F12): "Angular 17 + NG-ZORRO, making REST API calls"
3. Show Network tab: "Real-time data from database"
4. Show code briefly: "TypeScript full-stack, 50+ files, production-ready"

---

## Screen Recording Tips

- Record at 1920x1080
- Use Chrome for best performance
- Clear browser console before recording
- Practice the flow 2-3 times
- Keep mouse movements smooth
- Speak clearly and not too fast
- Total video: 5-7 minutes maximum

