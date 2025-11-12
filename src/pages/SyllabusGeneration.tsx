import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Check } from 'lucide-react';
import { books } from '../mockData';

const SyllabusGeneration = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const book = books.find(b => b.id === id);

  const [config, setConfig] = useState({
    standard: 'ABET',
    weeks: 14,
    hoursPerWeek: 3,
    level: 'undergraduate',
    prerequisites: '',
    focusAreas: [] as string[],
  });

  const [generating, setGenerating] = useState(false);
  const [generated, setGenerated] = useState(false);

  const standards = ['ABET', 'ACM', 'IEEE', 'Custom'];
  const levels = ['undergraduate', 'graduate', 'phd'];
  const focusOptions = [
    'Theory',
    'Practical Applications',
    'Hands-on Labs',
    'Case Studies',
    'Research Projects',
  ];

  const handleGenerate = () => {
    setGenerating(true);
    setTimeout(() => {
      setGenerating(false);
      setGenerated(true);
    }, 2000);
  };

  if (!book) {
    return <div className="p-8">Book not found</div>;
  }

  return (
    <div className="p-8 max-w-4xl">
      <button
        onClick={() => navigate(`/library/book/${id}`)}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Book
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Generate Syllabus</h1>
        <p className="text-gray-600">
          AI-powered syllabus generation from: <span className="font-semibold">{book.title}</span>
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-6">
        <h2 className="text-xl font-bold text-gray-800 mb-6">Configuration</h2>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Accreditation Standard
            </label>
            <select
              value={config.standard}
              onChange={(e) => setConfig({ ...config, standard: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {standards.map((std) => (
                <option key={std} value={std}>{std}</option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Course Length (weeks)
              </label>
              <input
                type="number"
                value={config.weeks}
                onChange={(e) => setConfig({ ...config, weeks: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Hours per Week
              </label>
              <input
                type="number"
                value={config.hoursPerWeek}
                onChange={(e) => setConfig({ ...config, hoursPerWeek: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Course Level
            </label>
            <select
              value={config.level}
              onChange={(e) => setConfig({ ...config, level: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {levels.map((level) => (
                <option key={level} value={level}>
                  {level.charAt(0).toUpperCase() + level.slice(1)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Prerequisites (optional)
            </label>
            <textarea
              value={config.prerequisites}
              onChange={(e) => setConfig({ ...config, prerequisites: e.target.value })}
              placeholder="e.g., CS101, CS102"
              rows={2}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-3">
              Focus Areas
            </label>
            <div className="grid grid-cols-2 gap-3">
              {focusOptions.map((option) => (
                <label key={option} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={config.focusAreas.includes(option)}
                    onChange={(e) => {
                      if (e.target.checked) {
                        setConfig({ ...config, focusAreas: [...config.focusAreas, option] });
                      } else {
                        setConfig({
                          ...config,
                          focusAreas: config.focusAreas.filter((a) => a !== option),
                        });
                      }
                    }}
                    className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                  />
                  <span className="text-sm text-gray-700">{option}</span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-gray-200">
          <button
            onClick={handleGenerate}
            disabled={generating || generated}
            className={`flex items-center justify-center gap-2 w-full px-6 py-3 rounded-lg font-semibold transition-all shadow-lg ${
              generated
                ? 'bg-green-500 text-white'
                : generating
                ? 'bg-gray-400 text-white cursor-not-allowed'
                : 'bg-gradient-to-r from-purple-500 to-purple-600 text-white hover:from-purple-600 hover:to-purple-700 hover:shadow-xl'
            }`}
          >
            {generated ? (
              <>
                <Check size={20} />
                Syllabus Generated Successfully!
              </>
            ) : generating ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                Generating...
              </>
            ) : (
              <>
                <Sparkles size={20} />
                Generate Syllabus
              </>
            )}
          </button>
        </div>
      </div>

      {generated && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-6">
          <h3 className="font-bold text-green-900 mb-2">Success!</h3>
          <p className="text-green-800">
            Your syllabus has been generated and is ready for review. You can now use it to create a
            new course or modify it according to your needs.
          </p>
        </div>
      )}
    </div>
  );
};

export default SyllabusGeneration;

