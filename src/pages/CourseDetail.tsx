import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, CheckCircle, AlertCircle, Plus, User, Users, BookMarked, Lightbulb, Target, Settings, X, Check } from 'lucide-react';
import { courses, teachers, books, syllabuses } from '../mockData';

const CourseDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [topicsToRemove, setTopicsToRemove] = useState<string[]>([]);
  const [topicsToAdd, setTopicsToAdd] = useState<string[]>([]);
  
  const course = courses.find(c => c.id === id);
  const teacher = teachers.find(t => t.id === course?.teacherId);
  const syllabus = syllabuses.find(s => s.id === course?.syllabusId);
  const courseBooks = books.filter(b => course?.textbooks.includes(b.id));
  
  if (!course) {
    return (
      <div className="p-8">
        <p>Course not found</p>
      </div>
    );
  }

  // Calculate syllabus-textbook coverage
  const calculateCoverage = (book: typeof books[0]) => {
    if (!syllabus) return { percentage: 0, topics: [] };
    
    // Mock coverage analysis - in real app, this would use AI/ML
    const coverageMap: { [key: string]: string[] } = {
      '1': ['Algorithm Analysis and Complexity', 'Sorting Algorithms', 'Searching Algorithms', 'Dynamic Programming', 'Greedy Algorithms', 'Graphs and Graph Algorithms'],
      '2': ['Code Quality and Clean Code', 'Design Principles (SOLID)', 'Testing and Debugging', 'Documentation'],
      '3': ['Software Design', 'Design Patterns', 'Software Engineering'],
      '4': ['Network Fundamentals', 'OSI and TCP/IP Models', 'Physical Layer', 'Data Link Layer', 'Network Layer and Routing'],
      '5': ['Database Concepts', 'Relational Model', 'SQL Fundamentals', 'Database Design and ER Modeling', 'Normalization', 'Query Optimization'],
      '6': ['Introduction to AI', 'Intelligent Agents', 'Search Algorithms', 'Machine Learning Basics', 'Natural Language Processing'],
      '7': ['OS Overview and Architecture', 'Process Management', 'Threads and Concurrency', 'Memory Management', 'Virtual Memory', 'File Systems'],
      '8': ['Computer Architecture', 'CPU Design', 'Memory Systems'],
      '9': ['Introduction to Cybersecurity', 'Cryptography Basics', 'Network Security', 'Web Security'],
      '10': ['Web Development', 'Backend Development', 'APIs', 'Server Architecture'],
      '11': ['Algorithm Analysis and Complexity', 'Arrays and Linked Lists', 'Trees (Binary, BST, AVL, Red-Black)', 'Sorting Algorithms', 'Hashing'],
      '12': ['Introduction to ML', 'Supervised Learning', 'Neural Networks', 'Model Evaluation and Validation'],
    };
    
    const coveredTopics = coverageMap[book.id] || [];
    const totalTopics = syllabus.topics.length;
    const covered = syllabus.topics.filter(topic => 
      coveredTopics.some(ct => topic.toLowerCase().includes(ct.toLowerCase()) || ct.toLowerCase().includes(topic.toLowerCase()))
    );
    
    return {
      percentage: totalTopics > 0 ? Math.round((covered.length / totalTopics) * 100) : 0,
      topics: covered
    };
  };

  // Recommend books from library
  const recommendedBooks = books.filter(book => {
    // Exclude already assigned books
    if (course.textbooks.includes(book.id)) return false;
    
    // Mock recommendation logic - in real app, use AI/ML based on:
    // - Course code/name similarity
    // - Syllabus topic matching
    // - What other similar courses use
    const courseKeywords = course.name.toLowerCase().split(' ');
    const bookKeywords = (book.title + ' ' + book.author).toLowerCase();
    
    // Check if book keywords match course keywords
    const relevanceScore = courseKeywords.filter(keyword => 
      keyword.length > 3 && bookKeywords.includes(keyword)
    ).length;
    
    return relevanceScore > 0;
  }).slice(0, 4); // Show top 4 recommendations

  // Calculate overall coverage if syllabus exists
  const overallCoverage = syllabus && courseBooks.length > 0
    ? courseBooks.reduce((sum, book) => sum + calculateCoverage(book).percentage, 0) / courseBooks.length
    : 0;

  // Build topic-book coverage matrix for comparison table
  const buildCoverageMatrix = () => {
    if (!syllabus) return [];
    
    return syllabus.topics.map(topic => {
      const booksCovering = courseBooks.map(book => {
        const coverage = calculateCoverage(book);
        const isCovered = coverage.topics.includes(topic);
        return { book, isCovered };
      });
      
      const coverageCount = booksCovering.filter(b => b.isCovered).length;
      
      return {
        topic,
        booksCovering,
        coverageCount,
        status: coverageCount === 0 ? 'not-covered' : 
                coverageCount < courseBooks.length ? 'partially-covered' : 'fully-covered'
      };
    });
  };

  const coverageMatrix = buildCoverageMatrix();
  const uncoveredTopics = coverageMatrix.filter(row => row.status === 'not-covered');
  const partiallyCoveredTopics = coverageMatrix.filter(row => row.status === 'partially-covered');

  // Get topics from books that could be added to syllabus
  const getAvailableBookTopics = () => {
    if (!syllabus) return [];
    
    const bookTopicsMap: { [key: string]: string[] } = {
      '1': ['Algorithm Analysis and Complexity', 'Sorting Algorithms', 'Searching Algorithms', 'Dynamic Programming', 'Greedy Algorithms', 'Graphs and Graph Algorithms'],
      '2': ['Code Quality and Clean Code', 'Design Principles (SOLID)', 'Testing and Debugging', 'Documentation', 'Refactoring'],
      '3': ['Software Design', 'Design Patterns', 'Creational Patterns', 'Structural Patterns', 'Behavioral Patterns'],
      '4': ['Network Fundamentals', 'OSI and TCP/IP Models', 'Physical Layer', 'Data Link Layer', 'Network Layer and Routing', 'Transport Layer'],
      '5': ['Database Concepts', 'Relational Model', 'SQL Fundamentals', 'Database Design and ER Modeling', 'Normalization', 'Query Optimization', 'Transactions'],
      '6': ['Introduction to AI', 'Intelligent Agents', 'Search Algorithms', 'Machine Learning Basics', 'Natural Language Processing', 'Computer Vision'],
      '7': ['OS Overview and Architecture', 'Process Management', 'Threads and Concurrency', 'Memory Management', 'Virtual Memory', 'File Systems', 'I/O Systems'],
      '8': ['Computer Architecture', 'CPU Design', 'Memory Systems', 'Cache Design', 'Pipelining'],
      '9': ['Introduction to Cybersecurity', 'Cryptography Basics', 'Network Security', 'Web Security', 'Malware Analysis'],
      '10': ['Web Development', 'Backend Development', 'APIs', 'Server Architecture', 'RESTful Services'],
      '11': ['Algorithm Analysis and Complexity', 'Arrays and Linked Lists', 'Trees (Binary, BST, AVL, Red-Black)', 'Sorting Algorithms', 'Hashing', 'Graph Traversal'],
      '12': ['Introduction to ML', 'Supervised Learning', 'Neural Networks', 'Model Evaluation and Validation', 'Deep Learning Basics'],
    };
    
    const allBookTopics = courseBooks.flatMap(book => bookTopicsMap[book.id] || []);
    const syllabusTopics = syllabus.topics;
    
    // Find topics in books but not in syllabus
    return allBookTopics.filter(topic => 
      !syllabusTopics.some(st => st.toLowerCase().includes(topic.toLowerCase()) || topic.toLowerCase().includes(st.toLowerCase()))
    ).filter((topic, index, self) => self.indexOf(topic) === index); // Remove duplicates
  };

  const availableTopics = getAvailableBookTopics();

  // Get alternative book recommendations for topics being removed
  const getAlternativeBookRecommendations = (topic: string) => {
    // Find books from library (not currently assigned) that might cover this topic better
    const alternativeBooks = books.filter(book => {
      // Exclude already assigned books
      if (course?.textbooks.includes(book.id)) return false;
      
      // Simple keyword matching for demo
      const topicKeywords = topic.toLowerCase().split(' ').filter(w => w.length > 3);
      const bookText = (book.title + ' ' + book.author).toLowerCase();
      
      return topicKeywords.some(keyword => bookText.includes(keyword));
    });
    
    return alternativeBooks.slice(0, 2); // Return top 2 alternatives
  };

  // Generate improvement suggestions
  const generateImprovements = () => {
    const suggestions = [];
    
    if (uncoveredTopics.length > 0) {
      suggestions.push({
        type: 'critical',
        title: `${uncoveredTopics.length} topic(s) not covered by any textbook`,
        topics: uncoveredTopics.map(t => t.topic),
        action: 'Add textbooks or update syllabus to align with available materials'
      });
    }
    
    if (partiallyCoveredTopics.length > 0) {
      suggestions.push({
        type: 'warning',
        title: `${partiallyCoveredTopics.length} topic(s) covered by only some textbooks`,
        topics: partiallyCoveredTopics.map(t => t.topic),
        action: 'Consider adding supplementary materials or removing redundant topics'
      });
    }
    
    if (recommendedBooks.length > 0) {
      suggestions.push({
        type: 'info',
        title: `${recommendedBooks.length} recommended book(s) available in library`,
        topics: recommendedBooks.map(b => b.title),
        action: 'Review and add relevant books to improve coverage'
      });
    }
    
    if (overallCoverage >= 80) {
      suggestions.push({
        type: 'success',
        title: 'Excellent syllabus-textbook alignment',
        topics: ['All major topics well-covered'],
        action: 'Maintain current structure, minor optimization possible'
      });
    }
    
    return suggestions;
  };

  return (
    <div className="p-8">
      <button
        onClick={() => navigate('/courses')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Courses
      </button>

      {/* Course Header */}
      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl shadow-lg p-8 mb-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <span className="px-4 py-2 bg-white/20 backdrop-blur rounded-lg font-bold text-xl">
                {course.code}
              </span>
              <span className="px-3 py-1 bg-white/20 backdrop-blur rounded-lg text-sm">
                {course.semester}
              </span>
            </div>
            <h1 className="text-3xl font-bold mb-3">{course.name}</h1>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Users size={20} />
                <span className="text-lg">{course.students} students enrolled</span>
              </div>
              {syllabus && (
                <div className="flex items-center gap-2">
                  <BookMarked size={20} />
                  <span className="text-lg">{syllabus.weeks} weeks</span>
                </div>
              )}
            </div>
          </div>
          {teacher && (
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 flex items-center gap-3">
              <img
                src={teacher.imageUrl}
                alt={teacher.name}
                className="w-16 h-16 rounded-full object-cover border-4 border-white/30"
              />
              <div>
                <p className="text-sm opacity-90">Instructor</p>
                <p className="font-bold text-lg">{teacher.name}</p>
                <p className="text-sm opacity-75">{teacher.email}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Overall Coverage Summary */}
      {syllabus && courseBooks.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              <Target className="text-blue-500" size={28} />
              Syllabus-Textbook Coverage Analysis
            </h2>
            <div className="text-right">
              <p className="text-3xl font-bold text-blue-600">{Math.round(overallCoverage)}%</p>
              <p className="text-sm text-gray-600">Overall Coverage</p>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4">
            <div
              className={`h-4 rounded-full transition-all ${
                overallCoverage >= 80 ? 'bg-gradient-to-r from-green-500 to-green-600' :
                overallCoverage >= 60 ? 'bg-gradient-to-r from-yellow-500 to-yellow-600' :
                'bg-gradient-to-r from-red-500 to-red-600'
              }`}
              style={{ width: `${overallCoverage}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600 mt-2">
            {overallCoverage >= 80 ? '✓ Excellent coverage - textbooks comprehensively support the syllabus' :
             overallCoverage >= 60 ? '⚠ Good coverage - consider supplementary materials for some topics' :
             '✗ Limited coverage - additional textbooks recommended'}
          </p>
        </div>
      )}

      {/* Syllabus Information */}
      {syllabus ? (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-3 flex items-center gap-2">
            <BookMarked className="text-purple-500" size={24} />
            Course Syllabus
          </h2>
          <p className="text-gray-600 mb-4">{syllabus.description}</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
              <p className="text-sm text-gray-600">Duration</p>
              <p className="text-lg font-bold text-blue-700">{syllabus.weeks} weeks</p>
            </div>
            <div className="p-3 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-sm text-gray-600">Topics Covered</p>
              <p className="text-lg font-bold text-purple-700">{syllabus.topics.length} topics</p>
            </div>
            <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-gray-600">Textbooks Assigned</p>
              <p className="text-lg font-bold text-green-700">{courseBooks.length} book(s)</p>
            </div>
          </div>
          
          {/* Syllabus Topics */}
          <div className="mt-4">
            <h3 className="font-semibold text-gray-800 mb-3">Course Topics:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
              {syllabus.topics.map((topic, index) => (
                <div key={index} className="flex items-start gap-2 p-2 bg-gray-50 rounded">
                  <span className="text-blue-600 font-bold text-sm">{index + 1}.</span>
                  <span className="text-sm text-gray-700">{topic}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="text-amber-600" size={24} />
            <h3 className="text-lg font-bold text-amber-900">No Syllabus Assigned</h3>
          </div>
          <p className="text-amber-800 mb-3">
            This course does not have a structured syllabus yet. Creating a syllabus will enable detailed coverage analysis.
          </p>
          <button
            onClick={() => navigate('/courses/new-syllabus')}
            className="flex items-center gap-2 px-4 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 transition-colors"
          >
            <Plus size={20} />
            Create Syllabus
          </button>
        </div>
      )}

      {/* Topic-Textbook Comparison Table */}
      {syllabus && courseBooks.length > 0 && coverageMatrix.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <BookMarked className="text-indigo-500" size={24} />
              Syllabus Topics vs Textbook Coverage Comparison
            </h2>
            <p className="text-sm text-gray-600 mt-2">
              Interactive analysis showing which textbooks cover which syllabus topics
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="bg-gradient-to-r from-indigo-50 to-purple-50">
                  <th className="text-left py-3 px-4 font-semibold text-gray-800 border-b-2 border-indigo-300">
                    Syllabus Topic
                  </th>
                  {courseBooks.map((book) => (
                    <th key={book.id} className="text-center py-3 px-3 font-semibold text-gray-800 border-b-2 border-indigo-300">
                      <div className="flex flex-col items-center gap-1">
                        <BookOpen size={18} className="text-indigo-600" />
                        <span className="text-xs">{book.title.substring(0, 20)}...</span>
                      </div>
                    </th>
                  ))}
                  <th className="text-center py-3 px-4 font-semibold text-gray-800 border-b-2 border-indigo-300">
                    Coverage
                  </th>
                </tr>
              </thead>
              <tbody>
                {coverageMatrix.map((row, index) => (
                  <tr
                    key={index}
                    className={`border-b border-gray-200 transition-colors ${
                      row.status === 'not-covered' ? 'bg-red-50 hover:bg-red-100' :
                      row.status === 'partially-covered' ? 'bg-yellow-50 hover:bg-yellow-100' :
                      'bg-green-50 hover:bg-green-100'
                    }`}
                  >
                    <td className="py-3 px-4 text-sm text-gray-800 font-medium">
                      <div className="flex items-start gap-2">
                        <span className="text-indigo-600 font-bold">{index + 1}.</span>
                        <span>{row.topic}</span>
                      </div>
                    </td>
                    {row.booksCovering.map((bookCov, bookIndex) => (
                      <td key={bookIndex} className="py-3 px-3 text-center">
                        {bookCov.isCovered ? (
                          <div className="flex justify-center">
                            <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center">
                              <Check size={20} className="text-white" />
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-center">
                            <div className="w-8 h-8 rounded-full bg-gray-300 flex items-center justify-center">
                              <X size={20} className="text-gray-500" />
                            </div>
                          </div>
                        )}
                      </td>
                    ))}
                    <td className="py-3 px-4 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                        row.status === 'fully-covered' ? 'bg-green-200 text-green-800' :
                        row.status === 'partially-covered' ? 'bg-yellow-200 text-yellow-800' :
                        'bg-red-200 text-red-800'
                      }`}>
                        {row.coverageCount}/{courseBooks.length}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Legend */}
          <div className="mt-4 flex items-center justify-end gap-6 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                <Check size={16} className="text-white" />
              </div>
              <span className="text-gray-600">Covered</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded-full bg-gray-300 flex items-center justify-center">
                <X size={16} className="text-gray-500" />
              </div>
              <span className="text-gray-600">Not Covered</span>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="mt-6 grid grid-cols-3 gap-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Fully Covered</p>
              <p className="text-2xl font-bold text-green-700">
                {coverageMatrix.filter(r => r.status === 'fully-covered').length}
              </p>
              <p className="text-xs text-gray-500">All books cover this topic</p>
            </div>
            <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Partially Covered</p>
              <p className="text-2xl font-bold text-yellow-700">
                {partiallyCoveredTopics.length}
              </p>
              <p className="text-xs text-gray-500">Some books cover this topic</p>
            </div>
            <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-gray-600 mb-1">Not Covered</p>
              <p className="text-2xl font-bold text-red-700">
                {uncoveredTopics.length}
              </p>
              <p className="text-xs text-gray-500">No books cover this topic</p>
            </div>
          </div>
        </div>
      )}

      {/* Syllabus Adjustment Tools - Inline */}
      {syllabus && courseBooks.length > 0 && (
        <div className="space-y-6 mb-6">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
            <h2 className="text-2xl font-bold flex items-center gap-2 mb-2">
              <Settings size={28} />
              Adjust & Improve Your Syllabus
            </h2>
            <p className="text-indigo-100">
              Interactive tools to optimize your syllabus based on textbook coverage analysis
            </p>
          </div>

          <div className="space-y-6">
              {/* Analysis Summary */}
              {generateImprovements().map((suggestion, index) => (
                <div
                  key={index}
                  className={`border-2 rounded-xl p-5 ${
                    suggestion.type === 'critical' ? 'border-red-300 bg-red-50' :
                    suggestion.type === 'warning' ? 'border-yellow-300 bg-yellow-50' :
                    suggestion.type === 'success' ? 'border-green-300 bg-green-50' :
                    'border-blue-300 bg-blue-50'
                  }`}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                      suggestion.type === 'critical' ? 'bg-red-500' :
                      suggestion.type === 'warning' ? 'bg-yellow-500' :
                      suggestion.type === 'success' ? 'bg-green-500' :
                      'bg-blue-500'
                    }`}>
                      {suggestion.type === 'critical' ? <AlertCircle size={20} className="text-white" /> :
                       suggestion.type === 'warning' ? <AlertCircle size={20} className="text-white" /> :
                       suggestion.type === 'success' ? <CheckCircle size={20} className="text-white" /> :
                       <Lightbulb size={20} className="text-white" />}
                    </div>
                    <div className="flex-1">
                      <h3 className={`font-bold text-lg mb-2 ${
                        suggestion.type === 'critical' ? 'text-red-900' :
                        suggestion.type === 'warning' ? 'text-yellow-900' :
                        suggestion.type === 'success' ? 'text-green-900' :
                        'text-blue-900'
                      }`}>
                        {suggestion.title}
                      </h3>
                      <p className={`text-sm mb-3 ${
                        suggestion.type === 'critical' ? 'text-red-800' :
                        suggestion.type === 'warning' ? 'text-yellow-800' :
                        suggestion.type === 'success' ? 'text-green-800' :
                        'text-blue-800'
                      }`}>
                        {suggestion.action}
                      </p>
                      <div className="space-y-1">
                        {suggestion.topics.map((topic, idx) => (
                          <div key={idx} className={`text-sm p-2 rounded ${
                            suggestion.type === 'critical' ? 'bg-red-100 text-red-800' :
                            suggestion.type === 'warning' ? 'bg-yellow-100 text-yellow-800' :
                            suggestion.type === 'success' ? 'bg-green-100 text-green-800' :
                            'bg-blue-100 text-blue-800'
                          }`}>
                            • {topic}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Interactive Topic Management */}
              {syllabus && (
                <>
                  {/* Add Topics from Textbooks */}
                  {availableTopics.length > 0 && (
                    <div className="border-2 border-green-300 bg-green-50 rounded-xl p-5">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                          <Plus size={20} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-green-900 mb-2">
                            Add Topics from Your Textbooks
                          </h3>
                          <p className="text-sm text-green-800 mb-3">
                            These topics are covered in your assigned textbooks but not in your syllabus. 
                            Select topics to add them to your course curriculum.
                          </p>
                          <div className="space-y-2">
                            {availableTopics.map((topic, idx) => (
                              <div
                                key={idx}
                                className={`flex items-center justify-between p-3 rounded-lg border-2 transition-all ${
                                  topicsToAdd.includes(topic)
                                    ? 'border-green-500 bg-green-100'
                                    : 'border-green-200 bg-white hover:border-green-400'
                                }`}
                              >
                                <div className="flex items-center gap-3 flex-1">
                                  <input
                                    type="checkbox"
                                    checked={topicsToAdd.includes(topic)}
                                    onChange={(e) => {
                                      if (e.target.checked) {
                                        setTopicsToAdd([...topicsToAdd, topic]);
                                      } else {
                                        setTopicsToAdd(topicsToAdd.filter(t => t !== topic));
                                      }
                                    }}
                                    className="w-5 h-5 text-green-600 border-gray-300 rounded focus:ring-green-500"
                                  />
                                  <span className="text-sm font-semibold text-gray-800">{topic}</span>
                                </div>
                                <span className="text-xs px-2 py-1 bg-green-200 text-green-800 rounded-full font-semibold">
                                  From textbooks
                                </span>
                              </div>
                            ))}
                          </div>
                          {topicsToAdd.length > 0 && (
                            <div className="mt-3 p-3 bg-green-200 rounded-lg">
                              <p className="text-sm font-bold text-green-900">
                                ✓ {topicsToAdd.length} topic(s) selected to add
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Remove Topics with Alternative Recommendations */}
                  {uncoveredTopics.length > 0 && (
                    <div className="border-2 border-orange-300 bg-orange-50 rounded-xl p-5">
                      <div className="flex items-start gap-3 mb-4">
                        <div className="w-8 h-8 rounded-full bg-orange-500 flex items-center justify-center flex-shrink-0">
                          <X size={20} className="text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="font-bold text-lg text-orange-900 mb-2">
                            Remove Uncovered Topics or Find Better Textbooks
                          </h3>
                          <p className="text-sm text-orange-800 mb-3">
                            These topics aren't covered by your current textbooks. You can either remove them from the syllabus,
                            or the AI will recommend alternative textbooks that cover these topics better.
                          </p>
                          <div className="space-y-4">
                            {uncoveredTopics.map((row, idx) => {
                              const isRemoving = topicsToRemove.includes(row.topic);
                              const alternatives = getAlternativeBookRecommendations(row.topic);
                              
                              return (
                                <div
                                  key={idx}
                                  className={`p-4 rounded-lg border-2 transition-all ${
                                    isRemoving
                                      ? 'border-red-400 bg-red-50'
                                      : 'border-orange-200 bg-white'
                                  }`}
                                >
                                  <div className="flex items-start justify-between mb-3">
                                    <div className="flex items-center gap-3 flex-1">
                                      <input
                                        type="checkbox"
                                        checked={isRemoving}
                                        onChange={(e) => {
                                          if (e.target.checked) {
                                            setTopicsToRemove([...topicsToRemove, row.topic]);
                                          } else {
                                            setTopicsToRemove(topicsToRemove.filter(t => t !== row.topic));
                                          }
                                        }}
                                        className="w-5 h-5 text-red-600 border-gray-300 rounded focus:ring-red-500"
                                      />
                                      <span className="text-sm font-semibold text-gray-800">{row.topic}</span>
                                    </div>
                                    <span className="text-xs px-2 py-1 bg-red-200 text-red-800 rounded-full font-semibold">
                                      Not covered
                                    </span>
                                  </div>

                                  {/* Show alternatives when NOT removing */}
                                  {!isRemoving && alternatives.length > 0 && (
                                    <div className="ml-8 mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                      <p className="text-xs font-bold text-blue-900 mb-2 flex items-center gap-2">
                                        <Lightbulb size={14} className="text-blue-600" />
                                        AI Recommends Alternative Textbooks:
                                      </p>
                                      <div className="space-y-2">
                                        {alternatives.map((book, bidx) => (
                                          <div key={bidx} className="flex items-center gap-2 p-2 bg-white rounded border border-blue-200">
                                            <BookOpen size={16} className="text-blue-600 flex-shrink-0" />
                                            <div className="flex-1">
                                              <p className="text-xs font-semibold text-gray-800">{book.title}</p>
                                              <p className="text-xs text-gray-600">{book.author}</p>
                                            </div>
                                            <button className="text-xs px-2 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors">
                                              Add Book
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                    </div>
                                  )}

                                  {/* Show message when removing */}
                                  {isRemoving && (
                                    <div className="ml-8 mt-3 p-3 bg-red-100 border border-red-300 rounded-lg">
                                      <p className="text-xs text-red-800">
                                        ✓ This topic will be removed from the syllabus
                                      </p>
                                    </div>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                          {topicsToRemove.length > 0 && (
                            <div className="mt-3 p-3 bg-red-200 rounded-lg">
                              <p className="text-sm font-bold text-red-900">
                                ✗ {topicsToRemove.length} topic(s) selected to remove
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </>
              )}

            {generateImprovements().length === 0 && availableTopics.length === 0 && uncoveredTopics.length === 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <div className="text-center py-8">
                  <CheckCircle size={48} className="text-green-500 mx-auto mb-3" />
                  <p className="text-gray-600">No improvements needed at this time.</p>
                  <p className="text-sm text-gray-500 mt-1">Your syllabus is well-aligned with textbooks!</p>
                </div>
              </div>
            )}

            {/* Apply Button - Sticky at bottom */}
            {(topicsToAdd.length > 0 || topicsToRemove.length > 0) && (
              <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-indigo-300 sticky bottom-4 z-10">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-800 text-lg">Ready to apply {topicsToAdd.length + topicsToRemove.length} change(s)</p>
                    <p className="text-sm text-gray-600">
                      {topicsToAdd.length > 0 && `Add ${topicsToAdd.length} topic(s)`}
                      {topicsToAdd.length > 0 && topicsToRemove.length > 0 && ' • '}
                      {topicsToRemove.length > 0 && `Remove ${topicsToRemove.length} topic(s)`}
                    </p>
                  </div>
                  <div className="flex gap-3">
                    <button
                      onClick={() => {
                        setTopicsToAdd([]);
                        setTopicsToRemove([]);
                      }}
                      className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        const actions = [];
                        if (topicsToAdd.length > 0) {
                          actions.push(`✓ Add ${topicsToAdd.length} new topic(s) from textbooks`);
                        }
                        if (topicsToRemove.length > 0) {
                          actions.push(`✗ Remove ${topicsToRemove.length} uncovered topic(s)`);
                        }
                        
                        const message = actions.length > 0
                          ? `The following changes will be applied:\n\n${actions.join('\n')}\n\nTopics to add:\n${topicsToAdd.map(t => `• ${t}`).join('\n')}\n\nTopics to remove:\n${topicsToRemove.map(t => `• ${t}`).join('\n')}\n\nThis would update the syllabus and generate a new PDF.`
                          : 'No changes selected.';
                        
                        alert(message);
                        if (actions.length > 0) {
                          setTopicsToAdd([]);
                          setTopicsToRemove([]);
                        }
                      }}
                      className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-lg font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all shadow-lg flex items-center gap-2"
                    >
                      <Check size={20} />
                      Apply Changes to Syllabus
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Assigned Textbooks with Coverage */}
      {courseBooks.length > 0 ? (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
          <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
            <BookOpen className="text-green-500" size={24} />
            Assigned Textbooks & Coverage Analysis
          </h2>
          <div className="space-y-6">
            {courseBooks.map((book) => {
              const coverage = syllabus ? calculateCoverage(book) : { percentage: 0, topics: [] };
              const copiesPerStudent = (book.copies / course.students * 100).toFixed(0);
              
              return (
                <div key={book.id} className="border border-gray-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
                  <div className="flex gap-5">
                    <div className="w-32 h-44 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 shadow-md">
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-800 mb-1">{book.title}</h3>
                          <p className="text-gray-600 mb-1">by {book.author}</p>
                          <p className="text-sm text-gray-500">{book.publisher}, {book.year}</p>
                        </div>
                        {syllabus && (
                          <div className="text-right">
                            <p className="text-3xl font-bold text-blue-600">{coverage.percentage}%</p>
                            <p className="text-xs text-gray-600">Syllabus Coverage</p>
                          </div>
                        )}
                      </div>

                      <div className="grid grid-cols-3 gap-3 mb-4">
                        <div className="p-2 bg-gray-50 rounded">
                          <p className="text-xs text-gray-600">Available Copies</p>
                          <p className="text-lg font-bold text-gray-800">{book.copies}</p>
                        </div>
                        <div className="p-2 bg-gray-50 rounded">
                          <p className="text-xs text-gray-600">Coverage per Student</p>
                          <p className="text-lg font-bold text-gray-800">{copiesPerStudent}%</p>
                        </div>
                        <div className="p-2 bg-gray-50 rounded">
                          <p className="text-xs text-gray-600">ISBN</p>
                          <p className="text-xs font-mono text-gray-700">{book.isbn}</p>
                        </div>
                      </div>

                      {syllabus && coverage.topics.length > 0 && (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                          <p className="text-sm font-semibold text-green-900 mb-2">
                            ✓ Covers {coverage.topics.length} of {syllabus.topics.length} syllabus topics:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {coverage.topics.map((topic, idx) => (
                              <span key={idx} className="px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
                                {topic}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      {syllabus && coverage.percentage < 100 && (
                        <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <p className="text-sm text-blue-900">
                            <strong>Note:</strong> This textbook covers {coverage.percentage}% of the syllabus. 
                            Consider supplementary materials or additional textbooks for uncovered topics.
                          </p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-6 mb-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="text-amber-600" size={24} />
            <h3 className="text-lg font-bold text-amber-900">No Textbooks Assigned</h3>
          </div>
          <p className="text-amber-800">
            This course does not have any textbooks assigned yet. Add textbooks to support the course curriculum.
          </p>
        </div>
      )}

      {/* Recommended Books from Library */}
      {recommendedBooks.length > 0 && (
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Lightbulb className="text-yellow-500" size={24} />
              Recommended Books from Library
            </h2>
            <span className="text-sm text-gray-600">
              Based on course content and syllabus analysis
            </span>
          </div>
          <p className="text-gray-600 mb-4">
            These books from your library may complement the course material:
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {recommendedBooks.map((book) => {
              const usedInCourses = courses.filter(c => c.textbooks.includes(book.id));
              
              return (
                <div key={book.id} className="border-2 border-dashed border-blue-300 rounded-lg p-4 bg-blue-50/50 hover:bg-blue-50 transition-colors">
                  <div className="flex gap-3">
                    <div className="w-20 h-28 flex-shrink-0 rounded overflow-hidden bg-gray-100 shadow">
                      <img
                        src={book.imageUrl}
                        alt={book.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-800 mb-1">{book.title}</h3>
                      <p className="text-sm text-gray-600 mb-2">{book.author}</p>
                      <div className="space-y-1">
                        <p className="text-xs text-gray-700">
                          📦 {book.copies} copies available
                        </p>
                        {usedInCourses.length > 0 && (
                          <p className="text-xs text-gray-700">
                            📚 Used in {usedInCourses.length} other course(s)
                          </p>
                        )}
                      </div>
                      <button className="mt-3 w-full px-3 py-1.5 bg-blue-600 text-white rounded text-sm font-semibold hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                        <Plus size={16} />
                        Add to Course
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {recommendedBooks.length === 0 && (
            <p className="text-gray-500 text-center py-4">
              No additional recommendations available at this time.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

export default CourseDetail;

