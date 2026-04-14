import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { CheckCircle, Star, Award, TrendingUp, MapPin, Calendar, Clock, Users, Filter, X } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { toast } from 'sonner';

export function VolunteerManagement() {
  const { effectiveTheme } = useTheme();
  const { issues, updateIssue } = useIssues();
  const isDark = effectiveTheme === 'dark';
  const [filter, setFilter] = useState<string>('all');
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [selectedVolunteer, setSelectedVolunteer] = useState<any>(null);
  const [selectedTask, setSelectedTask] = useState<string>('');
  const [assignmentNotes, setAssignmentNotes] = useState('');

  const volunteers = [
    {
      id: 'v1',
      name: 'Volunteer User',
      skills: ['Medical', 'Logistics'],
      availability: 'Full-time',
      verified: true,
      online: true,
      rating: 4.8,
      tasksCompleted: 15,
      reliability: 96,
      joinDate: '2025-12-10',
      location: '2.3 km away',
      currentTask: 'Broken streetlight on Main Street'
    },
    {
      id: 'v2',
      name: 'John Smith',
      skills: ['Teaching', 'Technical'],
      availability: 'Part-time',
      verified: true,
      online: false,
      rating: 4.5,
      tasksCompleted: 12,
      reliability: 88,
      joinDate: '2026-01-15',
      location: '5.1 km away',
      currentTask: null
    },
    {
      id: 'v3',
      name: 'Sarah Johnson',
      skills: ['Medical', 'Food Distribution'],
      availability: 'Weekends',
      verified: true,
      online: true,
      rating: 4.9,
      tasksCompleted: 20,
      reliability: 98,
      joinDate: '2025-11-20',
      location: '3.8 km away',
      currentTask: null
    },
    {
      id: 'v4',
      name: 'Mike Davis',
      skills: ['Infrastructure', 'Construction'],
      availability: 'Full-time',
      verified: true,
      online: false,
      rating: 4.3,
      tasksCompleted: 8,
      reliability: 85,
      joinDate: '2026-02-01',
      location: '7.2 km away',
      currentTask: null
    },
    {
      id: 'v5',
      name: 'Emma Wilson',
      skills: ['Food', 'Community Outreach'],
      availability: 'Part-time',
      verified: true,
      online: true,
      rating: 4.7,
      tasksCompleted: 18,
      reliability: 92,
      joinDate: '2025-12-28',
      location: '1.5 km away',
      currentTask: null
    },
  ];

  const filteredVolunteers = volunteers.filter(v => {
    if (filter === 'online') return v.online;
    if (filter === 'offline') return !v.online;
    if (filter === 'active') return v.currentTask !== null;
    return true;
  });

  const getReliabilityColor = (reliability: number) => {
    if (reliability >= 95) return 'text-green-600';
    if (reliability >= 85) return 'text-yellow-600';
    return 'text-orange-600';
  };

  const getReliabilityBgColor = (reliability: number) => {
    if (reliability >= 95) return 'bg-green-100';
    if (reliability >= 85) return 'bg-yellow-100';
    return 'bg-orange-100';
  };

  const handleAssignTask = () => {
    if (!selectedTask) {
      toast.error('Please select a task');
      return;
    }

    updateIssue(selectedTask, {
      status: 'Assigned',
      assignedVolunteerId: selectedVolunteer.id,
      assignedVolunteer: selectedVolunteer.name,
    });

    toast.success(`Task successfully assigned to ${selectedVolunteer.name}! 🎉`);
    setShowAssignModal(false);
    setSelectedTask('');
    setAssignmentNotes('');
    setSelectedVolunteer(null);
  };

  // Get available tasks (accepted but not assigned)
  const availableTasks = issues.filter(i => i.status === 'Accepted' && !i.assignedVolunteerId);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Volunteer Management</h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Manage and track your volunteer network</p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl p-5 shadow-sm border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Total Volunteers</p>
              <p className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{volunteers.length}</p>
            </div>
            <Users className="w-8 h-8 text-blue-500" />
          </div>
        </div>
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl p-5 shadow-sm border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Online Now</p>
              <p className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{volunteers.filter(v => v.online).length}</p>
            </div>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl p-5 shadow-sm border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Active Tasks</p>
              <p className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{volunteers.filter(v => v.currentTask).length}</p>
            </div>
            <TrendingUp className="w-8 h-8 text-orange-500" />
          </div>
        </div>
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl p-5 shadow-sm border`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-1`}>Avg. Rating</p>
              <p className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>
                {(volunteers.reduce((sum, v) => sum + v.rating, 0) / volunteers.length).toFixed(1)}
              </p>
            </div>
            <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
          </div>
        </div>
      </div>

      {/* Filter Buttons */}
      <div className="flex gap-3 flex-wrap items-center">
        <Filter className={`w-5 h-5 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filter === 'all'
              ? 'bg-[#3B82F6] text-white'
              : isDark
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          All ({volunteers.length})
        </button>
        <button
          onClick={() => setFilter('online')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filter === 'online'
              ? 'bg-[#3B82F6] text-white'
              : isDark
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Online ({volunteers.filter(v => v.online).length})
        </button>
        <button
          onClick={() => setFilter('offline')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filter === 'offline'
              ? 'bg-[#3B82F6] text-white'
              : isDark
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          Offline ({volunteers.filter(v => !v.online).length})
        </button>
        <button
          onClick={() => setFilter('active')}
          className={`px-4 py-2 rounded-lg transition-colors ${
            filter === 'active'
              ? 'bg-[#3B82F6] text-white'
              : isDark
              ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
              : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
          }`}
        >
          On Active Task ({volunteers.filter(v => v.currentTask).length})
        </button>
      </div>

      {/* Volunteer Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredVolunteers.map((volunteer) => (
          <div
            key={volunteer.id}
            className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6 hover:shadow-lg transition-all`}
          >
            {/* Header with Avatar and Status */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-start gap-3">
                <div className="relative">
                  <div className="w-14 h-14 bg-[#3B82F6] rounded-full flex items-center justify-center text-white font-semibold text-xl">
                    {volunteer.name.charAt(0)}
                  </div>
                  {/* Online/Offline Indicator */}
                  <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 ${isDark ? 'border-gray-800' : 'border-white'} ${volunteer.online ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{volunteer.name}</h3>
                    {volunteer.verified && (
                      <CheckCircle className="w-4 h-4 text-green-600" />
                    )}
                  </div>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                    {volunteer.online ? 'Online' : 'Offline'}
                  </p>
                </div>
              </div>
            </div>

            {/* Rating and Stats */}
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-3 text-center`}>
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{volunteer.rating}</span>
                </div>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Rating</p>
              </div>
              <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-3 text-center`}>
                <div className="mb-1">
                  <span className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{volunteer.tasksCompleted}</span>
                </div>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Tasks</p>
              </div>
              <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-3 text-center`}>
                <div className="mb-1">
                  <span className={`${getReliabilityColor(volunteer.reliability)} font-semibold`}>{volunteer.reliability}%</span>
                </div>
                <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Reliable</p>
              </div>
            </div>

            {/* Skills */}
            <div className="mb-4">
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Skills:</p>
              <div className="flex flex-wrap gap-1">
                {volunteer.skills.map((skill) => (
                  <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Additional Info */}
            <div className={`space-y-2 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                <span>{volunteer.availability}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <span>{volunteer.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>Joined {volunteer.joinDate}</span>
              </div>
            </div>

            {/* Current Task Status */}
            {volunteer.currentTask ? (
              <div className={`${isDark ? 'bg-orange-900/20 border-orange-700' : 'bg-orange-50 border-orange-200'} border rounded-lg p-3 mb-3`}>
                <p className={`text-xs ${isDark ? 'text-orange-400' : 'text-orange-700'} font-medium mb-1`}>Currently Working On:</p>
                <p className={`text-xs ${isDark ? 'text-orange-300' : 'text-orange-800'}`}>{volunteer.currentTask}</p>
              </div>
            ) : (
              <div className={`${isDark ? 'bg-green-900/20 border-green-700' : 'bg-green-50 border-green-200'} border rounded-lg p-3 mb-3`}>
                <p className={`text-xs ${isDark ? 'text-green-400' : 'text-green-700'} font-medium text-center`}>Available for Tasks</p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-2">
              <button
                onClick={() => {
                  setSelectedVolunteer(volunteer);
                  setShowProfileModal(true);
                }}
                className="flex-1 px-3 py-2 border-2 border-[#3B82F6] text-[#3B82F6] rounded-lg hover:bg-blue-50 transition-colors text-sm font-medium"
              >
                View Profile
              </button>
              {!volunteer.currentTask && (
                <button
                  className="flex-1 px-3 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors text-sm font-medium"
                  onClick={() => {
                    setSelectedVolunteer(volunteer);
                    setShowAssignModal(true);
                  }}
                >
                  Assign Task
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Volunteer Profile Modal */}
      {showProfileModal && selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Volunteer Profile</h2>
              <button
                onClick={() => setShowProfileModal(false)}
                className={`${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Profile Header */}
              <div className="flex items-start gap-4">
                <div className="relative">
                  <div className="w-24 h-24 bg-[#3B82F6] rounded-full flex items-center justify-center text-white text-3xl font-semibold">
                    {selectedVolunteer.name.charAt(0)}
                  </div>
                  <div className={`absolute bottom-1 right-1 w-5 h-5 rounded-full border-2 ${isDark ? 'border-gray-800' : 'border-white'} ${selectedVolunteer.online ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className={`text-2xl ${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{selectedVolunteer.name}</h3>
                    {selectedVolunteer.verified && <CheckCircle className="w-6 h-6 text-green-600" />}
                  </div>
                  <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                    {selectedVolunteer.online ? '🟢 Online' : '⚫ Offline'}
                  </p>
                  <div className="flex items-center gap-3 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className={isDark ? 'text-gray-300' : 'text-gray-700'}>{selectedVolunteer.rating} Rating</span>
                    </div>
                    <span className={isDark ? 'text-gray-600' : 'text-gray-300'}>•</span>
                    <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{selectedVolunteer.tasksCompleted} Tasks Completed</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4">
                <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-4 text-center`}>
                  <div className="flex items-center justify-center gap-1 mb-2">
                    <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                    <span className={`text-xl ${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{selectedVolunteer.rating}</span>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Average Rating</p>
                </div>
                <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-4 text-center`}>
                  <div className="mb-2">
                    <span className={`text-xl ${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{selectedVolunteer.tasksCompleted}</span>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Completed Tasks</p>
                </div>
                <div className={`${isDark ? 'bg-gray-700/50' : 'bg-gray-50'} rounded-lg p-4 text-center`}>
                  <div className="mb-2">
                    <span className={`text-xl ${getReliabilityColor(selectedVolunteer.reliability)} font-semibold`}>{selectedVolunteer.reliability}%</span>
                  </div>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Reliability Score</p>
                </div>
              </div>

              {/* Information Sections */}
              <div className="space-y-4">
                <div>
                  <h4 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Skills & Expertise</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedVolunteer.skills.map((skill: string) => (
                      <span key={skill} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div className={`pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                  <h4 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>Details</h4>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <Clock className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Availability</p>
                        <p className={isDark ? 'text-gray-200' : 'text-gray-900'}>{selectedVolunteer.availability}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <MapPin className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Location</p>
                        <p className={isDark ? 'text-gray-200' : 'text-gray-900'}>{selectedVolunteer.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className={`w-5 h-5 ${isDark ? 'text-gray-500' : 'text-gray-400'}`} />
                      <div>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Joined</p>
                        <p className={isDark ? 'text-gray-200' : 'text-gray-900'}>{selectedVolunteer.joinDate}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {selectedVolunteer.currentTask && (
                  <div className={`pt-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
                    <h4 className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Current Task</h4>
                    <div className={`${isDark ? 'bg-orange-900/20 border-orange-700' : 'bg-orange-50 border-orange-200'} border rounded-lg p-4`}>
                      <p className={`${isDark ? 'text-orange-300' : 'text-orange-800'}`}>{selectedVolunteer.currentTask}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowProfileModal(false)}
                  className={`flex-1 px-6 py-3 border ${isDark ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} rounded-lg transition-colors`}
                >
                  Close
                </button>
                {!selectedVolunteer.currentTask && (
                  <button
                    onClick={() => {
                      setShowProfileModal(false);
                      setShowAssignModal(true);
                    }}
                    className="flex-1 px-6 py-3 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors"
                  >
                    Assign Task
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assign Task Modal */}
      {showAssignModal && selectedVolunteer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto`}>
            <div className="flex items-center justify-between mb-6">
              <h2 className={`text-2xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Assign Task to Volunteer</h2>
              <button
                onClick={() => setShowAssignModal(false)}
                className={`${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Volunteer Info */}
              <div className={`p-4 rounded-lg ${isDark ? 'bg-gray-700/50' : 'bg-gray-50'}`}>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>Assigning to:</p>
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-[#3B82F6] rounded-full flex items-center justify-center text-white font-semibold text-lg">
                    {selectedVolunteer.name.charAt(0)}
                  </div>
                  <div className="flex-1">
                    <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-medium`}>{selectedVolunteer.name}</h3>
                    <div className="flex items-center gap-3 text-sm">
                      <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{selectedVolunteer.availability}</span>
                      <span className={isDark ? 'text-gray-600' : 'text-gray-300'}>•</span>
                      <div className="flex items-center gap-1">
                        <MapPin className={`w-3 h-3 ${isDark ? 'text-gray-400' : 'text-gray-600'}`} />
                        <span className={isDark ? 'text-gray-400' : 'text-gray-600'}>{selectedVolunteer.location}</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                      <span className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>{selectedVolunteer.rating}</span>
                    </div>
                    <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{selectedVolunteer.tasksCompleted} tasks</p>
                  </div>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedVolunteer.skills.map((skill: string) => (
                    <span key={skill} className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Task Selection */}
              <div>
                <label className={`block text-sm mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Select Task <span className="text-red-500">*</span>
                </label>
                <select
                  value={selectedTask}
                  onChange={(e) => setSelectedTask(e.target.value)}
                  className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200' : 'border-gray-300 bg-white text-gray-900'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
                >
                  <option value="">-- Select a task --</option>
                  {availableTasks.map((issue) => (
                    <option key={issue.id} value={issue.id}>
                      {issue.title} - {issue.location} ({issue.priority || 'Normal'} Priority)
                    </option>
                  ))}
                </select>
              </div>

              {/* Task Preview */}
              {selectedTask && availableTasks.find(i => i.id === selectedTask) && (
                <div className={`p-4 rounded-lg border ${isDark ? 'border-gray-700 bg-gray-700/30' : 'border-gray-200 bg-gray-50'}`}>
                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>Task Preview:</p>
                  {(() => {
                    const task = availableTasks.find(i => i.id === selectedTask);
                    return task ? (
                      <div>
                        <h4 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-medium mb-1`}>{task.title}</h4>
                        <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-2`}>
                          {task.description.substring(0, 120)}...
                        </p>
                        <div className={`flex flex-wrap items-center gap-3 text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
                          <span className="px-2 py-1 rounded bg-purple-100 text-purple-700">
                            {task.category}
                          </span>
                          {task.priority && (
                            <span className={`px-2 py-1 rounded ${
                              task.priority === 'High' ? 'bg-red-100 text-red-700' :
                              task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-green-100 text-green-700'
                            }`}>
                              {task.priority} Priority
                            </span>
                          )}
                          {task.distance && (
                            <div className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              <span>{task.distance}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : null;
                  })()}
                </div>
              )}

              {/* Optional Notes */}
              <div>
                <label className={`block text-sm mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  Assignment Notes (Optional)
                </label>
                <textarea
                  value={assignmentNotes}
                  onChange={(e) => setAssignmentNotes(e.target.value)}
                  className={`w-full px-4 py-3 border ${isDark ? 'border-gray-600 bg-gray-700 text-gray-200' : 'border-gray-300 bg-white text-gray-900'} rounded-lg focus:outline-none focus:ring-2 focus:ring-[#3B82F6] focus:border-transparent`}
                  rows={3}
                  placeholder="Add any special instructions for the volunteer..."
                />
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={() => setShowAssignModal(false)}
                  className={`flex-1 px-6 py-3 border ${isDark ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} rounded-lg transition-colors`}
                >
                  Cancel
                </button>
                <button
                  onClick={handleAssignTask}
                  disabled={!selectedTask}
                  className={`flex-1 px-6 py-3 bg-[#3B82F6] text-white rounded-lg transition-colors ${
                    selectedTask ? 'hover:bg-[#2563EB]' : 'opacity-50 cursor-not-allowed'
                  }`}
                >
                  Confirm Assignment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}