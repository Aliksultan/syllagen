export interface Book {
  id: string;
  title: string;
  author: string;
  isbn: string;
  publisher: string;
  year: number;
  copies: number;
  imageUrl: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  teacherId: string;
  syllabusId?: string;
  textbooks: string[];
  students: number;
  semester: string;
}

export interface Teacher {
  id: string;
  name: string;
  email: string;
  department: string;
  courses: string[];
  imageUrl: string;
}

export interface University {
  id: string;
  name: string;
  country: string;
  ranking: number;
}

export interface BookRecommendation {
  book: Book;
  universities: University[];
  suitableCourses: string[];
  reason: string;
}

export interface CourseUsage {
  university: University;
  courseName: string;
  courseCode: string;
}

export interface Syllabus {
  id: string;
  name: string;
  description: string;
  weeks: number;
  topics: string[];
}

