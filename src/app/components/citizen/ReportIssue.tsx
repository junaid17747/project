import { useState } from 'react';
import { Upload, MapPin, AlertTriangle, CheckCircle } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';

export function ReportIssue() {
  const { addIssue } = useIssues();
  const { effectiveTheme } = useTheme();
  const { userProfile } = useUser();
  const isDark = effectiveTheme === 'dark';

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    urgency: '',
    images: [] as File[],
  });
  const [showSuccess, setShowSuccess] = useState(false);

  const categories = ['Food', 'Health', 'Infrastructure', 'Disaster', 'Others'];
  const urgencyLevels = ['Low', 'Medium', 'High'];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({ ...formData, images: Array.from(e.target.files) });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Convert images to base64 URLs
    const imageUrls: string[] = [];
    for (const file of formData.images) {
      const reader = new FileReader();
      const url = await new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      imageUrls.push(url);
    }

    // Add issue to context
    addIssue({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location,
      urgency: formData.urgency,
      images: imageUrls,
    }, userProfile.fullName);

    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({
        title: '',
        description: '',
        category: '',
        location: '',
        urgency: '',
        images: [],
      });
    }, 3000);
  };

  const detectLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: `${position.coords.latitude}, ${position.coords.longitude}`,
          });
        },
        () => {
          alert('Unable to detect location. Please enter manually.');
        }
      );
    }
  };

  const isFormValid = () => {
    return (
      formData.title.trim() !== '' &&
      formData.description.trim() !== '' &&
      formData.category !== '' &&
      formData.location.trim() !== '' &&
      formData.urgency !== ''
    );
  };

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-8 text-center`}>
          <div className="flex justify-center mb-4">
            <div className="bg-green-100 p-4 rounded-full">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
          </div>
          <h2 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Issue Reported Successfully!</h2>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6`}>
            Your issue has been submitted. Our team will review it shortly and assign it to the nearest NGO or volunteer.
          </p>
          <button
            onClick={() => setShowSuccess(false)}
            className="px-6 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors"
          >
            Report Another Issue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-6">
        <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Report an Issue</h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Help your community by reporting issues that need attention</p>
      </div>

      <form onSubmit={handleSubmit} className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6 space-y-6`}>
        {/* Issue Title */}
        <div>
          <label className={`block text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Issue Title *</label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200' : 'border-gray-300 bg-white text-gray-900'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all`}
            placeholder="Brief description of the issue"
          />
        </div>

        {/* Description */}
        <div>
          <label className={`block text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Description *</label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={5}
            className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200' : 'border-gray-300 bg-white text-gray-900'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all resize-none`}
            placeholder="Provide detailed information about the issue"
          />
        </div>

        {/* Category */}
        <div>
          <label className={`block text-sm ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>Category *</label>
          <select
            required
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200' : 'border-gray-300 bg-white text-gray-900'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all`}
          >
            <option value="">Select category</option>
            {categories.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Location */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Location *</label>
          <div className="flex gap-3">
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all"
              placeholder="Enter location or use auto-detect"
            />
            <button
              type="button"
              onClick={detectLocation}
              className="flex items-center gap-2 px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap"
            >
              <MapPin className="w-5 h-5" />
              Auto-detect
            </button>
          </div>
        </div>

        {/* Urgency Level */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Urgency Level *</label>
          <div className="grid grid-cols-3 gap-3">
            {urgencyLevels.map((level) => (
              <button
                key={level}
                type="button"
                onClick={() => setFormData({ ...formData, urgency: level })}
                className={`py-3 px-4 rounded-lg border transition-all ${
                  formData.urgency === level
                    ? 'border-[#3B82F6] bg-blue-50 text-[#3B82F6]'
                    : 'border-gray-300 text-gray-700 hover:border-[#3B82F6]'
                }`}
              >
                {level}
              </button>
            ))}
          </div>
        </div>

        {/* Upload Images */}
        <div>
          <label className="block text-sm text-gray-700 mb-2">Upload Images (Optional)</label>
          <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#3B82F6] transition-colors">
            <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
            <p className="text-sm text-gray-600 mb-2">Drag and drop images here, or click to browse</p>
            <input
              type="file"
              multiple
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
              id="file-upload"
            />
            <label
              htmlFor="file-upload"
              className="inline-block px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors cursor-pointer"
            >
              Choose Files
            </label>
          </div>
          {formData.images.length > 0 && (
            <div className="mt-3 space-y-1">
              {formData.images.map((file, index) => (
                <p key={index} className="text-sm text-green-600">✓ {file.name}</p>
              ))}
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="flex gap-3 pt-4">
          <button
            type="submit"
            disabled={!isFormValid()}
            className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors disabled:bg-gray-300 disabled:cursor-not-allowed"
          >
            <AlertTriangle className="w-5 h-5" />
            Report Issue
          </button>
        </div>
      </form>
    </div>
  );
}
