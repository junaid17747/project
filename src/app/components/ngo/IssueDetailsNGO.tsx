import { ArrowLeft, MapPin, Calendar, CheckCircle, X } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';

interface IssueDetailsNGOProps {
  issueId: string;
  onBack: () => void;
}

export function IssueDetailsNGO({ issueId, onBack }: IssueDetailsNGOProps) {
  const { getIssue, updateIssue } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  const issue = getIssue(issueId);

  if (!issue) {
    return (
      <div className="text-center py-12">
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Issue not found</p>
        <button onClick={onBack} className="mt-4 text-[#3B82F6] hover:underline">Go Back</button>
      </div>
    );
  }

  const handleAccept = () => {
    updateIssue(issueId, {
      status: 'Accepted',
      assignedNGO: 'City Foundation NGO'
    });
    onBack();
  };

  const handleReject = () => {
    if (confirm('Are you sure you want to reject this issue?')) {
      updateIssue(issueId, { status: 'Rejected' });
      onBack();
    }
  };

  return (
    <div className="space-y-6">
      <button
        onClick={onBack}
        className={`flex items-center gap-2 ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'}`}
      >
        <ArrowLeft className="w-5 h-5" />
        Back to Issues
      </button>

      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h1 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-3`}>{issue.title}</h1>
            <div className="flex flex-wrap gap-3 mb-4">
              <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm">{issue.category}</span>
              <span className={`px-3 py-1 rounded-full text-sm ${
                issue.urgency === 'High' ? 'bg-red-100 text-red-700' :
                issue.urgency === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                'bg-green-100 text-green-700'
              }`}>
                {issue.urgency} Priority
              </span>
            </div>
          </div>
        </div>

        <div className="space-y-4 mb-6">
          <div>
            <h3 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Description</h3>
            <p className={isDark ? 'text-gray-300' : 'text-gray-800'}>{issue.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Location</h3>
              <div className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                <MapPin className="w-4 h-4" />
                <span>{issue.location}</span>
              </div>
            </div>
            <div>
              <h3 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Reported Date</h3>
              <div className={`flex items-center gap-2 ${isDark ? 'text-gray-300' : 'text-gray-800'}`}>
                <Calendar className="w-4 h-4" />
                <span>{issue.date}</span>
              </div>
            </div>
          </div>

          <div>
            <h3 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Reported By</h3>
            <div className="flex items-center gap-2">
              <span className={isDark ? 'text-gray-300' : 'text-gray-800'}>{issue.reportedBy || 'Citizen User'}</span>
              <span className="inline-flex items-center gap-1 text-green-600 text-sm">
                <CheckCircle className="w-3 h-3" />
                Verified
              </span>
            </div>
          </div>
        </div>

        {issue.images && issue.images.length > 0 && (
          <div className="mb-6">
            <h3 className={`text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'} mb-3`}>Attached Images</h3>
            <div className="grid grid-cols-3 gap-4">
              {issue.images.map((img, idx) => (
                <img
                  key={idx}
                  src={img}
                  alt={`Issue ${idx + 1}`}
                  className="w-full h-48 object-cover rounded-lg border border-gray-300 cursor-pointer hover:opacity-90 transition-opacity"
                  onClick={() => window.open(img, '_blank')}
                />
              ))}
            </div>
          </div>
        )}

        {issue.status === 'Pending' && (
          <div className="flex gap-3 pt-4 border-t border-gray-200">
            <button
              onClick={handleAccept}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <CheckCircle className="w-5 h-5" />
              Accept Issue
            </button>
            <button
              onClick={handleReject}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <X className="w-5 h-5" />
              Reject Issue
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
