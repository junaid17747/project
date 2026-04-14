import { AlertCircle, Clock, CheckCircle, Inbox, TrendingUp, AlertTriangle, Users, Star } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';

interface NGOHomeProps {
  onViewIssue: (issueId: string) => void;
}

// Mock recommended volunteers
const recommendedVolunteers = [
  { id: 'v1', name: 'Volunteer User', skills: ['Medical', 'Logistics'], availability: 'Full-time', rating: 4.8, tasksCompleted: 15 },
  { id: 'v2', name: 'John Smith', skills: ['Teaching', 'Technical'], availability: 'Part-time', rating: 4.5, tasksCompleted: 12 },
  { id: 'v3', name: 'Sarah Johnson', skills: ['Medical', 'Food Distribution'], availability: 'Weekends', rating: 4.9, tasksCompleted: 20 },
];

export function NGOHome({ onViewIssue }: NGOHomeProps) {
  const { issues } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  const totalIssues = issues.length;
  const pendingApproval = issues.filter(i => i.status === 'Pending').length;
  const activeTasks = issues.filter(i => i.status === 'Assigned' || i.status === 'Accepted').length;
  const completedTasks = issues.filter(i => i.status === 'Completed').length;

  const stats = [
    { label: 'Total Issues Reported', value: totalIssues, icon: AlertCircle, color: 'bg-blue-500', bgColor: 'bg-blue-50' },
    { label: 'Pending Approval', value: pendingApproval, icon: Inbox, color: 'bg-yellow-500', bgColor: 'bg-yellow-50' },
    { label: 'Active Tasks', value: activeTasks, icon: Clock, color: 'bg-orange-500', bgColor: 'bg-orange-50' },
    { label: 'Completed Tasks', value: completedTasks, icon: CheckCircle, color: 'bg-green-500', bgColor: 'bg-green-50' },
  ];

  // High priority issues
  const highPriorityIssues = issues.filter(i => i.urgency === 'High' && i.status === 'Pending').slice(0, 3);

  // Recent activity
  const recentActivity = issues.slice(0, 5);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-gray-100 text-gray-700';
      case 'Accepted': return 'bg-blue-100 text-blue-700';
      case 'Assigned': return 'bg-orange-100 text-orange-700';
      case 'Completed': return 'bg-green-100 text-green-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div>
        <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>NGO Command Center</h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Manage community issues and coordinate volunteers</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <div key={index} className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl p-6 shadow-sm border`}>
              <div className="flex items-center justify-between mb-4">
                <div className={`${stat.bgColor} p-3 rounded-lg`}>
                  <Icon className={`w-6 h-6 ${stat.color.replace('bg-', 'text-')}`} />
                </div>
              </div>
              <p className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-1`}>{stat.value}</p>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* High Priority Alerts */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border hover:shadow-md transition-shadow`}>
          <div className={`p-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-red-600" />
              <h2 className={`text-xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>High Priority Alerts</h2>
            </div>
          </div>
          <div className={`divide-y ${isDark ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {highPriorityIssues.length === 0 ? (
              <div className="p-6 text-center">
                <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>No high priority issues</p>
              </div>
            ) : (
              highPriorityIssues.map((issue) => (
                <div key={issue.id} className={`p-4 ${isDark ? 'hover:bg-gray-700 border-l-4 border-l-red-600' : 'hover:bg-red-50 border-l-4 border-l-red-500'} transition-all`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{issue.title}</h3>
                      </div>
                      <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>{issue.location}</p>
                      <div className="flex gap-2">
                        <span className="inline-flex items-center gap-1 text-xs px-3 py-1 bg-red-100 text-red-700 rounded-full border border-red-200">
                          ⚠️ {issue.urgency} Priority
                        </span>
                        <span className="text-xs px-2 py-1 bg-purple-100 text-purple-700 rounded-full">
                          {issue.category}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() => onViewIssue(issue.id)}
                      className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors text-sm whitespace-nowrap"
                    >
                      Review Now
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Recent Activity */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border`}>
          <div className={`p-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-center justify-between">
              <h2 className={`text-xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Recent Activity</h2>
              <TrendingUp className="w-5 h-5 text-gray-400" />
            </div>
          </div>
          <div className={`divide-y ${isDark ? 'divide-gray-700' : 'divide-gray-200'}`}>
            {recentActivity.map((issue) => (
              <div key={issue.id} className={`p-4 ${isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'} transition-colors`}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{issue.title}</h3>
                      <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(issue.status)}`}>
                        {issue.status}
                      </span>
                    </div>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{issue.category} • {issue.date}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Smart Recommendation Panel */}
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border hover:shadow-md transition-shadow`}>
        <div className={`p-6 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
          <div className="flex items-center gap-2">
            <Users className="w-5 h-5 text-[#3B82F6]" />
            <h2 className={`text-xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Recommended Volunteers</h2>
          </div>
          <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mt-1`}>Top volunteers based on skills and performance</p>
        </div>
        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {recommendedVolunteers.map((volunteer) => (
              <div
                key={volunteer.id}
                className={`${isDark ? 'bg-gray-700 border-gray-600' : 'bg-gray-50 border-gray-200'} border rounded-lg p-4 hover:border-[#3B82F6] hover:shadow-md transition-all`}
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center text-white font-semibold">
                    {volunteer.name.charAt(0)}
                  </div>
                  <div className="flex items-center gap-1 text-yellow-500">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-sm font-semibold">{volunteer.rating}</span>
                  </div>
                </div>
                <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} mb-2`}>{volunteer.name}</h3>
                <div className="flex flex-wrap gap-1 mb-3">
                  {volunteer.skills.map((skill) => (
                    <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded">
                      {skill}
                    </span>
                  ))}
                </div>
                <div className={`flex items-center justify-between text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                  <span>{volunteer.availability}</span>
                  <span>{volunteer.tasksCompleted} tasks</span>
                </div>
                <button className="w-full px-3 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors text-sm">
                  Quick Assign
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
