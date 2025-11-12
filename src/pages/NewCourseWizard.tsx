import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Check, BookOpen, Users, GraduationCap, BookMarked, Sparkles, Award } from 'lucide-react';
import { teachers, books, syllabuses, courses } from '../mockData';

const NewCourseWizard = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const [formData, setFormData] = useState({
    // Step 1: Basic Info
    code: '',
    name: '',
    semester: 'Fall 2024',
    teacherId: '',
    
    // Step 2: Course Details
    students: 0,
    weeks: 15,
    level: 'undergraduate',
    description: '',
    
    // Step 3: Syllabus
    syllabusOption: 'existing' as 'existing' | 'new' | 'none',
    syllabusId: '',
    
    // Step 4: Textbooks
    textbooks: [] as string[],
  });

  const steps = [
    { number: 1, title: 'Basic Information', icon: GraduationCap },
    { number: 2, title: 'Course Details', icon: Users },
    { number: 3, title: 'Syllabus', icon: BookMarked },
    { number: 4, title: 'Textbooks', icon: BookOpen },
  ];

  const canProceed = () => {
    switch (currentStep) {
      case 1:
        return formData.code && formData.name && formData.teacherId;
      case 2:
        return formData.students > 0 && formData.description;
      case 3:
        return formData.syllabusOption === 'none' || 
               (formData.syllabusOption === 'existing' && formData.syllabusId) ||
               formData.syllabusOption === 'new';
      case 4:
        return true; // Textbooks are optional
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    alert(`Course created successfully!\n\nCode: ${formData.code}\nName: ${formData.name}\nTextbooks: ${formData.textbooks.length}`);
    navigate('/courses');
  };

  // Recommend books based on course name
  const recommendedBooks = books.filter(book => {
    const courseKeywords = formData.name.toLowerCase().split(' ');
    const bookKeywords = (book.title + ' ' + book.author).toLowerCase();
    
    const relevanceScore = courseKeywords.filter(keyword => 
      keyword.length > 3 && bookKeywords.includes(keyword)
    ).length;
    
    return relevanceScore > 0 && !formData.textbooks.includes(book.id);
  }).slice(0, 4);

  // Get popular books (used in many courses)
  const popularBooks = books
    .map(book => ({
      book,
      usageCount: courses.filter(c => c.textbooks.includes(book.id)).length
    }))
    .filter(item => !formData.textbooks.includes(item.book.id))
    .sort((a, b) => b.usageCount - a.usageCount)
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => navigate('/courses')}
          className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
        >
          <ArrowLeft size={20} />
          Back to Courses
        </button>

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">Create New Course</h1>
          <p className="text-gray-600 mt-2">Step-by-step course setup for Astana IT University</p>
        </div>

        {/* Progress Steps */}
        <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => {
              const Icon = step.icon;
              const isCompleted = step.number < currentStep;
              const isCurrent = step.number === currentStep;
              
              return (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center flex-1">
                    <div className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      isCompleted ? 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg' :
                      isCurrent ? 'bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg' :
                      'bg-gray-200'
                    }`}>
                      {isCompleted ? (
                        <Check size={32} className="text-white" />
                      ) : (
                        <Icon size={32} className={isCurrent ? 'text-white' : 'text-gray-400'} />
                      )}
                    </div>
                    <p className={`mt-3 text-sm font-semibold ${
                      isCurrent ? 'text-blue-600' : isCompleted ? 'text-green-600' : 'text-gray-400'
                    }`}>
                      Step {step.number}
                    </p>
                    <p className={`text-xs ${
                      isCurrent ? 'text-gray-800 font-semibold' : 'text-gray-500'
                    }`}>
                      {step.title}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 transition-all ${
                      isCompleted ? 'bg-green-500' : 'bg-gray-200'
                    }`}></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Step Content */}
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-6">
          {/* Step 1: Basic Information */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <GraduationCap className="text-blue-500" size={28} />
                  Basic Course Information
                </h2>
                <p className="text-gray-600">Enter the fundamental details of your course</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Course Code *
                  </label>
                  <input
                    type="text"
                    value={formData.code}
                    onChange={(e) => setFormData({ ...formData, code: e.target.value })}
                    placeholder="e.g., CS405"
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-2">Unique identifier for the course</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Semester *
                  </label>
                  <select
                    value={formData.semester}
                    onChange={(e) => setFormData({ ...formData, semester: e.target.value })}
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  >
                    <option>Fall 2024</option>
                    <option>Spring 2025</option>
                    <option>Summer 2025</option>
                    <option>Fall 2025</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-2">When the course will be offered</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Course Name *
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Advanced Machine Learning"
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-gray-500 mt-2">Full descriptive name of the course</p>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Assigned Instructor *
                </label>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {teachers.map((teacher) => (
                    <div
                      key={teacher.id}
                      onClick={() => setFormData({ ...formData, teacherId: teacher.id })}
                      className={`flex items-center gap-3 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                        formData.teacherId === teacher.id
                          ? 'border-blue-500 bg-blue-50 shadow-md'
                          : 'border-gray-200 hover:border-blue-300 hover:bg-gray-50'
                      }`}
                    >
                      <img
                        src={teacher.imageUrl}
                        alt={teacher.name}
                        className="w-14 h-14 rounded-full object-cover"
                      />
                      <div className="flex-1">
                        <p className="font-bold text-gray-800">{teacher.name}</p>
                        <p className="text-xs text-gray-600">{teacher.department}</p>
                        <p className="text-xs text-gray-500">{teacher.courses.length} courses</p>
                      </div>
                      {formData.teacherId === teacher.id && (
                        <Check size={24} className="text-blue-600" />
                      )}
                    </div>
                  ))}
                </div>
                <p className="text-xs text-gray-500 mt-2">Select the faculty member who will teach this course</p>
              </div>
            </div>
          )}

          {/* Step 2: Course Details */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <Users className="text-purple-500" size={28} />
                  Course Details
                </h2>
                <p className="text-gray-600">Define the scope and characteristics of your course</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Expected Students *
                  </label>
                  <input
                    type="number"
                    value={formData.students || ''}
                    onChange={(e) => setFormData({ ...formData, students: parseInt(e.target.value) || 0 })}
                    placeholder="0"
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-2">Anticipated enrollment</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Duration (weeks)
                  </label>
                  <input
                    type="number"
                    value={formData.weeks}
                    onChange={(e) => setFormData({ ...formData, weeks: parseInt(e.target.value) || 15 })}
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  />
                  <p className="text-xs text-gray-500 mt-2">Course length in weeks</p>
                </div>

                <div>
                  <label className="block text-sm font-bold text-gray-700 mb-3">
                    Course Level
                  </label>
                  <select
                    value={formData.level}
                    onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                    className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                  >
                    <option value="undergraduate">Undergraduate</option>
                    <option value="graduate">Graduate</option>
                    <option value="phd">PhD</option>
                  </select>
                  <p className="text-xs text-gray-500 mt-2">Academic level</p>
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-gray-700 mb-3">
                  Course Description *
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Provide a comprehensive description of the course, including learning objectives, key topics, and outcomes..."
                  rows={6}
                  className="w-full px-4 py-3 text-lg border-2 border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
                />
                <p className="text-xs text-gray-500 mt-2">Detailed overview of course content and objectives</p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-6">
                <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-center">
                  <p className="text-3xl font-bold text-blue-600">{formData.students || 0}</p>
                  <p className="text-sm text-gray-600 mt-1">Students</p>
                </div>
                <div className="p-4 bg-purple-50 border border-purple-200 rounded-xl text-center">
                  <p className="text-3xl font-bold text-purple-600">{formData.weeks}</p>
                  <p className="text-sm text-gray-600 mt-1">Weeks</p>
                </div>
                <div className="p-4 bg-green-50 border border-green-200 rounded-xl text-center">
                  <p className="text-3xl font-bold text-green-600 uppercase">{formData.level.substring(0, 4)}</p>
                  <p className="text-sm text-gray-600 mt-1">Level</p>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Syllabus */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <BookMarked className="text-indigo-500" size={28} />
                  Course Syllabus
                </h2>
                <p className="text-gray-600">Choose how to structure your course curriculum</p>
              </div>

              <div className="space-y-4">
                {/* Option 1: Use Existing */}
                <div
                  onClick={() => setFormData({ ...formData, syllabusOption: 'existing' })}
                  className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                    formData.syllabusOption === 'existing'
                      ? 'border-indigo-500 bg-indigo-50 shadow-md'
                      : 'border-gray-200 hover:border-indigo-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        formData.syllabusOption === 'existing'
                          ? 'border-indigo-500 bg-indigo-500'
                          : 'border-gray-300'
                      }`}>
                        {formData.syllabusOption === 'existing' && (
                          <Check size={16} className="text-white" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">Use Existing Syllabus</h3>
                    </div>
                    <span className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-xs font-bold">
                      Fastest
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 ml-9">
                    Select from {syllabuses.length} pre-built syllabuses in our library
                  </p>
                  {formData.syllabusOption === 'existing' && (
                    <select
                      value={formData.syllabusId}
                      onChange={(e) => setFormData({ ...formData, syllabusId: e.target.value })}
                      className="ml-9 w-full px-4 py-3 border-2 border-indigo-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="">Select a syllabus...</option>
                      {syllabuses.map((syllabus) => (
                        <option key={syllabus.id} value={syllabus.id}>
                          {syllabus.name} ({syllabus.weeks} weeks, {syllabus.topics.length} topics)
                        </option>
                      ))}
                    </select>
                  )}
                </div>

                {/* Option 2: Create New */}
                <div
                  onClick={() => setFormData({ ...formData, syllabusOption: 'new' })}
                  className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                    formData.syllabusOption === 'new'
                      ? 'border-purple-500 bg-purple-50 shadow-md'
                      : 'border-gray-200 hover:border-purple-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        formData.syllabusOption === 'new'
                          ? 'border-purple-500 bg-purple-500'
                          : 'border-gray-300'
                      }`}>
                        {formData.syllabusOption === 'new' && (
                          <Check size={16} className="text-white" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">Create New Syllabus</h3>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-xs font-bold">
                      Custom
                    </span>
                  </div>
                  <p className="text-sm text-gray-600 mb-4 ml-9">
                    Design a custom syllabus manually or upload PDF for auto-completion
                  </p>
                  {formData.syllabusOption === 'new' && (
                    <button
                      onClick={() => navigate('/courses/new-syllabus')}
                      className="ml-9 px-4 py-2 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                    >
                      Go to Syllabus Creator
                    </button>
                  )}
                </div>

                {/* Option 3: No Syllabus */}
                <div
                  onClick={() => setFormData({ ...formData, syllabusOption: 'none' })}
                  className={`p-6 border-2 rounded-xl cursor-pointer transition-all ${
                    formData.syllabusOption === 'none'
                      ? 'border-gray-400 bg-gray-50 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        formData.syllabusOption === 'none'
                          ? 'border-gray-500 bg-gray-500'
                          : 'border-gray-300'
                      }`}>
                        {formData.syllabusOption === 'none' && (
                          <Check size={16} className="text-white" />
                        )}
                      </div>
                      <h3 className="text-lg font-bold text-gray-800">Skip for Now</h3>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600 ml-9">
                    Create course without syllabus (can be added later)
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Step 4: Textbooks */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-2 flex items-center gap-2">
                  <BookOpen className="text-green-500" size={28} />
                  Select Textbooks
                </h2>
                <p className="text-gray-600">Choose textbooks to support your course curriculum</p>
              </div>

              {/* Selected Textbooks */}
              {formData.textbooks.length > 0 && (
                <div className="p-4 bg-green-50 border-2 border-green-300 rounded-xl">
                  <h3 className="font-bold text-green-900 mb-3">
                    ✓ {formData.textbooks.length} Textbook(s) Selected
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {formData.textbooks.map((bookId) => {
                      const book = books.find(b => b.id === bookId);
                      return book ? (
                        <div key={bookId} className="flex items-center gap-2 px-3 py-2 bg-white rounded-lg border border-green-200">
                          <span className="text-sm font-semibold text-gray-800">{book.title.substring(0, 30)}...</span>
                          <button
                            onClick={() => setFormData({
                              ...formData,
                              textbooks: formData.textbooks.filter(id => id !== bookId)
                            })}
                            className="text-red-600 hover:text-red-700"
                          >
                            ×
                          </button>
                        </div>
                      ) : null;
                    })}
                  </div>
                </div>
              )}

              {/* Recommended Textbooks */}
              {recommendedBooks.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="text-purple-500" size={24} />
                    <h3 className="text-lg font-bold text-gray-800">Recommended for "{formData.name}"</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {recommendedBooks.map((book) => {
                      const isSelected = formData.textbooks.includes(book.id);
                      return (
                        <div
                          key={book.id}
                          onClick={() => {
                            if (isSelected) {
                              setFormData({
                                ...formData,
                                textbooks: formData.textbooks.filter(id => id !== book.id)
                              });
                            } else {
                              setFormData({
                                ...formData,
                                textbooks: [...formData.textbooks, book.id]
                              });
                            }
                          }}
                          className={`flex gap-3 p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? 'border-purple-500 bg-purple-50 shadow-md'
                              : 'border-purple-200 hover:border-purple-400 hover:bg-purple-50'
                          }`}
                        >
                          <img
                            src={book.imageUrl}
                            alt={book.title}
                            className="w-16 h-24 rounded object-cover"
                          />
                          <div className="flex-1">
                            <p className="font-bold text-gray-800 text-sm">{book.title}</p>
                            <p className="text-xs text-gray-600 mt-1">{book.author}</p>
                            <p className="text-xs text-gray-500 mt-1">📦 {book.copies} copies</p>
                            <div className="flex items-center gap-1 mt-2">
                              <Sparkles size={12} className="text-purple-500" />
                              <span className="text-xs font-semibold text-purple-700">AI Recommended</span>
                            </div>
                          </div>
                          {isSelected && (
                            <Check size={24} className="text-purple-600 flex-shrink-0" />
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Popular Textbooks */}
              {popularBooks.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Award className="text-yellow-500" size={24} />
                    <h3 className="text-lg font-bold text-gray-800">Popular Textbooks from Library</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {popularBooks.map((item) => {
                      const isSelected = formData.textbooks.includes(item.book.id);
                      return (
                        <div
                          key={item.book.id}
                          onClick={() => {
                            if (isSelected) {
                              setFormData({
                                ...formData,
                                textbooks: formData.textbooks.filter(id => id !== item.book.id)
                              });
                            } else {
                              setFormData({
                                ...formData,
                                textbooks: [...formData.textbooks, item.book.id]
                              });
                            }
                          }}
                          className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            isSelected
                              ? 'border-yellow-500 bg-yellow-50 shadow-md'
                              : 'border-gray-200 hover:border-yellow-300 hover:bg-yellow-50'
                          }`}
                        >
                          <div className="flex flex-col items-center text-center">
                            <img
                              src={item.book.imageUrl}
                              alt={item.book.title}
                              className="w-20 h-28 rounded object-cover mb-3"
                            />
                            <p className="font-bold text-gray-800 text-sm mb-1">{item.book.title.substring(0, 30)}...</p>
                            <p className="text-xs text-gray-600 mb-2">{item.book.author}</p>
                            <div className="flex items-center gap-1 px-2 py-1 bg-yellow-100 rounded-lg">
                              <Award size={12} className="text-yellow-600" />
                              <span className="text-xs font-semibold text-yellow-700">
                                Used in {item.usageCount} courses
                              </span>
                            </div>
                            {isSelected && (
                              <Check size={20} className="text-yellow-600 mt-2" />
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* All Books */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4">All Available Textbooks</h3>
                <div className="max-h-64 overflow-y-auto border border-gray-200 rounded-xl p-3">
                  <div className="space-y-2">
                    {books.map((book) => {
                      const isSelected = formData.textbooks.includes(book.id);
                      return (
                        <label
                          key={book.id}
                          className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                            isSelected ? 'bg-blue-50' : 'hover:bg-gray-50'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={(e) => {
                              if (e.target.checked) {
                                setFormData({
                                  ...formData,
                                  textbooks: [...formData.textbooks, book.id]
                                });
                              } else {
                                setFormData({
                                  ...formData,
                                  textbooks: formData.textbooks.filter(id => id !== book.id)
                                });
                              }
                            }}
                            className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                          />
                          <div className="flex-1">
                            <p className="text-sm font-semibold text-gray-800">{book.title}</p>
                            <p className="text-xs text-gray-600">{book.author} • {book.copies} copies</p>
                          </div>
                        </label>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-between">
          <button
            onClick={handlePrevious}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all ${
              currentStep === 1
                ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                : 'bg-white border-2 border-gray-300 text-gray-700 hover:bg-gray-50 shadow-md'
            }`}
          >
            <ArrowLeft size={20} />
            Previous
          </button>

          <div className="text-center">
            <p className="text-sm text-gray-600">
              Step {currentStep} of {totalSteps}
            </p>
            {!canProceed() && currentStep < totalSteps && (
              <p className="text-xs text-red-600 mt-1">Please complete required fields</p>
            )}
          </div>

          {currentStep < totalSteps ? (
            <button
              onClick={handleNext}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg ${
                canProceed()
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white hover:from-blue-600 hover:to-purple-700'
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              Next
              <ArrowRight size={20} />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-8 py-3 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-xl font-semibold hover:from-green-600 hover:to-green-700 transition-all shadow-lg"
            >
              <Check size={20} />
              Create Course
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewCourseWizard;

