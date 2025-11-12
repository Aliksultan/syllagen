import { useNavigate } from 'react-router-dom';
import { Plus, BookOpen, Users, Sparkles } from 'lucide-react';
import { courses, teachers, books } from '../mockData';

const Courses = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Course Management</h1>
          <p className="text-gray-600 mt-2">Computer Science Department - Astana IT University</p>
          <p className="text-sm text-gray-500 mt-1">{courses.length} active courses • Fall 2024 Semester • {courses.reduce((sum, c) => sum + c.students, 0)} total students</p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => navigate('/courses/automatic')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Sparkles size={20} />
            Automatic Creation
          </button>
          <button
            onClick={() => navigate('/courses/new')}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
          >
            <Plus size={20} />
            New Course
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {courses.map((course) => {
          const teacher = teachers.find(t => t.id === course.teacherId);
          const courseBooks = books.filter(b => course.textbooks.includes(b.id));

          return (
            <div
              key={course.id}
              onClick={() => navigate(`/courses/${course.id}`)}
              className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow cursor-pointer hover:border-blue-300"
            >
              <div className="flex items-start justify-between mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-lg font-bold">
                      {course.code}
                    </span>
                    <span className="text-sm text-gray-500">{course.semester}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{course.name}</h3>
                </div>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    alert('Edit functionality would be implemented here');
                  }}
                  className="text-blue-600 hover:text-blue-700 font-medium text-sm"
                >
                  Edit
                </button>
              </div>

              <div className="space-y-3 mb-4">
                <div className="flex items-center gap-3 text-gray-700">
                  <img
                    src={teacher?.imageUrl}
                    alt={teacher?.name}
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <p className="font-semibold">{teacher?.name}</p>
                    <p className="text-sm text-gray-500">{teacher?.email}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-gray-600">
                  <Users size={18} />
                  <span>{course.students} students enrolled</span>
                </div>

                {courseBooks.length > 0 && (
                  <div>
                    <div className="flex items-center gap-2 text-gray-700 mb-2">
                      <BookOpen size={18} />
                      <span className="font-semibold">Textbooks:</span>
                    </div>
                    <div className="pl-6 space-y-1">
                      {courseBooks.map((book) => (
                        <p key={book.id} className="text-sm text-gray-600">
                          • {book.title}
                        </p>
                      ))}
                    </div>
                  </div>
                )}

                {course.syllabusId && (
                  <div className="pt-3 border-t border-gray-100">
                    <span className="text-sm text-green-600 font-medium">
                      ✓ Syllabus attached
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Courses;

