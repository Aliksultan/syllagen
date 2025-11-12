# Syllagen MVP - University Library & Syllabus Management System

**AI-Powered Book-Syllabus Correlation for Universities**

Syllagen is an integrated system that automates the correlation between course syllabuses and library textbooks, ensuring compliance with Kazakhstan educational standards (≥70% topic coverage).

## 🎯 Competition Solution

This system addresses the competition requirements for **"Integrated System for Syllabus-Library Correlation and Book Provision Optimization"**:

### ✅ Core Results Delivered

1. **Correlation Algorithm** - Automated topic matching between syllabuses and library catalog
2. **Software Module** - Full-stack web application with AI integration
3. **Instructor Interface** - Tools for syllabus creation with library-aware book selection
4. **Analytics & Reporting** - Automated Excel/PDF reports by discipline and program

### 💡 Key Effects

- **Risk Reduction**: Prevents mismatch between course requirements and available resources
- **Time Savings**: Automated analysis eliminates manual checking
- **Deficit Detection**: Proactive identification of missing textbooks with purchase planning
- **Universal Tool**: Adaptable to any university's library system
- **Research Contribution**: Advances digitalization in education and library management

## 🏗️ Architecture

### Backend (Node.js + Express + MongoDB)
- RESTful API with full CRUD operations
- Gemini AI integration for intelligent recommendations
- Real correlation algorithm for topic-book matching
- Excel and PDF export capabilities
- MongoDB for scalable data storage

### Frontend (Angular + NG-ZORRO)
- Modern UI with Ant Design components
- Competition-focused Dashboard with algorithm visualization
- Real-time API integration
- Export functionality for reports
- Responsive design

## 📁 Project Structure

```
syllagen/
├── backend/                 # Express API server
│   ├── src/
│   │   ├── models/         # MongoDB schemas
│   │   ├── controllers/    # Request handlers
│   │   ├── routes/         # API endpoints
│   │   ├── services/       # Business logic
│   │   │   ├── gemini.service.ts      # AI features
│   │   │   ├── correlation.service.ts # Book-syllabus matching
│   │   │   └── export.service.ts      # Reports generation
│   │   ├── server.ts       # Main server
│   │   └── seed.ts         # Database seeder
│   └── README.md
│
├── frontend/               # Angular application
│   ├── src/
│   │   ├── app/
│   │   │   ├── pages/      # Dashboard, Library, Courses, Teachers
│   │   │   └── services/   # API integration
│   │   └── environments/   # Config (API URL)
│   └── README.md
│
└── README.md (this file)
```

## 🚀 Quick Start

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- Gemini API key (https://makersuite.google.com/app/apikey)

### 1. Backend Setup

```bash
cd backend
npm install

# Configure environment
cp .env.example .env
# Edit .env with your MongoDB URI and Gemini API key

# Seed database with sample data
npm run seed

# Start server
npm run dev
```

Backend runs on `http://localhost:3000`

### 2. Frontend Setup

```bash
cd frontend
npm install

# Start development server
npm start
```

Frontend runs on `http://localhost:4200`

### 3. Access the Application

Open your browser to `http://localhost:4200`

- View the Dashboard for correlation analysis
- Browse Library catalog
- Manage Courses and Teachers
- Export reports (Excel/PDF)

## 📊 Key Features

### 1. Correlation Dashboard
- **Algorithm Visualization**: Shows Syllabuses → AI Matching → Textbooks → Coverage Score
- **Compliance Metrics**: Tracks ≥70% standard for all courses
- **Deficit Detection**: Lists courses below standard with detailed analysis
- **Automated Reports**: Export by discipline, program, budget, and timeline

### 2. AI-Powered Features
- **Course Creation**: Enter course name, AI suggests textbooks and syllabus
- **Syllabus Generation**: Upload book, system creates aligned syllabus
- **Topic Correlation**: AI analyzes coverage between syllabus and books
- **Book Recommendations**: Suggests acquisitions for uncovered topics

### 3. Library Management
- Track book availability (physical/online)
- Search and filter capabilities
- Link to university online library
- Topic-based organization

### 4. Course Management
- Textbook assignment tracking
- Coverage analysis per course
- Syllabus correlation reports
- Student enrollment data

## 🔌 API Endpoints

### Books
- `GET /api/books` - Get all books
- `POST /api/books` - Add new book
- `GET /api/books/:id` - Get book details

### Courses
- `GET /api/courses` - Get all courses (populated)
- `POST /api/courses` - Create course
- `GET /api/courses/:id` - Get course with textbooks

### Correlation
- `GET /api/correlation/availability` - Book availability analysis
- `GET /api/correlation/course/:id` - Detailed course correlation
- `GET /api/correlation/missing-books` - Identify gaps

### AI Features
- `POST /api/ai/create-course` - AI course generation
- `POST /api/ai/generate-syllabus` - Syllabus from book
- `POST /api/ai/correlate` - Topic analysis
- `POST /api/ai/recommend-books` - Smart recommendations

### Reports
- `GET /api/reports/dashboard` - Dashboard statistics
- `GET /api/reports/availability/excel` - Export Excel
- `GET /api/reports/availability/pdf` - Export PDF
- `GET /api/reports/missing-books/excel` - Purchase plan export

Full API documentation in `/backend/README.md`

## 🧪 Testing

### Backend
```bash
cd backend
npm run dev
```

Test endpoints:
- Health check: `http://localhost:3000/api/health`
- Get courses: `http://localhost:3000/api/courses`
- Dashboard stats: `http://localhost:3000/api/reports/dashboard`

### Frontend
```bash
cd frontend
npm start
```

Navigate through all pages to ensure components load correctly.

## 📦 Deployment

### Backend
1. Build: `npm run build`
2. Set production environment variables
3. Deploy to VPS/Cloud (PM2 recommended)

### Frontend
1. Build: `ng build --configuration production`
2. Deploy `dist/` folder to static hosting (Nginx, Vercel, Netlify)

### Database
- Use MongoDB Atlas for cloud hosting
- Ensure indexes are created (handled automatically by models)

## 🔧 Configuration

### Backend `.env`
```env
MONGODB_URI=mongodb+srv://...
GEMINI_API_KEY=your_key_here
PORT=3000
FRONTEND_URL=http://localhost:4200
```

### Frontend `environment.ts`
```typescript
export const environment = {
  apiUrl: 'http://localhost:3000/api'
};
```

## 🎓 For Astana IT University

This system is pre-configured with:
- Astana IT University branding
- Sample courses from CS and SE departments
- Kazakhstan-specific metrics (≥70% coverage standard)
- Local faculty data
- KZT currency for budget planning

To adapt for another university:
1. Update seed data in `backend/src/seed.ts`
2. Modify branding in `frontend/src/app/app.component.html`
3. Adjust compliance standards in correlation service if needed

## 📚 Documentation

- [Backend API Documentation](backend/README.md)
- [Frontend Guide](frontend/README.md)
- [MVP Implementation Plan](mvp-backen.plan.md)

## 🛠️ Tech Stack Summary

**Backend**:
- Node.js, Express, TypeScript
- MongoDB + Mongoose
- Gemini AI API
- ExcelJS (exports), PDFKit (reports)

**Frontend**:
- Angular 17
- NG-ZORRO (Ant Design for Angular)
- RxJS
- TypeScript

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License

## 👥 Team

Developed for Astana IT University
Competition Project 2024

## 🆘 Support

For issues or questions:
1. Check documentation in `/backend` and `/frontend`
2. Review API endpoints in README files
3. Ensure MongoDB and backend are running before starting frontend
4. Verify Gemini API key is valid

## 🎉 Success Criteria Met

✅ Correlation algorithm implemented  
✅ Full software system operational  
✅ Instructor interface available  
✅ Analytics and reporting functional  
✅ AI integration working  
✅ Export capabilities enabled  
✅ Deficit detection active  
✅ Purchase planning automated  

**Syllagen is production-ready for university deployment!**
