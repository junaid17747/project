import { useState } from 'react';
import { Upload, MapPin, AlertTriangle, CheckCircle, Camera, Navigation } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { toast } from 'sonner';

export function ReportIssueVolunteer() {
  const { addIssue } = useIssues();
  const { effectiveTheme } = useTheme();
  const { t } = useLanguage();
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
  const [isDetectingLocation, setIsDetectingLocation] = useState(false);

  const categories = ['Food', 'Health', 'Infrastructure', 'Disaster', 'Safety', 'Others'];
  const urgencyLevels = [
    { value: 'Low', color: 'border-green-400 bg-green-50 text-green-700', icon: '🟢' },
    { value: 'Medium', color: 'border-yellow-400 bg-yellow-50 text-yellow-700', icon: '🟡' },
    { value: 'High', color: 'border-red-400 bg-red-50 text-red-700', icon: '🔴' },
  ];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      setFormData({ ...formData, images: [...formData.images, ...newFiles] });
    }
  };

  const removeImage = (idx: number) => {
    setFormData({ ...formData, images: formData.images.filter((_, i) => i !== idx) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const imageUrls: string[] = [];
    for (const file of formData.images) {
      const reader = new FileReader();
      const url = await new Promise<string>((resolve) => {
        reader.onloadend = () => resolve(reader.result as string);
        reader.readAsDataURL(file);
      });
      imageUrls.push(url);
    }

    addIssue({
      title: formData.title,
      description: formData.description,
      category: formData.category,
      location: formData.location,
      urgency: formData.urgency,
      images: imageUrls,
      reportedTime: 'just now',
      distance: '0.1 km',
    }, 'Volunteer User');

    toast.success('🎉 Issue reported! You earned +10 points for community awareness.');
    setShowSuccess(true);
    setTimeout(() => {
      setShowSuccess(false);
      setFormData({ title: '', description: '', category: '', location: '', urgency: '', images: [] });
    }, 4000);
  };

  const detectLocation = () => {
    setIsDetectingLocation(true);
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            location: `${position.coords.latitude.toFixed(4)}, ${position.coords.longitude.toFixed(4)}`,
          });
          setIsDetectingLocation(false);
          toast.success('📍 Location detected!');
        },
        () => {
          setFormData({ ...formData, location: 'Downtown District, Sector 5' });
          setIsDetectingLocation(false);
          toast.info('Using demo location');
        }
      );
    } else {
      setFormData({ ...formData, location: 'Downtown District, Sector 5' });
      setIsDetectingLocation(false);
    }
  };

  const isFormValid = () =>
    formData.title.trim() !== '' &&
    formData.description.trim() !== '' &&
    formData.category !== '' &&
    formData.location.trim() !== '' &&
    formData.urgency !== '';

  if (showSuccess) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border p-10 text-center`}>
          <div className="relative inline-block mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <CheckCircle className="w-10 h-10 text-green-600" />
            </div>
            <div className="absolute -top-1 -right-1 w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center text-sm">
              ⭐
            </div>
          </div>
          <h2 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Issue Reported!</h2>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
            Great job! Your issue has been submitted and will be reviewed by the NGO shortly.
          </p>
          <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${isDark ? 'bg-yellow-900/30 text-yellow-300' : 'bg-yellow-50 text-yellow-700'} mb-6`}>
            <span>🏆</span>
            <span>+10 Community Points Earned!</span>
          </div>
          <div>
            <button
              onClick={() => setShowSuccess(false)}
              className="px-6 py-3 bg-[#3B82F6] text-white rounded-xl hover:bg-[#2563EB] transition-colors"
            >
              Report Another Issue
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-red-600 rounded-xl flex items-center justify-center">
            <Camera className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{t('reportNewIssue')}</h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Spotted a problem while on duty? Report it instantly!
            </p>
          </div>
        </div>

        {/* Volunteer badge */}
        <div className={`mt-3 flex items-center gap-2 px-4 py-2 rounded-xl text-sm ${isDark ? 'bg-orange-900/20 border border-orange-800/30 text-orange-300' : 'bg-orange-50 border border-orange-100 text-orange-700'} w-fit`}>
          <span>👷</span>
          <span className="font-medium">Reporting as Volunteer</span>
          <span className="text-xs opacity-75">• Earn +10 points per report</span>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-2xl border p-6 space-y-6`}>
        {/* Issue Title */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            {t('title')} <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            required
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'}`}
            placeholder="E.g., Broken pipe flooding street"
          />
        </div>

        {/* Description */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            {t('description')} <span className="text-red-500">*</span>
          </label>
          <textarea
            required
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows={4}
            className={`w-full px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all resize-none ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'}`}
            placeholder="Describe what you see — the more detail, the better!"
          />
        </div>

        {/* Category Grid */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            {t('category')} <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-2">
            {categories.map((cat) => {
              const icons: Record<string, string> = {
                Food: '🍱', Health: '🏥', Infrastructure: '🏗️',
                Disaster: '⚠️', Safety: '🛡️', Others: '📋',
              };
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFormData({ ...formData, category: cat })}
                  className={`py-3 px-3 rounded-xl border-2 transition-all text-sm ${
                    formData.category === cat
                      ? 'border-[#3B82F6] bg-blue-50 text-[#3B82F6]'
                      : isDark
                      ? 'border-gray-600 text-gray-300 hover:border-gray-500'
                      : 'border-gray-200 text-gray-700 hover:border-[#3B82F6]'
                  }`}
                >
                  <span className="text-lg block mb-1">{icons[cat]}</span>
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Location */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            {t('location')} <span className="text-red-500">*</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              required
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              className={`flex-1 px-4 py-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent transition-all ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200 placeholder-gray-500' : 'border-gray-300 bg-white text-gray-900 placeholder-gray-400'}`}
              placeholder="Street address or landmark"
            />
            <button
              type="button"
              onClick={detectLocation}
              disabled={isDetectingLocation}
              className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-colors whitespace-nowrap ${
                isDark
                  ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600'
                  : 'bg-gray-100 hover:bg-gray-200 text-gray-700 border border-gray-200'
              } ${isDetectingLocation ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              <Navigation className={`w-4 h-4 ${isDetectingLocation ? 'animate-spin' : ''}`} />
              {isDetectingLocation ? 'Detecting...' : 'GPS'}
            </button>
          </div>
        </div>

        {/* Urgency */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            {t('urgency')} <span className="text-red-500">*</span>
          </label>
          <div className="grid grid-cols-3 gap-3">
            {urgencyLevels.map(({ value, color, icon }) => (
              <button
                key={value}
                type="button"
                onClick={() => setFormData({ ...formData, urgency: value })}
                className={`py-3 px-4 rounded-xl border-2 transition-all ${
                  formData.urgency === value
                    ? color
                    : isDark
                    ? 'border-gray-600 text-gray-300 hover:border-gray-500'
                    : 'border-gray-200 text-gray-700 hover:border-gray-400'
                }`}
              >
                <span className="text-xl block mb-1">{icon}</span>
                <span className="text-sm font-medium">{value}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Upload Images */}
        <div>
          <label className={`block text-sm font-medium ${isDark ? 'text-gray-300' : 'text-gray-700'} mb-2`}>
            Photos (Optional but recommended)
          </label>
          <label
            htmlFor="volunteer-file-upload"
            className={`flex flex-col items-center justify-center w-full py-8 border-2 border-dashed rounded-xl cursor-pointer transition-all ${
              isDark
                ? 'border-gray-600 hover:border-[#3B82F6] bg-gray-700/30 hover:bg-gray-700/50'
                : 'border-gray-300 hover:border-[#3B82F6] bg-gray-50 hover:bg-blue-50/30'
            }`}
          >
            <Upload className={`w-8 h-8 mb-2 ${isDark ? 'text-gray-400' : 'text-gray-400'}`} />
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Click to upload photos</p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>PNG, JPG up to 10MB</p>
          </label>
          <input
            id="volunteer-file-upload"
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />

          {formData.images.length > 0 && (
            <div className="grid grid-cols-4 gap-2 mt-3">
              {formData.images.map((file, idx) => (
                <div key={idx} className="relative group">
                  <img
                    src={URL.createObjectURL(file)}
                    alt={`preview-${idx}`}
                    className="w-full h-20 object-cover rounded-lg"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    className="absolute top-1 right-1 w-5 h-5 bg-red-600 text-white rounded-full flex items-center justify-center text-xs opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Submit */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={!isFormValid()}
            className="w-full flex items-center justify-center gap-3 px-6 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-xl hover:from-orange-600 hover:to-red-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl active:scale-[0.99] font-medium"
          >
            <AlertTriangle className="w-5 h-5" />
            Submit Issue Report
            <span className="text-sm opacity-80">+10 pts 🏆</span>
          </button>
        </div>
      </form>
    </div>
  );
}
