import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, Sparkles } from 'lucide-react';

const NewSyllabus = () => {
  const navigate = useNavigate();
  const [creationMethod, setCreationMethod] = useState<'manual' | 'upload'>('manual');
  const [uploading, setUploading] = useState(false);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    weeks: 14,
    level: 'undergraduate',
    topics: [''],
    learningOutcomes: [''],
    assessmentMethods: [''],
  });

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setUploading(true);
      setTimeout(() => {
        setFormData({
          ...formData,
          name: 'Introduction to Computer Science',
          description: 'A comprehensive introduction to computer science fundamentals',
          topics: [
            'Introduction to Computing',
            'Programming Basics',
            'Data Structures',
            'Algorithms',
            'Software Engineering',
          ],
          learningOutcomes: [
            'Understand fundamental programming concepts',
            'Implement basic data structures',
            'Analyze algorithm complexity',
          ],
        });
        setUploading(false);
      }, 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Syllabus creation functionality would be implemented here');
    navigate('/courses/new');
  };

  const addField = (field: 'topics' | 'learningOutcomes' | 'assessmentMethods') => {
    setFormData({
      ...formData,
      [field]: [...formData[field], ''],
    });
  };

  const updateField = (field: 'topics' | 'learningOutcomes' | 'assessmentMethods', index: number, value: string) => {
    const newArray = [...formData[field]];
    newArray[index] = value;
    setFormData({
      ...formData,
      [field]: newArray,
    });
  };

  const removeField = (field: 'topics' | 'learningOutcomes' | 'assessmentMethods', index: number) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_, i) => i !== index),
    });
  };

  return (
    <div className="p-8 max-w-4xl">
      <button
        onClick={() => navigate('/courses/new')}
        className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6 font-medium"
      >
        <ArrowLeft size={20} />
        Back to Course Creation
      </button>

      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Create New Syllabus</h1>
        <p className="text-gray-600 mt-2">Create a syllabus manually or upload a PDF for auto-completion</p>
      </div>

      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100 mb-6">
        <div className="flex gap-4">
          <button
            onClick={() => setCreationMethod('manual')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              creationMethod === 'manual'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Manual Entry
          </button>
          <button
            onClick={() => setCreationMethod('upload')}
            className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all ${
              creationMethod === 'upload'
                ? 'bg-blue-600 text-white shadow-lg'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Upload PDF
          </button>
        </div>
      </div>

      {creationMethod === 'upload' && (
        <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 mb-6">
          <div className="text-center">
            <Upload className="mx-auto mb-4 text-gray-400" size={48} />
            <h3 className="text-lg font-bold text-gray-800 mb-2">Upload Syllabus PDF</h3>
            <p className="text-gray-600 mb-6">
              Our AI will automatically extract and structure the content
            </p>
            <label className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg font-semibold hover:from-purple-600 hover:to-purple-700 transition-all shadow-lg hover:shadow-xl cursor-pointer">
              <Sparkles size={20} />
              Choose PDF File
              <input
                type="file"
                accept=".pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
            {uploading && (
              <div className="mt-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
                <p className="text-sm text-gray-600 mt-2">Processing PDF...</p>
              </div>
            )}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Syllabus Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="e.g., Introduction to Programming Syllabus"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description *
            </label>
            <textarea
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Brief description of the syllabus"
              rows={3}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Course Length (weeks)
              </label>
              <input
                type="number"
                value={formData.weeks}
                onChange={(e) => setFormData({ ...formData, weeks: parseInt(e.target.value) })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Level
              </label>
              <select
                value={formData.level}
                onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option>undergraduate</option>
                <option>graduate</option>
                <option>phd</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Topics Covered
            </label>
            {formData.topics.map((topic, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => updateField('topics', index, e.target.value)}
                  placeholder={`Topic ${index + 1}`}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {formData.topics.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeField('topics', index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addField('topics')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              + Add Topic
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Learning Outcomes
            </label>
            {formData.learningOutcomes.map((outcome, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={outcome}
                  onChange={(e) => updateField('learningOutcomes', index, e.target.value)}
                  placeholder={`Learning outcome ${index + 1}`}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                {formData.learningOutcomes.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeField('learningOutcomes', index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={() => addField('learningOutcomes')}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              + Add Learning Outcome
            </button>
          </div>

          <div className="pt-6 border-t border-gray-200 flex gap-4">
            <button
              type="button"
              onClick={() => navigate('/courses/new')}
              className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg font-semibold hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl"
            >
              Create Syllabus
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default NewSyllabus;

