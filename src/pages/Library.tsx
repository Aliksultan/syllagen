import { useNavigate } from 'react-router-dom';
import { BookOpen, Sparkles } from 'lucide-react';
import { books, courses } from '../mockData';

const Library = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Astana IT University Library</h1>
          <p className="text-gray-600 mt-2">Department of Computer Science - Textbook Collection Management</p>
          <p className="text-sm text-gray-500 mt-1">Total: {books.reduce((sum, book) => sum + book.copies, 0)} books across {books.length} titles</p>
        </div>
        <button
          onClick={() => navigate('/library/recommendations')}
          className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl"
        >
          <Sparkles size={20} />
          Book Recommendations
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => {
          const usedInCourses = courses.filter(c => c.textbooks.includes(book.id));
          
          return (
            <div
              key={book.id}
              onClick={() => navigate(`/library/book/${book.id}`)}
              className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-2xl transition-all cursor-pointer group"
            >
              <div className="h-64 overflow-hidden bg-gray-100">
                <img
                  src={book.imageUrl}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-5">
                <h3 className="font-bold text-lg text-gray-800 mb-2 group-hover:text-blue-600 transition-colors">
                  {book.title}
                </h3>
                <p className="text-gray-600 text-sm mb-1">by {book.author}</p>
                <p className="text-gray-500 text-xs mb-3">{book.publisher}, {book.year}</p>
                
                <div className="flex items-center justify-between pt-3 border-t border-gray-100">
                  <div className="flex items-center gap-2">
                    <BookOpen size={16} className="text-blue-500" />
                    <span className="text-sm font-semibold text-gray-700">
                      {book.copies} copies
                    </span>
                  </div>
                  <span className="text-xs text-gray-500">
                    {usedInCourses.length} course{usedInCourses.length !== 1 ? 's' : ''}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Library;

