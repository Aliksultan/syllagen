# Syllagen Backend API

Backend API for Syllagen - University Library & Syllabus Management System

## Features

- **Book Management**: CRUD operations for library books
- **Course Management**: Manage courses, syllabuses, and textbooks
- **AI Integration**: Gemini-powered course creation and syllabus generation
- **Correlation Analysis**: Analyze syllabus-book topic coverage
- **Report Generation**: Export data to Excel and PDF
- **Real-time Statistics**: Dashboard metrics and compliance tracking

## Tech Stack

- **Node.js** + **Express** - REST API server
- **TypeScript** - Type safety
- **MongoDB** + **Mongoose** - Database
- **Gemini AI** - AI-powered features
- **ExcelJS** - Excel export
- **PDFKit** - PDF generation

## Prerequisites

- Node.js (v18+)
- MongoDB (local or Atlas)
- Gemini API key

## Installation

```bash
cd backend
npm install
```

## Configuration

1. Copy `.env.example` to `.env`:
```bash
cp .env.example .env
```

2. Configure environment variables:
```env
MONGODB_URI=mongodb://localhost:27017/syllagen
GEMINI_API_KEY=your_gemini_api_key
PORT=3000
FRONTEND_URL=http://localhost:4200
```

Get your Gemini API key from: https://makersuite.google.com/app/apikey

## Database Setup

Seed the database with sample data:
```bash
npm run seed
```

## Running the Server

### Development mode (with hot reload):
```bash
npm run dev
```

### Production mode:
```bash
npm run build
npm start
```

Server will run on `http://localhost:3000`

## API Endpoints

### Books
- `GET /api/books` - Get all books
- `GET /api/books/:id` - Get book by ID
- `POST /api/books` - Create book
- `PUT /api/books/:id` - Update book
- `DELETE /api/books/:id` - Delete book
- `GET /api/books/search?query=...` - Search books

### Courses
- `GET /api/courses` - Get all courses (with populated data)
- `GET /api/courses/:id` - Get course by ID
- `POST /api/courses` - Create course
- `PUT /api/courses/:id` - Update course
- `DELETE /api/courses/:id` - Delete course

### Syllabuses
- `GET /api/syllabuses` - Get all syllabuses
- `GET /api/syllabuses/:id` - Get syllabus by ID
- `POST /api/syllabuses` - Create syllabus
- `PUT /api/syllabuses/:id` - Update syllabus
- `DELETE /api/syllabuses/:id` - Delete syllabus

### Teachers
- `GET /api/teachers` - Get all teachers
- `GET /api/teachers/:id` - Get teacher by ID
- `POST /api/teachers` - Create teacher
- `PUT /api/teachers/:id` - Update teacher
- `DELETE /api/teachers/:id` - Delete teacher

### AI Features
- `POST /api/ai/create-course` - AI course creation
  ```json
  { "courseName": "Blockchain Technologies" }
  ```
- `POST /api/ai/generate-syllabus` - Generate syllabus from book
  ```json
  { "bookId": "...", "config": { "weeks": 14, "level": "undergraduate" } }
  ```
- `POST /api/ai/correlate` - Analyze syllabus-book correlation
  ```json
  { "syllabusId": "...", "bookId": "..." }
  ```
- `POST /api/ai/recommend-books` - Get book recommendations
  ```json
  { "uncoveredTopics": ["Deep Learning", "NLP"] }
  ```

### Correlation & Analysis
- `GET /api/correlation/availability` - Get book availability for all courses
- `GET /api/correlation/course/:courseId` - Get detailed correlation for a course
- `GET /api/correlation/missing-books` - Identify missing books

### ReportsPage
- `GET /api/reports/dashboard` - Dashboard statistics
- `GET /api/reports/availability/excel` - Export availability report (Excel)
- `GET /api/reports/availability/pdf` - Export availability report (PDF)
- `GET /api/reports/missing-books/excel` - Export missing books (Excel)

### Health Check
- `GET /api/health` - Server and database status

## Project Structure

```
backend/
├── src/
│   ├── controllers/       # Request handlers
│   ├── models/            # Mongoose schemas
│   ├── routes/            # API routes
│   ├── services/          # Business logic
│   │   ├── gemini.service.ts      # AI integration
│   │   ├── correlation.service.ts # Correlation logic
│   │   └── export.service.ts      # Excel/PDF export
│   ├── server.ts          # Main server file
│   └── seed.ts            # Database seeder
├── package.json
├── tsconfig.json
└── README.md
```

## Development

The server uses nodemon for hot reloading in development mode. Any changes to `.ts` files will automatically restart the server.

## Error Handling

All endpoints return JSON error responses:
```json
{
  "error": {
    "message": "Error description",
    "status": 400
  }
}
```

## CORS

CORS is configured to accept requests from the Angular frontend (default: `http://localhost:4200`). Update `FRONTEND_URL` in `.env` to change this.

## License

MIT

