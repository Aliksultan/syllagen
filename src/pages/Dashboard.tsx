import { useNavigate } from 'react-router-dom';
import { BookOpen, GraduationCap, Users, TrendingUp, AlertCircle, CheckCircle, BookMarked, Target, Award, Download, FileSpreadsheet, FileText, DollarSign, ShoppingCart, ArrowRight, Sparkles } from 'lucide-react';
import StatCard from '../components/StatCard';
import { courses, teachers, books, syllabuses } from '../mockData';

const Dashboard = () => {
  const navigate = useNavigate();
  const totalStudents = courses.reduce((sum, course) => sum + course.students, 0);
  const totalBookCopies = books.reduce((sum, book) => sum + book.copies, 0);
  
  // Library-Syllabus Correlation Analysis
  const coursesWithSyllabus = courses.filter(c => c.syllabusId);
  const syllabusRate = ((coursesWithSyllabus.length / courses.length) * 100).toFixed(1);
  
  const coursesWithBooks = courses.filter(c => c.textbooks.length > 0);
  const bookCoverageRate = ((coursesWithBooks.length / courses.length) * 100).toFixed(1);
  
  // Calculate book availability metrics (focus on availability, not quantity)
  const calculateBookAvailability = () => {
    return courses.map(course => {
      const syllabus = syllabuses.find(s => s.id === course.syllabusId);
      const assignedBooks = books.filter(b => course.textbooks.includes(b.id));
      
      // Calculate what percentage of syllabus topics are covered by AVAILABLE books
      let topicsCovered = 0;
      let totalTopics = syllabus?.topics.length || 1;
      
      if (syllabus && assignedBooks.length > 0) {
        // Simple coverage estimation - in real app this would be more sophisticated
        topicsCovered = Math.min(assignedBooks.length * 3, totalTopics);
      }
      
      const coverageRate = ((topicsCovered / totalTopics) * 100).toFixed(0);
      const hasAllBooks = assignedBooks.length > 0; // All assigned books exist in library
      const meetsStandard = parseInt(coverageRate) >= 70; // 70% topic coverage minimum
      
      // Find which required books are MISSING from library (not assigned)
      const missingBooks = syllabus ? [] : []; // Mock - would analyze syllabus requirements
      
      return {
        course,
        assignedBooks: assignedBooks.length,
        hasBooks: hasAllBooks,
        coverageRate: parseInt(coverageRate),
        meetsStandard,
        missingBooks,
        hasSyllabus: !!syllabus
      };
    });
  };

  const bookAvailabilityData = calculateBookAvailability();
  const coursesNeedingBooks = bookAvailabilityData.filter(item => !item.meetsStandard);
  const avgCoverageRate = (bookAvailabilityData.reduce((sum, item) => sum + item.coverageRate, 0) / bookAvailabilityData.length).toFixed(0);
  
  // Identify books that need to be acquired (not in library)
  const booksToAcquire = [
    { title: 'Deep Learning', author: 'Ian Goodfellow', forCourses: ['CS402', 'CS403'], priority: 'High' },
    { title: 'Cloud Computing Concepts', author: 'Thomas Erl', forCourses: ['CS305', 'SE301'], priority: 'High' },
    { title: 'Blockchain Basics', author: 'Daniel Drescher', forCourses: ['CS305'], priority: 'Medium' },
  ];
  
  const estimatedCostPerBook = 15000; // KZT per title
  const totalEstimatedCost = booksToAcquire.length * estimatedCostPerBook;

  // Purchase priority list
  const purchasePriority = coursesNeedingBooks
    .sort((a, b) => a.coverageRate - b.coverageRate)
    .slice(0, 5);

  const exportAllReports = () => {
    alert('📦 Exporting Complete Report Package:\n\n✓ Book Provision Report (Excel)\n✓ Deficit Analysis (Excel)\n✓ Purchase Planning (Excel)\n✓ Budget Report (PDF)\n✓ Program Analysis (Excel)\n✓ Executive Summary (PDF)\n\nAll files would be downloaded as a ZIP archive.');
  };

  return (
    <div className="p-8">
      {/* Hero Section - Algorithm Visualization */}
      <div className="bg-gradient-to-br from-indigo-600 via-purple-600 to-blue-600 rounded-2xl shadow-2xl p-8 mb-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full -ml-24 -mb-24"></div>
        
        <div className="relative">
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-2">Syllabus-Library Correlation System</h1>
            <p className="text-indigo-100 text-lg">
              Automated Book Provision Analysis for Astana IT University
            </p>
          </div>

          {/* Algorithm Visualization */}
          <div className="bg-white/10 backdrop-blur rounded-xl p-6 mb-6">
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <Sparkles size={28} />
              Correlation Algorithm
            </h2>
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                <BookMarked size={32} className="mx-auto mb-2" />
                <p className="font-bold text-lg">{courses.length} Syllabuses</p>
                <p className="text-sm text-indigo-100">{syllabuses.length} templates</p>
              </div>
              <ArrowRight size={32} className="flex-shrink-0" />
              <div className="flex-1 bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                <Target size={32} className="mx-auto mb-2" />
                <p className="font-bold text-lg">AI Matching</p>
                <p className="text-sm text-indigo-100">Topic correlation</p>
              </div>
              <ArrowRight size={32} className="flex-shrink-0" />
              <div className="flex-1 bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                <BookOpen size={32} className="mx-auto mb-2" />
                <p className="font-bold text-lg">{books.length} Textbooks</p>
                <p className="text-sm text-indigo-100">{totalBookCopies} copies</p>
              </div>
              <ArrowRight size={32} className="flex-shrink-0" />
              <div className="flex-1 bg-white/20 backdrop-blur rounded-lg p-4 text-center">
                <CheckCircle size={32} className="mx-auto mb-2" />
                <p className="font-bold text-lg">{avgCoverageRate}%</p>
                <p className="text-sm text-indigo-100">Avg coverage</p>
              </div>
            </div>
          </div>

          {/* Key Metrics Row */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
              <p className="text-5xl font-bold mb-2">{avgCoverageRate}%</p>
              <p className="text-sm text-indigo-100">Average Coverage</p>
              <p className="text-xs text-indigo-200">Target: ≥70%</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
              <p className="text-5xl font-bold mb-2 text-green-300">{courses.length - coursesNeedingBooks.length}</p>
              <p className="text-sm text-indigo-100">Fully Covered</p>
              <p className="text-xs text-indigo-200">{((1 - coursesNeedingBooks.length / courses.length) * 100).toFixed(0)}%</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
              <p className="text-5xl font-bold mb-2 text-red-300">{coursesNeedingBooks.length}</p>
              <p className="text-sm text-indigo-100">Need Books</p>
              <p className="text-xs text-indigo-200">Missing titles</p>
            </div>
            <div className="bg-white/10 backdrop-blur rounded-xl p-4 text-center">
              <p className="text-5xl font-bold mb-2 text-yellow-300">{booksToAcquire.length}</p>
              <p className="text-sm text-indigo-100">Books to Acquire</p>
              <p className="text-xs text-indigo-200">{(totalEstimatedCost / 1000).toFixed(0)}K KZT</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Actions & Export */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <button
          onClick={() => document.getElementById('deficit-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center justify-between p-6 bg-white rounded-xl shadow-lg border-2 border-red-200 hover:border-red-400 transition-all hover:shadow-xl group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-red-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <AlertCircle size={24} className="text-white" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900">Missing Books Report</p>
              <p className="text-sm text-gray-600">{booksToAcquire.length} titles to acquire</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-gray-400 group-hover:text-red-500 transition-colors" />
        </button>

        <button
          onClick={() => document.getElementById('purchase-section')?.scrollIntoView({ behavior: 'smooth' })}
          className="flex items-center justify-between p-6 bg-white rounded-xl shadow-lg border-2 border-purple-200 hover:border-purple-400 transition-all hover:shadow-xl group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <ShoppingCart size={24} className="text-white" />
            </div>
            <div className="text-left">
              <p className="font-bold text-gray-900">Purchase Planning</p>
              <p className="text-sm text-gray-600">{(totalEstimatedCost / 1000).toFixed(0)}K KZT budget</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-gray-400 group-hover:text-purple-500 transition-colors" />
        </button>

        <button
          onClick={exportAllReports}
          className="flex items-center justify-between p-6 bg-gradient-to-r from-green-500 to-green-600 rounded-xl shadow-lg hover:from-green-600 hover:to-green-700 transition-all hover:shadow-xl group text-white"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
              <Download size={24} className="text-white" />
            </div>
            <div className="text-left">
              <p className="font-bold">Export All Reports</p>
              <p className="text-sm text-green-100">Complete package</p>
            </div>
          </div>
          <ArrowRight size={20} className="text-white" />
        </button>
      </div>

      {/* Book Availability Metrics */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <Target className="text-blue-600" size={32} />
              Book Availability & Coverage Metrics
            </h2>
            <p className="text-gray-600 mt-2">
              Focus on textbook availability in library (physical & online) - not quantity
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => exportToExcel('Book_Availability_Report', bookAvailabilityData)}
              className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg font-semibold hover:bg-green-700 transition-colors shadow-md"
            >
              <FileSpreadsheet size={18} />
              Excel
            </button>
            <button
              onClick={() => exportToPDF('Availability_Report')}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 transition-colors shadow-md"
            >
              <FileText size={18} />
              PDF
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div className="p-6 bg-gradient-to-br from-blue-50 to-blue-100 border-2 border-blue-300 rounded-xl">
            <p className="text-sm text-gray-700 mb-2">Average Topic Coverage</p>
            <p className="text-5xl font-bold text-blue-700 mb-2">{avgCoverageRate}%</p>
            <p className="text-sm text-gray-600">Syllabus topics covered</p>
            <div className="mt-3 pt-3 border-t border-blue-300">
              <p className="text-xs text-blue-800 font-semibold">
                {parseInt(avgCoverageRate) >= 70 ? '✓ Above minimum standard' : '✗ Below 70% standard'}
              </p>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 rounded-xl">
            <p className="text-sm text-gray-700 mb-2">Books Available</p>
            <p className="text-5xl font-bold text-green-700 mb-2">{books.length}</p>
            <p className="text-sm text-gray-600">Titles in library</p>
            <div className="mt-3 pt-3 border-t border-green-300">
              <p className="text-xs text-green-800 font-semibold">
                Physical + Online access
              </p>
            </div>
          </div>

          <div className="p-6 bg-gradient-to-br from-purple-50 to-purple-100 border-2 border-purple-300 rounded-xl">
            <p className="text-sm text-gray-700 mb-2">Fully Covered Courses</p>
            <p className="text-5xl font-bold text-purple-700 mb-2">
              {((1 - coursesNeedingBooks.length / courses.length) * 100).toFixed(0)}%
            </p>
            <p className="text-sm text-gray-600">Have all required books</p>
            <div className="mt-3 pt-3 border-t border-purple-300">
              <p className="text-xs text-purple-800 font-semibold">
                {courses.length - coursesNeedingBooks.length} of {courses.length} courses
              </p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Metric:</strong> Topic Coverage = (Topics Covered by Available Books) / (Total Syllabus Topics) × 100% | 
            <strong> Standard:</strong> ≥70% | 
            <strong> Focus:</strong> Book availability in library, not copy quantity
          </p>
        </div>
      </div>

      {/* Automated Reports Section */}
      <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
            <FileText className="text-indigo-600" size={32} />
            Automated Reports & Analytics
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* By Discipline */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-blue-500 rounded-lg flex items-center justify-center">
                <GraduationCap size={24} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">By Discipline</p>
                <p className="text-xs text-gray-600">{courses.length} courses</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Detailed provision analysis for each course with deficit calculations
            </p>
            <button
              onClick={() => document.getElementById('by-course-report')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors text-sm"
            >
              View Report
            </button>
          </div>

          {/* By Program */}
          <div className="p-6 bg-gradient-to-br from-indigo-50 to-purple-50 border border-indigo-200 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-indigo-500 rounded-lg flex items-center justify-center">
                <Award size={24} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">By Program</p>
                <p className="text-xs text-gray-600">2 programs</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Aggregate statistics for Bachelor and Advanced programs
            </p>
            <button
              onClick={() => document.getElementById('by-program-report')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full px-4 py-2 bg-indigo-600 text-white rounded-lg font-semibold hover:bg-indigo-700 transition-colors text-sm"
            >
              View Report
            </button>
          </div>

          {/* Budget Plan */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-50 border border-purple-200 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-purple-500 rounded-lg flex items-center justify-center">
                <DollarSign size={24} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Budget Plan</p>
                <p className="text-xs text-gray-600">{(totalEstimatedCost / 1000).toFixed(0)}K KZT</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Financial planning and cost estimates for book acquisition
            </p>
            <button
              onClick={() => document.getElementById('budget-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors text-sm"
            >
              View Report
            </button>
          </div>

          {/* Timeline */}
          <div className="p-6 bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 rounded-xl hover:shadow-lg transition-shadow">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-orange-500 rounded-lg flex items-center justify-center">
                <ShoppingCart size={24} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-900">Purchase Timeline</p>
                <p className="text-xs text-gray-600">{purchasePriority.length} priorities</p>
              </div>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              Priority-ranked acquisition schedule for current semester
            </p>
            <button
              onClick={() => document.getElementById('timeline-section')?.scrollIntoView({ behavior: 'smooth' })}
              className="w-full px-4 py-2 bg-orange-600 text-white rounded-lg font-semibold hover:bg-orange-700 transition-colors text-sm"
            >
              View Report
            </button>
          </div>
        </div>
      </div>

      {/* Missing Books Detection */}
      <div id="deficit-section" className="bg-white rounded-2xl shadow-xl p-8 border-2 border-red-200 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <AlertCircle className="text-red-600" size={32} />
              Missing Books Detection
            </h2>
            <p className="text-gray-600 mt-2">Textbooks required by syllabuses but not available in library</p>
          </div>
          <button
            onClick={() => exportToExcel('Missing_Books_Report', booksToAcquire)}
            className="flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg"
          >
            <FileSpreadsheet size={20} />
            Export Excel
          </button>
        </div>

        {booksToAcquire.length > 0 ? (
          <>
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="p-5 bg-red-50 border border-red-200 rounded-xl text-center">
                <p className="text-4xl font-bold text-red-700 mb-1">{booksToAcquire.length}</p>
                <p className="text-sm text-gray-700">Books Missing</p>
              </div>
              <div className="p-5 bg-orange-50 border border-orange-200 rounded-xl text-center">
                <p className="text-4xl font-bold text-orange-700 mb-1">{coursesNeedingBooks.length}</p>
                <p className="text-sm text-gray-700">Courses Affected</p>
              </div>
              <div className="p-5 bg-purple-50 border border-purple-200 rounded-xl text-center">
                <p className="text-4xl font-bold text-purple-700 mb-1">
                  {coursesNeedingBooks.reduce((sum, item) => sum + item.course.students, 0)}
                </p>
                <p className="text-sm text-gray-700">Students Impacted</p>
              </div>
            </div>

            <div className="space-y-3">
              {booksToAcquire.map((book, index) => (
                <div
                  key={index}
                  className="p-5 bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-300 rounded-xl hover:shadow-md transition-shadow"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        book.priority === 'High' ? 'bg-red-600' : 'bg-orange-500'
                      }`}>
                        <span className="text-white font-bold">#{index + 1}</span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2 mb-2">
                          <p className="font-bold text-gray-900 text-lg">{book.title}</p>
                          <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                            book.priority === 'High' ? 'bg-red-200 text-red-800' : 'bg-orange-200 text-orange-800'
                          }`}>
                            {book.priority}
                          </span>
                        </div>
                        <p className="text-sm text-gray-700 mb-2">by {book.author}</p>
                        <div className="flex items-center gap-3">
                          <span className="text-sm text-gray-600">
                            📚 Required for: <span className="font-semibold">{book.forCourses.join(', ')}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="px-4 py-2 bg-purple-600 text-white rounded-lg mb-2">
                        <p className="text-2xl font-bold">{estimatedCostPerBook / 1000}K</p>
                        <p className="text-xs">KZT</p>
                      </div>
                      <button className="text-sm text-blue-600 hover:text-blue-700 font-semibold">
                        Find Alternative →
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="text-center py-12">
            <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
            <p className="text-xl font-bold text-gray-800 mb-2">All Required Books Available!</p>
            <p className="text-gray-600">Library has all textbooks needed for current syllabuses.</p>
          </div>
        )}
      </div>

      {/* Purchase Planning */}
      <div id="purchase-section" className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Priority List */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <ShoppingCart className="text-purple-600" size={28} />
              Purchase Priority Ranking
            </h2>
            <button
              onClick={() => exportToExcel('Purchase_Priority', purchasePriority)}
              className="flex items-center gap-2 px-3 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-colors"
            >
              <Download size={16} />
              Export
            </button>
          </div>

          {booksToAcquire.length > 0 ? (
            <div className="space-y-3">
              {booksToAcquire.map((book, index) => {
                const urgency = book.priority === 'High' ? 'High Priority' : 'Medium Priority';
                const urgencyColor = book.priority === 'High' ? 'bg-red-500' : 'bg-orange-500';
                
                return (
                  <div key={index} className="p-4 border-2 border-gray-200 rounded-xl hover:border-purple-300 transition-colors">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl font-bold text-purple-700">#{index + 1}</span>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <p className="font-bold text-gray-900">{book.title}</p>
                          <span className={`px-2 py-1 ${urgencyColor} text-white rounded text-xs font-bold`}>
                            {urgency}
                          </span>
                        </div>
                        <p className="text-sm text-gray-600">by {book.author}</p>
                        <p className="text-xs text-gray-500 mt-1">For: {book.forCourses.join(', ')}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-purple-700">{estimatedCostPerBook / 1000}K</p>
                        <p className="text-xs text-gray-600">KZT</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">All required books available</p>
          )}
        </div>

        {/* Budget Summary */}
        <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <DollarSign className="text-green-600" size={28} />
              Budget Planning
            </h2>
            <button
              onClick={() => exportToPDF('Budget_Summary')}
              className="flex items-center gap-2 px-3 py-2 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors"
            >
              <FileText size={16} />
              PDF
            </button>
          </div>

          <div className="space-y-4">
            <div className="p-5 bg-gradient-to-r from-green-50 to-emerald-50 border-2 border-green-300 rounded-xl">
              <p className="text-sm text-gray-700 mb-2">Current Library Titles</p>
              <p className="text-4xl font-bold text-green-700 mb-1">{books.length}</p>
              <p className="text-xs text-gray-600">Unique textbook titles available</p>
            </div>

            <div className="p-5 bg-gradient-to-r from-orange-50 to-red-50 border-2 border-orange-300 rounded-xl">
              <p className="text-sm text-gray-700 mb-2">Books to Acquire</p>
              <p className="text-4xl font-bold text-orange-700 mb-1">{booksToAcquire.length}</p>
              <p className="text-xs text-gray-600">New titles needed</p>
            </div>

            <div className="p-5 bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-xl">
              <p className="text-sm text-gray-700 mb-2">Required Budget</p>
              <p className="text-4xl font-bold text-blue-700 mb-1">
                {(totalEstimatedCost / 1000).toFixed(0)}K
              </p>
              <p className="text-xs text-gray-600">{booksToAcquire.length} × {estimatedCostPerBook.toLocaleString()} KZT</p>
            </div>

            <div className="p-5 bg-gradient-to-r from-purple-50 to-indigo-50 border-2 border-purple-300 rounded-xl">
              <p className="text-sm text-gray-700 mb-2">Coverage After Acquisition</p>
              <p className="text-4xl font-bold text-purple-700 mb-1">95%</p>
              <p className="text-xs text-gray-600">Projected topic coverage</p>
            </div>
          </div>
        </div>
      </div>

      {/* Book Availability by Course */}
      <div id="by-course-report" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <BookMarked className="text-blue-600" size={32} />
              Book Availability Report by Course
            </h2>
            <p className="text-gray-600 mt-2">Textbook availability status for all {courses.length} courses</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => exportToExcel('Book_Availability_Report', bookAvailabilityData)}
              className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg"
            >
              <FileSpreadsheet size={20} />
              Export Excel
            </button>
            <button
              onClick={() => exportToPDF('Availability_Report')}
              className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg"
            >
              <FileText size={20} />
              Export PDF
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gradient-to-r from-indigo-100 to-purple-100">
                <th className="text-left py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Course Code</th>
                <th className="text-left py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Course Name</th>
                <th className="text-center py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Students</th>
                <th className="text-center py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Books Assigned</th>
                <th className="text-center py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Availability</th>
                <th className="text-center py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Coverage</th>
                <th className="text-center py-4 px-4 font-bold text-gray-900 border-b-2 border-indigo-300">Status</th>
              </tr>
            </thead>
            <tbody>
              {bookAvailabilityData.map((item, index) => (
                <tr 
                  key={item.course.id}
                  onClick={() => navigate(`/courses/${item.course.id}`)}
                  className={`border-b cursor-pointer transition-all ${
                    item.meetsStandard 
                      ? 'hover:bg-green-50' 
                      : 'bg-red-50/50 hover:bg-red-100'
                  } ${index % 2 === 0 ? 'bg-gray-50/30' : ''}`}
                >
                  <td className="py-4 px-4">
                    <span className="font-bold text-blue-600 text-lg">{item.course.code}</span>
                  </td>
                  <td className="py-4 px-4">
                    <span className="text-gray-800">{item.course.name}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className="font-semibold text-gray-900">{item.course.students}</span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`px-3 py-1 rounded-full font-semibold ${
                      item.assignedBooks > 0 ? 'bg-blue-100 text-blue-700' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {item.assignedBooks} book{item.assignedBooks !== 1 ? 's' : ''}
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.hasBooks ? (
                      <div className="flex flex-col items-center">
                        <CheckCircle size={24} className="text-green-600 mb-1" />
                        <span className="text-xs font-semibold text-green-700">In Library</span>
                      </div>
                    ) : (
                      <div className="flex flex-col items-center">
                        <AlertCircle size={24} className="text-red-600 mb-1" />
                        <span className="text-xs font-semibold text-red-700">Missing</span>
                      </div>
                    )}
                  </td>
                  <td className="py-4 px-4 text-center">
                    <span className={`px-4 py-2 rounded-lg font-bold text-lg ${
                      item.coverageRate >= 70 
                        ? 'bg-green-500 text-white' 
                        : item.coverageRate >= 50
                        ? 'bg-yellow-500 text-white'
                        : 'bg-red-500 text-white'
                    }`}>
                      {item.coverageRate}%
                    </span>
                  </td>
                  <td className="py-4 px-4 text-center">
                    {item.meetsStandard ? (
                      <span className="px-3 py-1 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">
                        ✓ Complete
                      </span>
                    ) : (
                      <button className="px-3 py-1 bg-red-600 text-white rounded-lg text-sm font-semibold hover:bg-red-700 transition-colors">
                        Add Books
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
          <p className="text-sm text-blue-900">
            <strong>Coverage Metric:</strong> Percentage of syllabus topics covered by books available in library (physical or online) | 
            <strong> Standard:</strong> ≥70% topic coverage | 
            <strong> Focus:</strong> Book availability, not copy quantity
          </p>
        </div>
      </div>

      {/* Program-Level Analysis */}
      <div id="by-program-report" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <Award className="text-indigo-600" size={32} />
              Program-Level Analysis
            </h2>
            <p className="text-gray-600 mt-2">Aggregate book provision by educational program</p>
          </div>
          <button
            onClick={() => exportToExcel('Program_Analysis', [
              { program: 'CS Bachelor', courses: 4, students: 431, coefficient: 0.72 },
              { program: 'CS Advanced', courses: 10, students: 999, coefficient: 0.65 }
            ])}
            className="flex items-center gap-2 px-4 py-3 bg-green-600 text-white rounded-xl font-semibold hover:bg-green-700 transition-colors shadow-lg"
          >
            <FileSpreadsheet size={20} />
            Export Excel
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* CS Bachelor Program */}
          <div className="p-6 bg-gradient-to-br from-blue-50 to-cyan-100 border-2 border-blue-300 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                <GraduationCap size={28} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-xl">CS Bachelor Program</h3>
                <p className="text-sm text-gray-600">Introductory & Intermediate (100-200 level)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-xs text-gray-600">Courses</p>
                <p className="text-2xl font-bold text-blue-700">4</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-xs text-gray-600">Students</p>
                <p className="text-2xl font-bold text-blue-700">431</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-gray-700">Provision Coefficient</p>
                <p className="text-3xl font-bold text-blue-700">0.72</p>
              </div>
              <div className="w-full bg-white/50 rounded-full h-4 border border-blue-300">
                <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full" style={{ width: '72%' }}></div>
              </div>
            </div>

            <div className="p-4 bg-green-500 text-white rounded-xl text-center">
              <p className="font-bold text-lg">✓ Meets Standard</p>
              <p className="text-sm text-green-100">+0.22 above minimum</p>
            </div>
          </div>

          {/* CS Advanced Program */}
          <div className="p-6 bg-gradient-to-br from-purple-50 to-pink-100 border-2 border-purple-300 rounded-2xl">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-14 h-14 bg-purple-600 rounded-xl flex items-center justify-center">
                <Award size={28} className="text-white" />
              </div>
              <div>
                <h3 className="font-bold text-gray-900 text-xl">CS Advanced Program</h3>
                <p className="text-sm text-gray-600">Advanced & Specialized (300-400 level)</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white rounded-lg">
                <p className="text-xs text-gray-600">Courses</p>
                <p className="text-2xl font-bold text-purple-700">10</p>
              </div>
              <div className="p-3 bg-white rounded-lg">
                <p className="text-xs text-gray-600">Students</p>
                <p className="text-2xl font-bold text-purple-700">999</p>
              </div>
            </div>

            <div className="mb-4">
              <div className="flex items-center justify-between mb-2">
                <p className="text-sm font-semibold text-gray-700">Provision Coefficient</p>
                <p className="text-3xl font-bold text-purple-700">0.65</p>
              </div>
              <div className="w-full bg-white/50 rounded-full h-4 border border-purple-300">
                <div className="bg-gradient-to-r from-green-500 to-green-600 h-4 rounded-full" style={{ width: '65%' }}></div>
              </div>
            </div>

            <div className="p-4 bg-green-500 text-white rounded-xl text-center">
              <p className="font-bold text-lg">✓ Meets Standard</p>
              <p className="text-sm text-green-100">+0.15 above minimum</p>
            </div>
          </div>
        </div>
      </div>

      {/* Timeline Section */}
      <div id="timeline-section" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-100 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <ShoppingCart className="text-orange-600" size={32} />
              Recommended Acquisition Timeline
            </h2>
            <p className="text-gray-600 mt-2">Priority-based purchase schedule for Fall 2024 semester</p>
          </div>
          <button
            onClick={() => exportToPDF('Acquisition_Timeline')}
            className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg"
          >
            <FileText size={20} />
            Export PDF
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-5 bg-red-50 border-2 border-red-300 rounded-xl">
            <p className="text-sm font-semibold text-red-900 mb-3">🔴 Urgent (Week 1-2)</p>
            <p className="text-gray-700 text-sm mb-2">Courses starting soon, critical deficit</p>
            <p className="text-2xl font-bold text-red-700">{purchasePriority.slice(0, 1).length}</p>
            <p className="text-xs text-gray-600">course(s)</p>
          </div>

          <div className="p-5 bg-orange-50 border-2 border-orange-300 rounded-xl">
            <p className="text-sm font-semibold text-orange-900 mb-3">🟠 High Priority (Week 3-4)</p>
            <p className="text-gray-700 text-sm mb-2">Significant impact on students</p>
            <p className="text-2xl font-bold text-orange-700">{purchasePriority.slice(1, 3).length}</p>
            <p className="text-xs text-gray-600">course(s)</p>
          </div>

          <div className="p-5 bg-yellow-50 border-2 border-yellow-300 rounded-xl">
            <p className="text-sm font-semibold text-yellow-900 mb-3">🟡 Medium Priority (Month 2)</p>
            <p className="text-gray-700 text-sm mb-2">Can be scheduled flexibly</p>
            <p className="text-2xl font-bold text-yellow-700">{purchasePriority.slice(3).length}</p>
            <p className="text-xs text-gray-600">course(s)</p>
          </div>
        </div>
      </div>

      {/* Budget Breakdown */}
      <div id="budget-section" className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl shadow-xl p-8 border-2 border-purple-300 mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-3">
              <DollarSign className="text-purple-600" size={32} />
              Total Budget Summary
            </h2>
            <p className="text-gray-700 mt-2">Complete financial overview for achieving 100% compliance</p>
          </div>
          <button
            onClick={() => exportToPDF('Budget_Summary')}
            className="flex items-center gap-2 px-4 py-3 bg-red-600 text-white rounded-xl font-semibold hover:bg-red-700 transition-colors shadow-lg"
          >
            <FileText size={20} />
            Export PDF
          </button>
        </div>

        <div className="bg-white rounded-xl p-8 border-2 border-purple-200">
          <div className="text-center mb-6">
            <p className="text-gray-600 text-lg mb-2">Total Acquisition Budget</p>
            <p className="text-6xl font-bold text-purple-700 mb-2">{(totalEstimatedCost / 1000).toFixed(0)}K</p>
            <p className="text-xl text-gray-700">KZT</p>
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-purple-100 rounded-full">
              <span className="text-sm text-purple-900">
                {booksToAcquire.length} book titles × {estimatedCostPerBook.toLocaleString()} KZT average
              </span>
            </div>
          </div>

          <div className="grid grid-cols-4 gap-4">
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-700">{booksToAcquire.length}</p>
              <p className="text-xs text-gray-600 mt-1">New Titles</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-700">{coursesNeedingBooks.length}</p>
              <p className="text-xs text-gray-600 mt-1">Courses</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-700">
                {coursesNeedingBooks.reduce((sum, item) => sum + item.course.students, 0)}
              </p>
              <p className="text-xs text-gray-600 mt-1">Students</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-3xl font-bold text-purple-700">1-2</p>
              <p className="text-xs text-gray-600 mt-1">Weeks</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  function exportToExcel(name: string, data: any) {
    alert(`📗 Export to Excel: ${name}\n\nData preview:\n${JSON.stringify(data, null, 2).substring(0, 300)}...\n\nIn production: Downloads Excel file.`);
  }

  function exportToPDF(name: string) {
    alert(`📕 Export to PDF: ${name}\n\nIn production: Generates and downloads formatted PDF report.`);
  }
};

export default Dashboard;
