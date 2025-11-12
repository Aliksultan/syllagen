import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, GraduationCap, Award, Sparkles } from 'lucide-react';
import { books, courses, bookCourseUsages, teachers } from '../mockData';

const BookDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const book = books.find(b => b.id === id);
  const usedInCourses = courses.filter(c => c.textbooks.includes(id || ''));
  const topUniversities = bookCourseUsages[id || ''] || [];

  if (!book) {
    return (
      <div className="p-8">
        <p>Book not found</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/library')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Library
      </button>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-6">
        <div className="flex gap-8">
          <div className="w-64 h-80 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 shadow-xl">
            <img
              src={book.imageUrl}
              alt={book.title}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-800 mb-3">{book.title}</h1>
            <p className="text-xl text-gray-600 mb-2">by {book.author}</p>
            <p className="text-gray-500 mb-4">
              {book.publisher}, {book.year}
            </p>
            <p className="text-gray-500 mb-6">
              ISBN: {book.isbn}
            </p>

            <div className="flex items-center gap-2 mb-6">
              <BookOpen className="text-blue-500" size={24} />
              <span className="text-2xl font-bold text-gray-800">{book.copies}</span>
              <span className="text-gray-600">copies available</span>
            </div>

            <button
              onClick={() => navigate(`/library/book/${id}/generate-syllabus`)}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
            >
              <Sparkles size={20} />
              Generate Syllabus from Book
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <GraduationCap className="text-blue-500" size={24} />
            Used in Your Courses
          </h2>
          
          {usedInCourses.length > 0 ? (
            <div className="space-y-3">
              {usedInCourses.map((course) => {
                const teacher = teachers.find(t => t.id === course.teacherId);
                return (
                  <div
                    key={course.id}
                    className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-semibold text-blue-600">{course.code}</span>
                      <span className="text-sm text-gray-500">{course.students} students</span>
                    </div>
                    <h3 className="font-semibold text-gray-800 mb-1">{course.name}</h3>
                    <p className="text-sm text-gray-600">Taught by {teacher?.name}</p>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-gray-500">Not currently used in any courses</p>
          )}
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Award className="text-yellow-500" size={24} />
            Used by Top Universities
          </h2>
          
          {topUniversities.length > 0 ? (
            <div className="space-y-3">
              {topUniversities.map((usage, index) => (
                <div
                  key={index}
                  className="p-4 bg-gray-50 rounded-lg border border-gray-200"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span className="px-2 py-1 bg-yellow-100 text-yellow-800 text-xs font-bold rounded">
                      #{usage.university.ranking}
                    </span>
                    <span className="font-semibold text-gray-800">{usage.university.name}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-1">{usage.courseName}</p>
                  <p className="text-xs text-gray-500">Course Code: {usage.courseCode}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-gray-500">No data available</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetail;

