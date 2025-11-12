import mongoose from 'mongoose';
import University from './models/University';

const universities = [
  {
    name: 'Massachusetts Institute of Technology',
    country: 'United States',
    worldRanking: 1,
    regionalRanking: 1,
    type: 'private' as const,
    website: 'https://www.mit.edu',
    courses: [
      {
        courseId: 'MIT-6.034',
        courseCode: '6.034',
        courseName: 'Artificial Intelligence',
        syllabusUrl: 'https://ocw.mit.edu/courses/6-034-artificial-intelligence-fall-2010/',
        textbooks: ['507f1f77bcf86cd799439011'], // Will be populated with real book IDs
        lastUpdated: new Date()
      },
      {
        courseId: 'MIT-6.036',
        courseCode: '6.036',
        courseName: 'Introduction to Machine Learning',
        syllabusUrl: 'https://ocw.mit.edu/courses/6-036-introduction-to-machine-learning-fall-2020/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'Stanford University',
    country: 'United States',
    worldRanking: 2,
    regionalRanking: 2,
    type: 'private' as const,
    website: 'https://www.stanford.edu',
    courses: [
      {
        courseId: 'STAN-CS229',
        courseCode: 'CS229',
        courseName: 'Machine Learning',
        syllabusUrl: 'https://cs229.stanford.edu/',
        textbooks: [],
        lastUpdated: new Date()
      },
      {
        courseId: 'STAN-CS161',
        courseCode: 'CS161',
        courseName: 'Design and Analysis of Algorithms',
        syllabusUrl: 'https://cs161.stanford.edu/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'Harvard University',
    country: 'United States',
    worldRanking: 3,
    regionalRanking: 3,
    type: 'private' as const,
    website: 'https://www.harvard.edu',
    courses: [
      {
        courseId: 'HARV-CS50',
        courseCode: 'CS50',
        courseName: 'Introduction to Computer Science',
        syllabusUrl: 'https://cs50.harvard.edu/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'University of Oxford',
    country: 'United Kingdom',
    worldRanking: 4,
    regionalRanking: 1,
    type: 'public' as const,
    website: 'https://www.ox.ac.uk',
    courses: [
      {
        courseId: 'OX-MATH-Alg',
        courseCode: 'Mathematics',
        courseName: 'Advanced Algorithms',
        syllabusUrl: 'https://www.maths.ox.ac.uk/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'University of Cambridge',
    country: 'United Kingdom',
    worldRanking: 5,
    regionalRanking: 2,
    type: 'public' as const,
    website: 'https://www.cam.ac.uk',
    courses: [
      {
        courseId: 'CAM-CS',
        courseCode: 'Computer Science',
        courseName: 'Theoretical Computer Science',
        syllabusUrl: 'https://www.cst.cam.ac.uk/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'ETH Zurich',
    country: 'Switzerland',
    worldRanking: 6,
    regionalRanking: 1,
    type: 'public' as const,
    website: 'https://www.ethz.ch',
    courses: [
      {
        courseId: 'ETH-ALGO',
        courseCode: 'Algorithms',
        courseName: 'Advanced Algorithms',
        syllabusUrl: 'https://www.ethz.ch/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'University College London',
    country: 'United Kingdom',
    worldRanking: 7,
    regionalRanking: 3,
    type: 'public' as const,
    website: 'https://www.ucl.ac.uk',
    courses: [
      {
        courseId: 'UCL-CS',
        courseCode: 'COMP',
        courseName: 'Computer Science Fundamentals',
        syllabusUrl: 'https://www.cs.ucl.ac.uk/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'Imperial College London',
    country: 'United Kingdom',
    worldRanking: 8,
    regionalRanking: 4,
    type: 'public' as const,
    website: 'https://www.imperial.ac.uk',
    courses: [
      {
        courseId: 'IMP-CS',
        courseCode: 'Computing',
        courseName: 'Machine Learning',
        syllabusUrl: 'https://www.imperial.ac.uk/computing/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'University of Chicago',
    country: 'United States',
    worldRanking: 9,
    regionalRanking: 4,
    type: 'private' as const,
    website: 'https://www.uchicago.edu',
    courses: [
      {
        courseId: 'UCHI-CS',
        courseCode: 'CMSC',
        courseName: 'Computer Science Theory',
        syllabusUrl: 'https://cs.uchicago.edu/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'National University of Singapore',
    country: 'Singapore',
    worldRanking: 10,
    regionalRanking: 1,
    type: 'national' as const,
    website: 'https://www.nus.edu.sg',
    courses: [
      {
        courseId: 'NUS-CS',
        courseCode: 'CS',
        courseName: 'Data Structures and Algorithms',
        syllabusUrl: 'https://www.comp.nus.edu.sg/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  },
  {
    name: 'Nazarbayev University',
    country: 'Kazakhstan',
    worldRanking: 191,
    regionalRanking: 1,
    type: 'national' as const,
    website: 'https://nu.edu.kz',
    courses: [
      {
        courseId: 'NU-CS401',
        courseCode: 'CS401',
        courseName: 'Advanced Algorithms',
        syllabusUrl: 'https://nu.edu.kz/',
        textbooks: [],
        lastUpdated: new Date()
      },
      {
        courseId: 'NU-CS402',
        courseCode: 'CS402',
        courseName: 'Machine Learning',
        syllabusUrl: 'https://nu.edu.kz/',
        textbooks: [],
        lastUpdated: new Date()
      }
    ]
  }
];

async function seedUniversities() {
  try {
    console.log('🌱 Seeding universities...');

    // Clear existing data
    await University.deleteMany({});
    console.log('🗑️  Cleared existing university data');

    // Insert new data
    await University.insertMany(universities);
    console.log('✅ Successfully seeded', universities.length, 'universities');

    console.log('🎓 Universities seeded successfully!');
    console.log('Top universities:');
    universities.slice(0, 5).forEach((uni, index) => {
      console.log(`${index + 1}. ${uni.name} (${uni.country}) - Rank #${uni.worldRanking}`);
    });

  } catch (error) {
    console.error('❌ Error seeding universities:', error);
  }
}

export default seedUniversities;

// Run if called directly
if (require.main === module) {
  mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/syllagen')
    .then(() => {
      console.log('✅ Connected to MongoDB');
      return seedUniversities();
    })
    .then(() => {
      console.log('🎉 Seeding completed');
      process.exit(0);
    })
    .catch((error) => {
      console.error('❌ Seeding failed:', error);
      process.exit(1);
    });
}
