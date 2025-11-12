// Load environment variables FIRST, before any other imports
const dotenv = require('dotenv');
dotenv.config({ path: '/Users/nolanch/Desktop/syllagen/.env' });
if (!process.env.GEMINI_API_KEY) {
  dotenv.config({ path: '/Users/nolanch/Desktop/syllagen/backend/.env' });
}

// Now import everything else
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const mongoose = require('mongoose');

// Import routes
import bookRoutes from './routes/book.routes';
import courseRoutes from './routes/course.routes';
import syllabusRoutes from './routes/syllabus.routes';
import teacherRoutes from './routes/teacher.routes';
import aiRoutes from './routes/ai.routes';
import reportRoutes from './routes/report.routes';
import correlationRoutes from './routes/correlation.routes';
import universityRoutes from './routes/university.routes';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:4200',
  credentials: true
}));
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// MongoDB Connection
const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/syllagen';
    await mongoose.connect(mongoUri);
    console.log('✅ MongoDB connected successfully');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Routes
app.use('/api/books', bookRoutes);
app.use('/api/courses', courseRoutes);
app.use('/api/syllabuses', syllabusRoutes);
app.use('/api/teachers', teacherRoutes);
app.use('/api/universities', universityRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/reports', reportRoutes);
app.use('/api/correlation', correlationRoutes);

// Health check
app.get('/api/health', (req: any, res: any) => {
  res.json({
    status: 'OK',
    message: 'Syllagen API is running',
    timestamp: new Date().toISOString(),
    database: mongoose.connection.readyState === 1 ? 'Connected' : 'Disconnected'
  });
});

// Error handling middleware
app.use((err: any, req: any, res: any, next: any) => {
  console.error('Error:', err);
  res.status(err.status || 500).json({
    error: {
      message: err.message || 'Internal Server Error',
      status: err.status || 500
    }
  });
});

// 404 handler
app.use((req: any, res: any) => {
  res.status(404).json({
    error: {
      message: 'Route not found',
      status: 404
    }
  });
});

// Start server
const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
    console.log(`📊 API endpoints: http://localhost:${PORT}/api`);
    console.log(`🏥 Health check: http://localhost:${PORT}/api/health`);
  });
};

startServer();

export default app;

