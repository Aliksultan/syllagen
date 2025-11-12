import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Book from './models/Book';
import Teacher from './models/Teacher';
import Syllabus from './models/Syllabus';
import Course from './models/Course';

dotenv.config();

const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/syllagen';
    await mongoose.connect(mongoUri);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Promise.all([
      Book.deleteMany({}),
      Teacher.deleteMany({}),
      Syllabus.deleteMany({}),
      Course.deleteMany({})
    ]);
    console.log('🗑️  Cleared existing data');

    // Seed Teachers
    const teachers = await Teacher.insertMany([
      {
        name: 'Dr. Kuanysh Abeshev',
        email: 'k.abeshev@astanait.edu.kz',
        department: 'Computer Science',
        expertise: ['Algorithms', 'Data Structures', 'Programming']
      },
      {
        name: 'Prof. Aigerim Mukanova',
        email: 'a.mukanova@astanait.edu.kz',
        department: 'Computer Science',
        expertise: ['Machine Learning', 'AI', 'Deep Learning']
      },
      {
        name: 'Dr. Yerlan Ospanov',
        email: 'y.ospanov@astanait.edu.kz',
        department: 'Software Engineering',
        expertise: ['Software Architecture', 'Cloud Computing', 'DevOps']
      },
      {
        name: 'Asst. Prof. Dinara Serikova',
        email: 'd.serikova@astanait.edu.kz',
        department: 'Computer Science',
        expertise: ['Computer Networks', 'Security', 'Distributed Systems']
      }
    ]);
    console.log(`✅ Seeded ${teachers.length} teachers`);

    // Seed Books
    const books = await Book.insertMany([
      {
        title: 'Introduction to Algorithms',
        author: 'Thomas H. Cormen',
        isbn: '978-0262033848',
        publisher: 'MIT Press',
        year: 2009,
        isAvailable: true,
        isPhysical: true,
        isOnline: true,
        onlineUrl: 'https://library.astanait.edu.kz/algorithms',
        physicalCopies: 15,
        topics: ['Algorithms', 'Data Structures', 'Sorting', 'Graph Theory', 'Dynamic Programming']
      },
      {
        title: 'Artificial Intelligence: A Modern Approach',
        author: 'Stuart Russell',
        isbn: '978-0136042594',
        publisher: 'Pearson',
        year: 2020,
        isAvailable: true,
        isPhysical: true,
        isOnline: false,
        physicalCopies: 10,
        topics: ['Artificial Intelligence', 'Machine Learning', 'Neural Networks', 'Search Algorithms']
      },
      {
        title: 'Computer Networks',
        author: 'Andrew S. Tanenbaum',
        isbn: '978-0132126953',
        publisher: 'Pearson',
        year: 2011,
        isAvailable: true,
        isPhysical: true,
        isOnline: true,
        onlineUrl: 'https://library.astanait.edu.kz/networks',
        physicalCopies: 12,
        topics: ['Networks', 'TCP/IP', 'OSI Model', 'Network Security', 'Protocols']
      },
      {
        title: 'Database System Concepts',
        author: 'Abraham Silberschatz',
        isbn: '978-0073523323',
        publisher: 'McGraw-Hill',
        year: 2019,
        isAvailable: true,
        isPhysical: true,
        isOnline: true,
        onlineUrl: 'https://library.astanait.edu.kz/databases',
        physicalCopies: 14,
        topics: ['Databases', 'SQL', 'NoSQL', 'Data Modeling', 'Transactions']
      },
      {
        title: 'Operating System Concepts',
        author: 'Abraham Silberschatz',
        isbn: '978-1118063330',
        publisher: 'Wiley',
        year: 2018,
        isAvailable: true,
        isPhysical: true,
        isOnline: false,
        physicalCopies: 11,
        topics: ['Operating Systems', 'Process Management', 'Memory Management', 'File Systems']
      },
      {
        title: 'Software Engineering',
        author: 'Ian Sommerville',
        isbn: '978-0133943030',
        publisher: 'Pearson',
        year: 2015,
        isAvailable: true,
        isPhysical: true,
        isOnline: true,
        onlineUrl: 'https://library.astanait.edu.kz/se',
        physicalCopies: 13,
        topics: ['Software Engineering', 'Agile', 'Testing', 'Requirements', 'Design Patterns']
      },
      {
        title: 'Deep Learning',
        author: 'Ian Goodfellow',
        isbn: '978-0262035613',
        publisher: 'MIT Press',
        year: 2016,
        isAvailable: false,
        isPhysical: false,
        isOnline: false,
        physicalCopies: 0,
        topics: ['Deep Learning', 'Neural Networks', 'CNN', 'RNN', 'Transformers']
      },
      {
        title: 'Clean Code',
        author: 'Robert C. Martin',
        isbn: '978-0132350884',
        publisher: 'Prentice Hall',
        year: 2008,
        isAvailable: true,
        isPhysical: true,
        isOnline: false,
        physicalCopies: 8,
        topics: ['Programming', 'Code Quality', 'Refactoring', 'Best Practices']
      }
    ]);
    console.log(`✅ Seeded ${books.length} books`);

    // Seed Syllabuses
    const syllabuses = await Syllabus.insertMany([
      {
        name: 'Advanced Algorithms',
        description: 'In-depth study of algorithm design and analysis techniques',
        weeks: 14,
        topics: [
          'Graph Algorithms',
          'Dynamic Programming',
          'Greedy Algorithms',
          'Divide and Conquer',
          'NP-Completeness',
          'Approximation Algorithms',
          'Randomized Algorithms',
          'Advanced Data Structures'
        ],
        learningOutcomes: [
          'Design efficient algorithms for complex problems',
          'Analyze algorithm complexity',
          'Apply dynamic programming techniques'
        ],
        level: 'graduate',
        credits: 3,
        createdBy: teachers[0]._id
      },
      {
        name: 'Machine Learning Fundamentals',
        description: 'Introduction to machine learning concepts and applications',
        weeks: 15,
        topics: [
          'Introduction to ML',
          'Supervised Learning',
          'Unsupervised Learning',
          'Neural Networks',
          'Deep Learning Basics',
          'Model Evaluation',
          'Feature Engineering',
          'ML Pipeline'
        ],
        learningOutcomes: [
          'Understand core ML concepts',
          'Implement ML algorithms',
          'Evaluate model performance'
        ],
        level: 'undergraduate',
        credits: 3,
        createdBy: teachers[1]._id
      },
      {
        name: 'Computer Networks',
        description: 'Study of computer network architectures and protocols',
        weeks: 14,
        topics: [
          'Network Fundamentals',
          'OSI Model',
          'TCP/IP Protocol Suite',
          'Network Layer',
          'Transport Layer',
          'Application Layer',
          'Network Security',
          'Wireless Networks'
        ],
        learningOutcomes: [
          'Understand network protocols',
          'Configure network devices',
          'Analyze network traffic'
        ],
        level: 'undergraduate',
        credits: 3,
        createdBy: teachers[3]._id
      }
    ]);
    console.log(`✅ Seeded ${syllabuses.length} syllabuses`);

    // Seed Courses
    const courses = await Course.insertMany([
      {
        code: 'CS401',
        name: 'Advanced Algorithms',
        description: 'Graduate-level algorithms course-list',
        teacherId: teachers[0]._id,
        syllabusId: syllabuses[0]._id,
        textbookIds: [books[0]._id],
        students: 85,
        semester: 'Fall 2024',
        level: 'graduate',
        department: 'Computer Science'
      },
      {
        code: 'CS402',
        name: 'Machine Learning',
        description: 'Introduction to machine learning',
        teacherId: teachers[1]._id,
        syllabusId: syllabuses[1]._id,
        textbookIds: [books[1]._id],
        students: 120,
        semester: 'Fall 2024',
        level: 'undergraduate',
        department: 'Computer Science'
      },
      {
        code: 'CS301',
        name: 'Computer Networks',
        description: 'Networking fundamentals',
        teacherId: teachers[3]._id,
        syllabusId: syllabuses[2]._id,
        textbookIds: [books[2]._id],
        students: 95,
        semester: 'Fall 2024',
        level: 'undergraduate',
        department: 'Computer Science'
      },
      {
        code: 'CS302',
        name: 'Database Systems',
        description: 'Database design and implementation',
        teacherId: teachers[0]._id,
        textbookIds: [books[3]._id],
        students: 110,
        semester: 'Fall 2024',
        level: 'undergraduate',
        department: 'Computer Science'
      },
      {
        code: 'SE301',
        name: 'Software Engineering',
        description: 'Software development methodologies',
        teacherId: teachers[2]._id,
        textbookIds: [books[5]._id, books[7]._id],
        students: 90,
        semester: 'Fall 2024',
        level: 'undergraduate',
        department: 'Software Engineering'
      }
    ]);
    console.log(`✅ Seeded ${courses.length} courses`);

    console.log('\n🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();

