import { useState } from 'react';
import { MapPin, ThumbsUp, AlertTriangle, CheckCircle, Users, Clock, Eye } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { toast } from 'sonner';

interface LocalityIssuesProps {
  onViewDetails: (issueId: string) => void;
}

// Demo locality data - in production this would be based on GPS
const SAME_LOCALITY_KEYWORDS = ['Main Street', 'Downtown', 'Block A', 'Sector', 'Highway', 'Community'];

export function LocalityIssues({ onViewDetails }: LocalityIssuesProps) {
  const { issues } = useIssues();
  const { effectiveTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = effectiveTheme === 'dark';

  // Track which issues the user has confirmed
  const [confirmedIssues, setConfirmedIssues] = useState<Set<string>>(new Set());
  // Track confirmation counts (mock data + user confirmations)
  const [confirmationCounts, setConfirmationCounts] = useState<Record<string, number>>({
    '1': 7, '2': 12, '3': 4, '4': 2
  });

  // Show all issues as "locality issues" (demo - in production would filter by GPS)
  const localityIssues = issues.filter(i => i.status !== 'Completed');

  const handleConfirm = (issueId: string) => {
    if (confirmedIssues.has(issueId)) return;
    
    setConfirmedIssues(prev => new Set([...prev, issueId]));
    setConfirmationCounts(prev => ({
      ...prev,
      [issueId]: (prev[issueId] || 0) + 1,
    }));
    toast.success('✅ Thank you for confirming this issue! It helps prioritize faster resolution.');
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700';
      case 'Accepted': return isDark ? 'bg-blue-900/50 text-blue-300' : 'bg-blue-100 text-blue-700';
      case 'Assigned': return isDark ? 'bg-orange-900/50 text-orange-300' : 'bg-orange-100 text-orange-700';
      default: return isDark ? 'bg-gray-700 text-gray-300' : 'bg-gray-100 text-gray-700';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    if (urgency === 'High') return <AlertTriangle className="w-4 h-4 text-red-500" />;
    if (urgency === 'Medium') return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
    return <AlertTriangle className="w-4 h-4 text-green-500" />;
  };

  const getConfirmationProgress = (count: number) => {
    const max = 20; // Threshold for "verified"
    return Math.min((count / max) * 100, 100);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
            <Users className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{t('localityIssues')}</h1>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>Issues reported in your area • Tap Yes to confirm</p>
          </div>
        </div>
      </div>

      {/* Location Banner */}
      <div className={`flex items-center gap-3 p-4 rounded-xl ${isDark ? 'bg-blue-900/30 border border-blue-800/50' : 'bg-blue-50 border border-blue-200'}`}>
        <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
          <MapPin className="w-4 h-4 text-white" />
        </div>
        <div className="flex-1">
          <p className={`text-sm font-medium ${isDark ? 'text-blue-300' : 'text-blue-800'}`}>📍 Your Location: Downtown District</p>
          <p className={`text-xs ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>Showing issues within 5km radius • GPS-verified</p>
        </div>
        <div className={`text-xs px-2 py-1 rounded-full ${isDark ? 'bg-blue-800/50 text-blue-300' : 'bg-blue-200 text-blue-700'}`}>
          {localityIssues.length} nearby
        </div>
      </div>

      {/* Community Stats Bar */}
      <div className={`grid grid-cols-3 gap-3`}>
        {[
          { label: 'Active Issues', value: localityIssues.length, color: 'text-blue-500', bg: isDark ? 'bg-blue-900/20' : 'bg-blue-50' },
          { label: 'Confirmations Given', value: confirmedIssues.size, color: 'text-green-500', bg: isDark ? 'bg-green-900/20' : 'bg-green-50' },
          { label: 'Community Reports', value: localityIssues.reduce((acc, i) => acc + (confirmationCounts[i.id] || 0), 0), color: 'text-purple-500', bg: isDark ? 'bg-purple-900/20' : 'bg-purple-50' },
        ].map((stat, i) => (
          <div key={i} className={`${stat.bg} ${isDark ? 'border border-gray-700' : 'border border-gray-100'} rounded-xl p-3 text-center`}>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Issues List */}
      <div className="space-y-4">
        {localityIssues.length === 0 ? (
          <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-12 text-center`}>
            <CheckCircle className="w-12 h-12 text-green-500 mx-auto mb-3" />
            <p className={`text-lg font-medium ${isDark ? 'text-gray-200' : 'text-gray-700'}`}>All clear in your area!</p>
            <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>No active issues reported nearby</p>
          </div>
        ) : (
          localityIssues.map((issue) => {
            const isConfirmed = confirmedIssues.has(issue.id);
            const confirmCount = confirmationCounts[issue.id] || 0;
            const progress = getConfirmationProgress(confirmCount);
            const isVerified = confirmCount >= 10;

            return (
              <div
                key={issue.id}
                className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border overflow-hidden transition-all hover:shadow-lg`}
              >
                {/* Issue Header */}
                <div className={`p-5`}>
                  <div className="flex items-start gap-3">
                    {/* Category Icon */}
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      issue.category === 'Infrastructure' ? 'bg-blue-100 text-blue-600' :
                      issue.category === 'Health' ? 'bg-red-100 text-red-600' :
                      issue.category === 'Food' ? 'bg-orange-100 text-orange-600' :
                      'bg-gray-100 text-gray-600'
                    }`}>
                      {issue.category === 'Infrastructure' ? '🏗️' :
                       issue.category === 'Health' ? '🏥' :
                       issue.category === 'Food' ? '🍱' :
                       issue.category === 'Disaster' ? '⚠️' : '📋'}
                    </div>

                    <div className="flex-1 min-w-0">
                      {/* Title + Badges */}
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <h3 className={`font-medium ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{issue.title}</h3>
                        {isVerified && (
                          <span className="flex items-center gap-1 px-2 py-0.5 bg-green-100 text-green-700 text-xs rounded-full">
                            <CheckCircle className="w-3 h-3" />
                            Community Verified
                          </span>
                        )}
                      </div>

                      {/* Meta info */}
                      <div className={`flex flex-wrap items-center gap-3 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          {issue.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {issue.reportedTime || issue.date}
                        </span>
                        {getUrgencyIcon(issue.urgency)}
                        <span className={`px-2 py-0.5 rounded-full text-xs ${getStatusColor(issue.status)}`}>
                          {issue.status}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <p className={`mt-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} line-clamp-2`}>
                    {issue.description}
                  </p>

                  {/* Community Confirmation Bar */}
                  <div className="mt-4">
                    <div className="flex items-center justify-between mb-1.5">
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'} flex items-center gap-1`}>
                        <Users className="w-3 h-3" />
                        {confirmCount} {t('confirmations')}
                      </span>
                      {isVerified && (
                        <span className="text-xs text-green-600 font-medium">✓ Verified by community</span>
                      )}
                    </div>
                    <div className={`h-2 rounded-full overflow-hidden ${isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          isVerified ? 'bg-green-500' : 'bg-[#3B82F6]'
                        }`}
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                    <p className={`text-xs mt-1 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
                      {isVerified ? 'Community verified ✓' : `${20 - confirmCount} more confirmations needed for verification`}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className={`flex items-center gap-2 px-5 py-3 border-t ${isDark ? 'border-gray-700 bg-gray-750' : 'border-gray-100 bg-gray-50'}`}>
                  {/* Yes Confirm Button */}
                  <button
                    onClick={() => handleConfirm(issue.id)}
                    disabled={isConfirmed}
                    className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-all ${
                      isConfirmed
                        ? isDark ? 'bg-green-900/30 text-green-400 border border-green-800/50' : 'bg-green-50 text-green-600 border border-green-200'
                        : 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700 shadow-sm hover:shadow-md active:scale-95'
                    }`}
                  >
                    {isConfirmed ? (
                      <>
                        <CheckCircle className="w-4 h-4" />
                        {t('alreadyConfirmed')}
                      </>
                    ) : (
                      <>
                        <ThumbsUp className="w-4 h-4" />
                        {t('yesConfirm')}
                      </>
                    )}
                  </button>

                  {/* View Details Button */}
                  <button
                    onClick={() => onViewDetails(issue.id)}
                    className={`flex items-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium transition-colors ${
                      isDark
                        ? 'border border-gray-600 text-gray-300 hover:bg-gray-700'
                        : 'border border-gray-200 text-gray-700 hover:bg-gray-100'
                    }`}
                  >
                    <Eye className="w-4 h-4" />
                    {t('viewDetails')}
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Bottom CTA */}
      <div className={`p-4 rounded-xl ${isDark ? 'bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-blue-800/30' : 'bg-gradient-to-r from-blue-50 to-purple-50 border border-blue-200'} text-center`}>
        <p className={`text-sm ${isDark ? 'text-gray-300' : 'text-gray-600'}`}>
          💡 <span className="font-medium">Your confirmation matters!</span> Issues with 10+ confirmations get priority attention from NGOs.
        </p>
      </div>
    </div>
  );
}
