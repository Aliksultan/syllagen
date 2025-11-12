import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Award, BookOpen } from 'lucide-react';
import { bookRecommendations } from '../mockData';

const BookRecommendations = () => {
  const navigate = useNavigate();

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/library')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Library
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">AI-Powered Book Recommendations</h1>
        <p className="text-gray-600 mt-2">
          Smart textbook suggestions based on global top university curricula and Kazakhstan IT industry needs
        </p>
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Analysis Sources:</strong> MIT, Stanford, Harvard, Nazarbayev University, Al-Farabi KazNU, and {bookRecommendations.length} other leading institutions
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {bookRecommendations.map((recommendation) => (
          <div
            key={recommendation.book.id}
            className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 hover:shadow-xl transition-shadow"
          >
            <div className="flex gap-6">
              <div className="w-32 h-44 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
                <img
                  src={recommendation.book.imageUrl}
                  alt={recommendation.book.title}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 mb-1">
                      {recommendation.book.title}
                    </h3>
                    <p className="text-gray-600 mb-2">by {recommendation.book.author}</p>
                    <p className="text-sm text-gray-500">
                      {recommendation.book.publisher}, {recommendation.book.year} • ISBN: {recommendation.book.isbn}
                    </p>
                  </div>
                  <button className="px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                    Purchase
                  </button>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-4">
                  <p className="text-sm text-blue-900">
                    <strong>Why we recommend this:</strong> {recommendation.reason}
                  </p>
                </div>

                {/* Enhanced Visual Sections */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                  {/* Used by Top Universities - Enhanced */}
                  <div className="bg-gradient-to-br from-yellow-50 to-amber-50 border-2 border-yellow-300 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-xl flex items-center justify-center shadow-lg">
                        <Award size={28} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">Used by Top Universities</h4>
                        <p className="text-sm text-gray-600">Trusted by world leaders</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {recommendation.universities.map((uni) => (
                        <div 
                          key={uni.id} 
                          className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow border border-yellow-200"
                        >
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex items-center gap-2">
                              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">
                                  #{uni.ranking}
                                </span>
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 text-base leading-tight">
                                  {uni.name}
                                </p>
                                <p className="text-xs text-gray-500 mt-0.5">
                                  🌍 {uni.country}
                                </p>
                              </div>
                            </div>
                            <div className="flex items-center gap-1">
                              <span className="text-yellow-500">⭐</span>
                              <span className="text-xs font-semibold text-yellow-700">Top {uni.ranking}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-yellow-100 rounded-lg border border-yellow-300">
                      <p className="text-xs font-semibold text-yellow-900 text-center">
                        🏆 {recommendation.universities.length} top-ranked institutions use this textbook
                      </p>
                    </div>
                  </div>

                  {/* Suitable for Your Courses - Enhanced */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-300 rounded-2xl p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="w-14 h-14 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center shadow-lg">
                        <BookOpen size={28} className="text-white" />
                      </div>
                      <div>
                        <h4 className="text-xl font-bold text-gray-900">Suitable for Your Courses</h4>
                        <p className="text-sm text-gray-600">Perfect match for curriculum</p>
                      </div>
                    </div>
                    <div className="space-y-3">
                      {recommendation.suitableCourses.map((courseId) => (
                        <div 
                          key={courseId} 
                          className="bg-white rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow border border-green-200"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                              <span className="text-white font-bold text-sm">
                                {courseId}
                              </span>
                            </div>
                            <div className="flex-1">
                              <p className="font-bold text-gray-900 text-base">
                                {courseId === 'CS401' ? 'Artificial Intelligence' :
                                 courseId === 'CS402' ? 'Machine Learning' :
                                 courseId === 'CS403' ? 'Deep Learning' :
                                 courseId === 'CS301' ? 'Software Engineering' :
                                 courseId === 'CS305' ? 'Software Engineering' :
                                 courseId === 'CS202' ? 'Computer Networks' :
                                 courseId === 'CYB301' ? 'Cybersecurity Fundamentals' :
                                 'Computer Science Course'}
                              </p>
                              <p className="text-xs text-gray-500 mt-0.5">
                                Astana IT University
                              </p>
                            </div>
                            <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded-lg">
                              <span className="text-green-600">✓</span>
                              <span className="text-xs font-semibold text-green-700">Match</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="mt-4 p-3 bg-green-100 rounded-lg border border-green-300">
                      <p className="text-xs font-semibold text-green-900 text-center">
                        ✓ Aligns with {recommendation.suitableCourses.length} course{recommendation.suitableCourses.length !== 1 ? 's' : ''} in your curriculum
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookRecommendations;

