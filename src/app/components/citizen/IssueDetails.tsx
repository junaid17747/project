import { ArrowLeft, MapPin, Calendar, AlertCircle, CheckCircle, Clock, User } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';

interface IssueDetailsProps {
  issueId: string;
  onBack: () => void;
}

export function IssueDetails({ issueId, onBack }: IssueDetailsProps) {
  const { getIssue } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  const issue = getIssue(issueId);

  if (!issue) {
    return (
      <div className="text-center py-12">
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Issue not found</p>
        <button
          onClick={onBack}
          className="mt-4 text-[#3B82F6] hover:underline"
        >
          Go Back
        </button>
      </div>
    );
  }

  const getTimelineSteps = () => {
    const steps = [
      {
        status: 'Reported',
        date: issue.date,
        description: `Issue reported by ${issue.reportedBy || 'Citizen'}`,
        icon: AlertCircle,
        color: 'bg-blue-500',
        completed: true,
      },
    ];

    if (issue.status === 'Accepted' || issue.status === 'Assigned' || issue.status === 'Completed') {
      steps.push({
        status: 'Accepted',
        date: issue.date,
        description: 'Issue reviewed and accepted',
        icon: CheckCircle,
        color: 'bg-green-500',
        completed: true,
      });
    }

    if (issue.status === 'Assigned' || issue.status === 'Completed') {
      steps.push({
        status: 'Assigned',
        date: issue.date,
        description: issue.assignedNGO ? `Assigned to ${issue.assignedNGO}` : 'Assigned to NGO',
        icon: User,
        color: 'bg-orange-500',
        completed: true,
      });
    }

    if (issue.status === 'Completed') {
      steps.push({
        status: 'Completed',
        date: issue.completedDate || issue.date,
        description: 'Issue resolved and verified',
        icon: CheckCircle,
        color: 'bg-green-500',
        completed: true,
      });
    } else {
      steps.push({
        status: 'Completed',
        date: 'Pending',
        description: 'Issue resolved and verified',
        icon: CheckCircle,
        color: 'bg-gray-400',
        completed: false,
      });
    }

    return steps;
  };

  const timeline = getTimelineSteps();

  return (
    <div className="space-y-6">
      {/* Back Button */}
      <button
        onClick={onBack}
        className={`flex items-center gap-2 ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'} transition-colors`}
      >
        <ArrowLeft className="w-5 h-5" />
        Back to My Issues
      </button>

      {/* Issue Header */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h1 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-3`}>{issue.title}</h1>
            <div className="flex flex-wrap items-center gap-3">
              <span className={`px-3 py-1 rounded-full text-sm ${
                issue.status === 'Completed' ? 'bg-green-100 text-green-700' :
                issue.status === 'Assigned' ? 'bg-orange-100 text-orange-700' :
                issue.status === 'Accepted' ? 'bg-blue-100 text-blue-700' :
                'bg-gray-100 text-gray-700'
              }`}>
                {issue.status}
              </span>
              <span className="px-3 py-1 rounded-full text-sm bg-purple-100 text-purple-700">
                {issue.category}
              </span>
              <span className={`px-3 py-1 rounded-full text-sm ${
                issue.urgency === 'High' ? 'bg-red-100 text-red-700' :
                issue.urgency === 'Medium' ? 'bg-orange-100 text-orange-700' :
                'bg-green-100 text-green-700'
              }`}>
                {issue.urgency} Priority
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className={`flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <MapPin className="w-4 h-4" />
            <span>{issue.location}</span>
          </div>
          <div className={`flex items-center gap-2 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <Calendar className="w-4 h-4" />
            <span>Reported on {issue.date}</span>
          </div>
        </div>
      </div>

      {/* Description */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        <h2 className={`text-lg ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-3`}>Description</h2>
        <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} leading-relaxed`}>{issue.description}</p>
      </div>

      {/* Images */}
      {issue.images && issue.images.length > 0 && (
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
          <h2 className={`text-lg ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-4`}>Attached Images</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {issue.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`Issue image ${index + 1}`}
                className="w-full h-48 object-cover rounded-lg border border-gray-300"
              />
            ))}
          </div>
        </div>
      )}

      {/* Assigned To */}
      {(issue.assignedNGO || issue.assignedVolunteer) && (
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
          <h2 className={`text-lg ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-4`}>Assignment Details</h2>
          <div className="space-y-3">
            {issue.assignedNGO && (
              <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                <span className="text-sm text-gray-600">Assigned NGO</span>
                <span className="text-sm text-gray-900">{issue.assignedNGO}</span>
              </div>
            )}
            {issue.assignedVolunteer && (
              <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
                <span className="text-sm text-gray-600">Assigned Volunteer</span>
                <span className="text-sm text-gray-900">{issue.assignedVolunteer}</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Timeline */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        <h2 className={`text-lg ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-6`}>Progress Timeline</h2>
        <div className="space-y-6">
          {timeline.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className={`${step.color} p-2 rounded-full ${!step.completed && 'opacity-50'}`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  {index < timeline.length - 1 && (
                    <div className={`w-0.5 h-12 ${step.completed ? 'bg-gray-300' : 'bg-gray-200'}`} />
                  )}
                </div>
                <div className="flex-1 pb-6">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} ${!step.completed && 'opacity-50'}`}>
                      {step.status}
                    </h3>
                    <span className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'} ${!step.completed && 'opacity-50'}`}>
                      {step.date}
                    </span>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} ${!step.completed && 'opacity-50'}`}>
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
