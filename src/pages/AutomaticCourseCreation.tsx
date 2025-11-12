import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Check, BookOpen, GraduationCap, BookMarked, Award, Target, TrendingUp, Edit, CheckCircle } from 'lucide-react';
import { books, teachers, syllabuses, courses, universities } from '../mockData';

const AutomaticCourseCreation = () => {
  const navigate = useNavigate();
  const [courseName, setCourseName] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [loadingStep, setLoadingStep] = useState(0);
  const [selectedUniversitySyllabus, setSelectedUniversitySyllabus] = useState<string>('');
  
  // AI-generated suggestions
  const [aiSuggestions, setAiSuggestions] = useState({
    courseCode: '',
    suggestedTeacher: '',
    estimatedStudents: 0,
    level: '',
    description: '',
    suggestedSyllabus: '',
    recommendedBooks: [] as typeof books,
    similarCourses: [] as string[],
    topUniversities: [] as Array<{
      university: typeof universities[0];
      courseName: string;
      courseCode: string;
      syllabusInfo: {
        weeks: number;
        topics: string[];
        description: string;
        credits: number;
      };
    }>,
    learningOutcomes: [] as string[],
    prerequisites: [] as string[],
  });
  
  const [selectedBooks, setSelectedBooks] = useState<string[]>([]);
  const [editableFields, setEditableFields] = useState({
    courseCode: '',
    teacherId: '',
    students: 0,
    description: '',
  });

  const handleAnalyze = () => {
    setAnalyzing(true);
    setLoadingStep(1);
    
    // Progressive loading steps
    setTimeout(() => setLoadingStep(2), 600);
    setTimeout(() => setLoadingStep(3), 1200);
    setTimeout(() => setLoadingStep(4), 1800);
    
    setTimeout(() => {
      // Mock AI analysis - in production, this would call GPT/Claude API
      const nameL = courseName.toLowerCase();
      
      // Suggest course code based on name
      let suggestedCode = 'CS';
      if (nameL.includes('cyber') || nameL.includes('security')) suggestedCode = 'CYB';
      else if (nameL.includes('software') || nameL.includes('web')) suggestedCode = 'SE';
      
      const level = nameL.includes('advanced') || nameL.includes('deep') ? 400 :
                    nameL.includes('introduction') || nameL.includes('basic') ? 100 :
                    nameL.includes('intermediate') ? 200 : 300;
      
      suggestedCode += level;
      
      // Suggest appropriate teacher
      const teacherMatch = nameL.includes('ai') || nameL.includes('machine') ? '4' :
                          nameL.includes('database') ? '2' :
                          nameL.includes('web') ? '5' :
                          nameL.includes('security') ? '7' : '1';
      
      // Estimate students based on level and topic
      const baseStudents = level === 100 ? 130 : level === 200 ? 100 : level === 300 ? 85 : 70;
      const popularityBoost = nameL.includes('ai') || nameL.includes('machine') ? 15 : 0;
      const estimatedStudents = baseStudents + popularityBoost + Math.floor(Math.random() * 20);
      
      // Get matching books
      const matchingBooks = nameL.includes('algorithm') || nameL.includes('data structure')
        ? books.filter((b) => b.id === '1' || b.id === '11' || b.id === '3')
        : nameL.includes('database')
        ? books.filter((b) => b.id === '5')
        : nameL.includes('ai') || nameL.includes('artificial') || nameL.includes('machine') || nameL.includes('deep')
        ? books.filter((b) => b.id === '6' || b.id === '12')
        : nameL.includes('operating') || nameL.includes('os')
        ? books.filter((b) => b.id === '7')
        : nameL.includes('network')
        ? books.filter((b) => b.id === '4')
        : nameL.includes('software') || nameL.includes('engineering')
        ? books.filter((b) => b.id === '2' || b.id === '3')
        : nameL.includes('web')
        ? books.filter((b) => b.id === '10')
        : nameL.includes('security') || nameL.includes('cyber')
        ? books.filter((b) => b.id === '9')
        : books.slice(0, 3);
      
      // Find similar existing courses
      const similarCourses = courses.filter(c => 
        c.name.toLowerCase().split(' ').some(word => 
          word.length > 4 && nameL.includes(word)
        )
      ).map(c => c.code);
      
      // Get top universities teaching similar courses with their course details
      const topUnis = nameL.includes('ai') || nameL.includes('machine') || nameL.includes('deep') || nameL.includes('neural')
        ? [
            { 
              university: universities[4], 
              courseName: 'Artificial Intelligence: Principles and Techniques',
              courseCode: '6.034',
              syllabusInfo: {
                weeks: 14,
                topics: ['Search Algorithms', 'Machine Learning', 'Neural Networks', 'Natural Language Processing', 'Computer Vision', 'Reinforcement Learning', 'Ethics in AI'],
                description: 'Comprehensive introduction to AI including modern machine learning techniques and deep learning fundamentals',
                credits: 4
              }
            },
            { 
              university: universities[5], 
              courseName: 'Machine Learning',
              courseCode: 'CS229',
              syllabusInfo: {
                weeks: 15,
                topics: ['Supervised Learning', 'Deep Learning', 'Unsupervised Learning', 'Neural Networks', 'CNN', 'RNN', 'Reinforcement Learning'],
                description: 'In-depth coverage of machine learning algorithms with focus on deep learning and modern architectures',
                credits: 3
              }
            },
            { 
              university: universities[0], 
              courseName: 'Artificial Intelligence Systems',
              courseCode: 'CSCI401',
              syllabusInfo: {
                weeks: 15,
                topics: ['AI Fundamentals', 'Machine Learning', 'Deep Learning', 'NLP for Kazakh Language', 'Computer Vision Applications', 'AI Ethics'],
                description: 'AI course with focus on practical applications in Central Asian context including Kazakh language processing',
                credits: 4
              }
            }
          ]
        : nameL.includes('database') || nameL.includes('sql')
        ? [
            { 
              university: universities[4], 
              courseName: 'Database Systems',
              courseCode: '6.830',
              syllabusInfo: {
                weeks: 14,
                topics: ['Relational Model', 'SQL', 'Query Optimization', 'Transactions', 'Concurrency Control', 'Recovery', 'Distributed Databases'],
                description: 'Comprehensive database systems covering theory, implementation, and advanced topics',
                credits: 4
              }
            },
            { 
              university: universities[5], 
              courseName: 'Introduction to Database Systems',
              courseCode: 'CS145',
              syllabusInfo: {
                weeks: 10,
                topics: ['Data Models', 'SQL', 'Database Design', 'Normalization', 'Indexing', 'Transactions', 'NoSQL'],
                description: 'Fundamentals of database design and implementation with modern NoSQL systems',
                credits: 3
              }
            },
            { 
              university: universities[1], 
              courseName: 'Database Management Systems',
              courseCode: 'CS301',
              syllabusInfo: {
                weeks: 15,
                topics: ['Database Concepts', 'ER Modeling', 'SQL Advanced', 'PL/SQL', 'Database Administration', 'Performance Tuning'],
                description: 'Practical database course with emphasis on PostgreSQL and enterprise systems',
                credits: 4
              }
            }
          ]
        : nameL.includes('network') || nameL.includes('internet')
        ? [
            { 
              university: universities[4], 
              courseName: 'Computer Networks',
              courseCode: '6.829',
              syllabusInfo: {
                weeks: 14,
                topics: ['Network Architecture', 'TCP/IP', 'Routing Protocols', 'Network Security', 'Wireless Networks', 'SDN'],
                description: 'Advanced computer networking including modern software-defined networking',
                credits: 4
              }
            },
            { 
              university: universities[5], 
              courseName: 'Introduction to Computer Networking',
              courseCode: 'CS144',
              syllabusInfo: {
                weeks: 11,
                topics: ['Network Layers', 'TCP/IP', 'Routing', 'Transport Protocols', 'Application Protocols', 'Network Programming'],
                description: 'Hands-on networking course with focus on Internet protocols and implementation',
                credits: 3
              }
            },
            { 
              university: universities[0], 
              courseName: 'Computer Networks and Security',
              courseCode: 'CSCI303',
              syllabusInfo: {
                weeks: 15,
                topics: ['Network Fundamentals', 'TCP/IP Stack', 'Network Security', 'Cryptography', 'Firewalls', 'VPN'],
                description: 'Networking with strong emphasis on security relevant to Kazakhstan infrastructure',
                credits: 4
              }
            }
          ]
        : [
            { 
              university: universities[4], 
              courseName: 'Introduction to Computer Science',
              courseCode: '6.001',
              syllabusInfo: {
                weeks: 14,
                topics: ['Programming Fundamentals', 'Data Structures', 'Algorithms', 'Software Engineering', 'Systems'],
                description: 'Comprehensive introduction to computer science fundamentals',
                credits: 4
              }
            },
            { 
              university: universities[5], 
              courseName: 'Programming Methodology',
              courseCode: 'CS106A',
              syllabusInfo: {
                weeks: 10,
                topics: ['Programming Basics', 'Problem Solving', 'Data Structures', 'Algorithms', 'Software Design'],
                description: 'Introduction to programming with emphasis on problem-solving methodologies',
                credits: 3
              }
            },
            { 
              university: universities[7], 
              courseName: 'Computer Science Fundamentals',
              courseCode: 'CS101',
              syllabusInfo: {
                weeks: 12,
                topics: ['Computing Principles', 'Programming', 'Data Structures', 'Algorithms', 'Theoretical Foundations'],
                description: 'Foundation course covering core computer science principles',
                credits: 4
              }
            }
          ];
      
      // Generate learning outcomes
      const outcomes = [
        `Understand core concepts and principles of ${courseName}`,
        `Apply theoretical knowledge to practical problems in ${courseName.split(' ').pop()}`,
        `Analyze and evaluate different approaches and methodologies`,
        `Design and implement solutions using industry-standard tools`,
        `Demonstrate proficiency through hands-on projects and assessments`,
      ];
      
      // Suggest prerequisites
      const prereqs = level >= 300 ? ['CS201', 'CS202'] : level >= 200 ? ['CS101'] : [];
      
      setAiSuggestions({
        courseCode: suggestedCode,
        suggestedTeacher: teacherMatch,
        estimatedStudents,
        level: level >= 400 ? 'graduate' : 'undergraduate',
        description: `This course provides a comprehensive study of ${courseName}, covering both theoretical foundations and practical applications. Students will learn essential concepts, methodologies, and tools used in modern ${courseName.toLowerCase()} practice. The course includes hands-on projects, case studies, and real-world applications relevant to Kazakhstan's IT industry and global standards.`,
        suggestedSyllabus: syllabuses[0]?.id || '',
        recommendedBooks: matchingBooks,
        similarCourses: similarCourses.slice(0, 3),
        topUniversities: topUnis,
        learningOutcomes: outcomes,
        prerequisites: prereqs,
      });
      
      setEditableFields({
        courseCode: suggestedCode,
        teacherId: teacherMatch,
        students: estimatedStudents,
        description: `This course provides a comprehensive study of ${courseName}, covering both theoretical foundations and practical applications. Students will learn essential concepts, methodologies, and tools used in modern ${courseName.toLowerCase()} practice. The course includes hands-on projects, case studies, and real-world applications relevant to Kazakhstan's IT industry and global standards.`,
      });
      
      setAnalyzing(false);
      setAnalyzed(true);
      setLoadingStep(0);
    }, 2400);
  };

  const handleCreate = () => {
    alert(`Course "${courseName}" created!\n\nDetails:\nCode: ${editableFields.courseCode}\nTeacher: ${teachers.find(t => t.id === editableFields.teacherId)?.name}\nStudents: ${editableFields.students}\nTextbooks: ${selectedBooks.length}`);
    navigate('/courses');
  };

  const teacher = teachers.find(t => t.id === editableFields.teacherId);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <button
        onClick={() => navigate('/courses')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Courses
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">AI-Powered Automatic Course Creation</h1>
        <p className="text-gray-600 mt-2">
          Let AI analyze your course name and automatically suggest all course details, textbooks, and syllabus
        </p>
      </div>

      {/* Step 1: Course Name Input */}
      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Sparkles className="text-purple-500" size={24} />
          Step 1: Enter Course Name
        </h2>
        
        <div className="flex gap-4">
          <input
            type="text"
            value={courseName}
            onChange={(e) => {
              setCourseName(e.target.value);
              setAnalyzed(false);
              setSelectedBooks([]);
            }}
            placeholder="e.g., Advanced Machine Learning and Neural Networks"
            className="flex-1 px-6 py-4 border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent text-lg"
          />
          <button
            onClick={handleAnalyze}
            disabled={!courseName || analyzing}
            className={`flex items-center gap-2 px-8 py-4 rounded-xl font-semibold transition-all shadow-lg ${
              !courseName || analyzing
                ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 hover:shadow-xl'
            }`}
          >
            {analyzing ? (
              <>
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                Analyzing...
              </>
            ) : (
              <>
                <Sparkles size={24} />
                Analyze Course
              </>
            )}
          </button>
        </div>

        {analyzing && (
          <div className="mt-6 space-y-3">
            <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
              <p className="text-purple-900 text-sm font-semibold">
                🤖 AI Analysis in Progress...
              </p>
              <div className="mt-2 w-full bg-purple-200 rounded-full h-2">
                <div 
                  className="bg-gradient-to-r from-purple-500 to-purple-600 h-2 rounded-full transition-all duration-500"
                  style={{ width: `${(loadingStep / 4) * 100}%` }}
                ></div>
              </div>
            </div>
            <div className="space-y-2 text-sm">
              <div className={`flex items-center gap-2 p-2 rounded transition-all ${
                loadingStep >= 1 ? 'text-gray-800 bg-purple-50' : 'text-gray-400'
              }`}>
                {loadingStep > 1 ? (
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                ) : (
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                )}
                <span className={loadingStep >= 1 ? 'font-medium' : ''}>
                  Step 1: Analyzing course name and extracting keywords...
                </span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded transition-all ${
                loadingStep >= 2 ? 'text-gray-800 bg-purple-50' : 'text-gray-400'
              }`}>
                {loadingStep > 2 ? (
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                ) : loadingStep === 2 ? (
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                ) : (
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                )}
                <span className={loadingStep >= 2 ? 'font-medium' : ''}>
                  Step 2: Searching global university curricula database...
                </span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded transition-all ${
                loadingStep >= 3 ? 'text-gray-800 bg-purple-50' : 'text-gray-400'
              }`}>
                {loadingStep > 3 ? (
                  <CheckCircle size={16} className="text-green-500 flex-shrink-0" />
                ) : loadingStep === 3 ? (
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                ) : (
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                )}
                <span className={loadingStep >= 3 ? 'font-medium' : ''}>
                  Step 3: Matching with library textbooks...
                </span>
              </div>
              <div className={`flex items-center gap-2 p-2 rounded transition-all ${
                loadingStep >= 4 ? 'text-gray-800 bg-purple-50' : 'text-gray-400'
              }`}>
                {loadingStep === 4 ? (
                  <div className="w-4 h-4 border-2 border-purple-500 border-t-transparent rounded-full animate-spin flex-shrink-0"></div>
                ) : (
                  <div className="w-4 h-4 border-2 border-gray-300 rounded-full flex-shrink-0"></div>
                )}
                <span className={loadingStep >= 4 ? 'font-medium' : ''}>
                  Step 4: Generating course details and recommendations...
                </span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AI-Generated Course Details */}
      {analyzed && (
        <div className="space-y-6">
          {/* Success Message */}
          <div className="bg-green-50 border-2 border-green-300 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-2">
              <CheckCircle className="text-green-600" size={32} />
              <h3 className="text-xl font-bold text-green-900">AI Analysis Complete!</h3>
            </div>
            <p className="text-green-800">
              We've analyzed "{courseName}" and generated comprehensive course details, textbook recommendations,
              and syllabus suggestions based on {aiSuggestions.topUniversities.length} top universities and Kazakhstan IT industry needs.
            </p>
          </div>

          {/* Course Overview */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-6 flex items-center gap-2">
              <GraduationCap className="text-blue-500" size={24} />
              AI-Generated Course Details
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              {/* Course Code */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  Course Code
                  <Sparkles size={14} className="text-purple-500" />
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={editableFields.courseCode}
                    onChange={(e) => setEditableFields({...editableFields, courseCode: e.target.value})}
                    className="flex-1 px-4 py-2 border-2 border-blue-300 bg-blue-50 rounded-lg focus:ring-2 focus:ring-blue-500 font-semibold text-blue-700"
                  />
                  <button className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Edit size={18} className="text-gray-600" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">AI-suggested based on course level</p>
              </div>

              {/* Level */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  Course Level
                  <Sparkles size={14} className="text-purple-500" />
                </label>
                <div className="px-4 py-2 border-2 border-purple-300 bg-purple-50 rounded-lg font-semibold text-purple-700 capitalize">
                  {aiSuggestions.level}
                </div>
                <p className="text-xs text-gray-500 mt-1">Detected from course name complexity</p>
              </div>

              {/* Estimated Students */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  Estimated Enrollment
                  <Sparkles size={14} className="text-purple-500" />
                </label>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={editableFields.students}
                    onChange={(e) => setEditableFields({...editableFields, students: parseInt(e.target.value) || 0})}
                    className="flex-1 px-4 py-2 border-2 border-green-300 bg-green-50 rounded-lg focus:ring-2 focus:ring-green-500 font-semibold text-green-700"
                  />
                  <button className="px-3 py-2 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors">
                    <Edit size={18} className="text-gray-600" />
                  </button>
                </div>
                <p className="text-xs text-gray-500 mt-1">Based on similar courses and level</p>
              </div>

              {/* Suggested Teacher */}
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                  Recommended Instructor
                  <Sparkles size={14} className="text-purple-500" />
                </label>
                {teacher && (
                  <div className="flex items-center gap-3 p-3 border-2 border-indigo-300 bg-indigo-50 rounded-lg">
                    <img
                      src={teacher.imageUrl}
                      alt={teacher.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1">
                      <p className="font-bold text-gray-800">{teacher.name}</p>
                      <p className="text-xs text-gray-600">{teacher.department}</p>
                    </div>
                    <button className="px-3 py-1 bg-indigo-600 text-white rounded text-xs font-semibold hover:bg-indigo-700 transition-colors">
                      Change
                    </button>
                  </div>
                )}
                <p className="text-xs text-gray-500 mt-1">Matched by expertise area</p>
              </div>
            </div>

            {/* AI-Generated Description */}
            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                Course Description
                <Sparkles size={14} className="text-purple-500" />
              </label>
              <textarea
                value={editableFields.description}
                onChange={(e) => setEditableFields({...editableFields, description: e.target.value})}
                rows={5}
                className="w-full px-4 py-3 border-2 border-orange-300 bg-orange-50 rounded-lg focus:ring-2 focus:ring-orange-500 text-gray-800"
              />
              <p className="text-xs text-gray-500 mt-1">AI-generated based on course name and industry context</p>
            </div>

            {/* Prerequisites */}
            {aiSuggestions.prerequisites.length > 0 && (
              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm font-bold text-yellow-900 mb-2">Suggested Prerequisites:</p>
                <div className="flex gap-2">
                  {aiSuggestions.prerequisites.map((prereq, idx) => (
                    <span key={idx} className="px-3 py-1 bg-yellow-200 text-yellow-800 rounded-full text-sm font-semibold">
                      {prereq}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Learning Outcomes */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <Target className="text-teal-500" size={24} />
              AI-Generated Learning Outcomes
            </h2>
            <div className="space-y-3">
              {aiSuggestions.learningOutcomes.map((outcome, idx) => (
                <div key={idx} className="flex items-start gap-3 p-3 bg-teal-50 border border-teal-200 rounded-lg">
                  <span className="flex-shrink-0 w-6 h-6 bg-teal-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {idx + 1}
                  </span>
                  <p className="text-sm text-gray-800">{outcome}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Analysis Insights */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Similar Courses at Astana IT */}
            {aiSuggestions.similarCourses.length > 0 && (
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <BookMarked className="text-blue-500" size={20} />
                  Similar Courses in Your Curriculum
                </h3>
                <p className="text-sm text-gray-600 mb-3">
                  These existing courses share topics with "{courseName}"
                </p>
                <div className="space-y-2">
                  {aiSuggestions.similarCourses.map((code, idx) => {
                    const course = courses.find(c => c.code === code);
                    return course ? (
                      <div key={idx} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="font-semibold text-blue-700">{course.code}</p>
                        <p className="text-sm text-gray-700">{course.name}</p>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            )}

            {/* Top Universities Teaching This - Enhanced with Course Names and Syllabuses */}
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Award className="text-yellow-500" size={20} />
                Top Universities Offering Similar Courses
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Leading institutions with similar courses - select a syllabus to use as template
              </p>
              <div className="space-y-3">
                {aiSuggestions.topUniversities.map((item: any, idx: number) => {
                  const isSelected = selectedUniversitySyllabus === `${item.university.id}-${idx}`;
                  return (
                    <div 
                      key={idx}
                      onClick={() => setSelectedUniversitySyllabus(isSelected ? '' : `${item.university.id}-${idx}`)}
                      className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                        isSelected 
                          ? 'border-yellow-500 bg-yellow-50 shadow-md' 
                          : 'border-yellow-200 bg-yellow-50/30 hover:border-yellow-400 hover:bg-yellow-50'
                      }`}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <span className="text-white font-bold text-sm">#{item.university.ranking}</span>
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-gray-900 text-base">{item.university.name}</p>
                          <p className="text-sm text-yellow-700 font-semibold">{item.courseName}</p>
                          <p className="text-xs text-gray-600 mt-1">
                            {item.courseCode} • {item.university.country} • {item.syllabusInfo.credits} credits
                          </p>
                        </div>
                        {isSelected && (
                          <CheckCircle size={24} className="text-yellow-600 flex-shrink-0" />
                        )}
                      </div>

                      {/* Syllabus Preview - Collapsible */}
                      {isSelected && (
                        <div className="mt-3 p-4 bg-white border-2 border-yellow-300 rounded-lg">
                          <div className="flex items-center justify-between mb-3">
                            <p className="font-bold text-gray-800">Syllabus Overview</p>
                            <span className="px-2 py-1 bg-yellow-200 text-yellow-800 rounded text-xs font-bold">
                              {item.syllabusInfo.weeks} weeks
                            </span>
                          </div>
                          <p className="text-sm text-gray-700 mb-3">{item.syllabusInfo.description}</p>
                          <div>
                            <p className="text-xs font-bold text-gray-700 mb-2">
                              Topics Covered ({item.syllabusInfo.topics.length}):
                            </p>
                            <div className="flex flex-wrap gap-1">
                              {item.syllabusInfo.topics.map((topic: string, tidx: number) => (
                                <span key={tidx} className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded text-xs">
                                  {topic}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="mt-3 p-2 bg-yellow-100 rounded">
                            <p className="text-xs font-semibold text-yellow-900 text-center">
                              ✓ This syllabus will be adapted for your course
                            </p>
                          </div>
                        </div>
                      )}

                      {/* Brief Info when not selected */}
                      {!isSelected && (
                        <div className="mt-2 p-2 bg-yellow-100/50 rounded">
                          <p className="text-xs text-gray-700">
                            <strong>{item.syllabusInfo.weeks} weeks</strong> • {item.syllabusInfo.topics.length} topics • Click to view full syllabus
                          </p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
              
              {selectedUniversitySyllabus && (
                <div className="mt-4 p-4 bg-gradient-to-r from-yellow-100 to-amber-100 border-2 border-yellow-400 rounded-lg">
                  <p className="text-sm font-bold text-yellow-900 flex items-center gap-2">
                    <CheckCircle size={16} className="text-yellow-700" />
                    Selected syllabus will be adapted and customized for Astana IT University
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Recommended Textbooks - Expanded */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <BookOpen className="text-green-500" size={24} />
              AI-Recommended Textbooks ({aiSuggestions.recommendedBooks.length} books found)
            </h2>
            <p className="text-gray-600 mb-6">
              Based on analysis of {aiSuggestions.topUniversities.length} top universities and course content matching
            </p>

            {aiSuggestions.recommendedBooks.length > 0 ? (
              <div className="space-y-4">
                {aiSuggestions.recommendedBooks.map((book: typeof books[0], index: number) => {
                  const isSelected = selectedBooks.includes(book.id);
                  const usedInCourses = courses.filter(c => c.textbooks.includes(book.id));
                  
                  return (
                    <div
                      key={book.id}
                      className={`p-6 border-2 rounded-xl transition-all cursor-pointer ${
                        isSelected
                          ? 'border-green-500 bg-green-50 shadow-lg'
                          : 'border-gray-200 hover:border-green-300 hover:shadow-md'
                      }`}
                      onClick={() => {
                        if (isSelected) {
                          setSelectedBooks(selectedBooks.filter((id) => id !== book.id));
                        } else {
                          setSelectedBooks([...selectedBooks, book.id]);
                        }
                      }}
                    >
                      <div className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          {isSelected ? (
                            <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                              <Check size={20} className="text-white" />
                            </div>
                          ) : (
                            <div className="w-8 h-8 border-2 border-gray-300 rounded-full"></div>
                          )}
                        </div>

                        <div className="flex gap-6 flex-1">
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
                                <h3 className="font-bold text-gray-800 text-xl mb-1">{book.title}</h3>
                                <p className="text-gray-600 mb-1">by {book.author}</p>
                                <p className="text-sm text-gray-500">
                                  {book.publisher}, {book.year} • ISBN: {book.isbn}
                                </p>
                              </div>
                              <span className="px-4 py-2 bg-purple-100 text-purple-700 rounded-lg text-sm font-bold flex items-center gap-2">
                                <Sparkles size={16} />
                                Relevance: {Math.max(95 - (index * 10), 75)}%
                              </span>
                            </div>
                            
                            <div className="grid grid-cols-3 gap-3 mb-4">
                              <div className="p-3 bg-gray-50 rounded-lg text-center">
                                <p className="text-2xl font-bold text-gray-800">{book.copies}</p>
                                <p className="text-xs text-gray-600">Available</p>
                              </div>
                              <div className="p-3 bg-gray-50 rounded-lg text-center">
                                <p className="text-2xl font-bold text-gray-800">{usedInCourses.length}</p>
                                <p className="text-xs text-gray-600">Courses</p>
                              </div>
                              <div className="p-3 bg-gray-50 rounded-lg text-center">
                                <p className="text-2xl font-bold text-gray-800">{Math.max(95 - (index * 10), 75)}%</p>
                                <p className="text-xs text-gray-600">Match Score</p>
                              </div>
                            </div>

                            <div className="p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
                              <p className="text-sm text-gray-800">
                                <strong className="text-purple-900">Why recommended:</strong> This textbook is widely used in similar courses
                                at top universities including {aiSuggestions.topUniversities.slice(0, 2).map(u => u.university.name).join(' and ')}. 
                                It comprehensively covers the essential topics for {courseName} and is immediately available in your library.
                              </p>
                            </div>

                            {usedInCourses.length > 0 && (
                              <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                                <p className="text-xs font-semibold text-blue-900 mb-1">
                                  Already used in {usedInCourses.length} course(s) at Astana IT:
                                </p>
                                <p className="text-xs text-blue-800">
                                  {usedInCourses.map(c => c.code).join(', ')}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <p>No matching textbooks found in library.</p>
              </div>
            )}
          </div>

          {/* Course Preview */}
          {selectedBooks.length > 0 && (
            <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl shadow-xl p-8 text-white">
              <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp size={28} />
                Course Preview
              </h2>
              <p className="text-blue-100 mb-6">
                Here's what your automatically created course will look like:
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold">{editableFields.courseCode}</p>
                  <p className="text-sm text-blue-100 mt-1">Course Code</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold">{editableFields.students}</p>
                  <p className="text-sm text-blue-100 mt-1">Est. Students</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold">{selectedBooks.length}</p>
                  <p className="text-sm text-blue-100 mt-1">Textbooks</p>
                </div>
                <div className="bg-white/10 backdrop-blur rounded-lg p-4 text-center">
                  <p className="text-3xl font-bold uppercase">{aiSuggestions.level.substring(0, 4)}</p>
                  <p className="text-sm text-blue-100 mt-1">Level</p>
                </div>
              </div>

              <div className="bg-white/10 backdrop-blur rounded-lg p-5">
                <p className="font-bold mb-2">Selected Textbooks:</p>
                <div className="space-y-2">
                  {selectedBooks.map((bookId) => {
                    const book = books.find(b => b.id === bookId);
                    return book ? (
                      <div key={bookId} className="flex items-center gap-2">
                        <Check size={16} className="text-green-300" />
                        <span className="text-sm">{book.title}</span>
                      </div>
                    ) : null;
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Create Button */}
          <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setAnalyzed(false);
                  setCourseName('');
                  setSelectedBooks([]);
                }}
                className="flex-1 px-6 py-4 border-2 border-gray-300 text-gray-700 rounded-xl font-semibold hover:bg-gray-50 transition-colors text-lg"
              >
                Start Over
              </button>
              <button
                onClick={handleCreate}
                disabled={selectedBooks.length === 0}
                className={`flex-1 px-6 py-4 rounded-xl font-semibold transition-all shadow-lg text-lg ${
                  selectedBooks.length === 0
                    ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    : 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 hover:shadow-xl'
                }`}
              >
                <div className="flex items-center justify-center gap-2">
                  <Check size={24} />
                  Create Course: {courseName}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AutomaticCourseCreation;
