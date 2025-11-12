import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import Library from './pages/Library';
import BookRecommendations from './pages/BookRecommendations';
import BookDetail from './pages/BookDetail';
import SyllabusGeneration from './pages/SyllabusGeneration';
import Courses from './pages/Courses';
import CourseDetail from './pages/CourseDetail';
import NewCourse from './pages/NewCourse';
import NewCourseWizard from './pages/NewCourseWizard';
import NewSyllabus from './pages/NewSyllabus';
import AutomaticCourseCreation from './pages/AutomaticCourseCreation';
import Teachers from './pages/Teachers';

function App() {
  return (
    <Router>
      <div className="flex min-h-screen bg-gray-50">
        <Sidebar />
        <div className="flex-1 ml-64">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/library" element={<Library />} />
            <Route path="/library/recommendations" element={<BookRecommendations />} />
            <Route path="/library/book/:id" element={<BookDetail />} />
            <Route path="/library/book/:id/generate-syllabus" element={<SyllabusGeneration />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/courses/new" element={<NewCourseWizard />} />
            <Route path="/courses/new-old" element={<NewCourse />} />
            <Route path="/courses/new-syllabus" element={<NewSyllabus />} />
            <Route path="/courses/automatic" element={<AutomaticCourseCreation />} />
            <Route path="/teachers" element={<Teachers />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;

