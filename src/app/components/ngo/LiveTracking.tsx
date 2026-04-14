import { useState } from 'react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';
import { InteractiveMap, MapMarker } from '../shared/InteractiveMap';
import { Activity, Users, AlertTriangle, CheckCircle, Clock, MapPin, RefreshCw, Filter } from 'lucide-react';

// Demo coordinates for each issue
const issueCoordinates: Record<string, { x: number; y: number }> = {
  '1': { x: 35, y: 28 },
  '2': { x: 62, y: 55 },
  '3': { x: 80, y: 35 },
  '4': { x: 20, y: 68 },
};

// Demo volunteer locations
const volunteerLocations = [
  { id: 'v1', name: 'Raj Kumar', x: 40, y: 32, status: 'On Task', taskId: '1' },
  { id: 'v2', name: 'Priya Singh', x: 65, y: 60, status: 'Available', taskId: null },
  { id: 'v3', name: 'Amit Patel', x: 22, y: 45, status: 'En Route', taskId: '4' },
];

type FilterType = 'all' | 'active' | 'incoming' | 'completed' | 'volunteers';

export function LiveTracking() {
  const { issues } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';
  const [filter, setFilter] = useState<FilterType>('all');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const activeTasks = issues.filter(i => i.status === 'Assigned');
  const incomingTasks = issues.filter(i => i.status === 'Pending' || i.status === 'Accepted');
  const completedTasks = issues.filter(i => i.status === 'Completed');

  const handleRefresh = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setLastUpdated(new Date());
      setIsRefreshing(false);
    }, 1200);
  };

  // Build map markers based on filter
  const getMapMarkers = (): MapMarker[] => {
    const markers: MapMarker[] = [];

    if (filter === 'all' || filter === 'active') {
      activeTasks.forEach(task => {
        const coords = issueCoordinates[task.id] || { x: Math.random() * 70 + 15, y: Math.random() * 60 + 20 };
        markers.push({
          id: `task-${task.id}`,
          x: coords.x,
          y: coords.y,
          label: task.title,
          type: 'active',
          priority: task.priority,
          distance: task.distance,
          category: task.category,
        });
      });
    }

    if (filter === 'all' || filter === 'incoming') {
      incomingTasks.forEach(task => {
        const coords = issueCoordinates[task.id] || { x: Math.random() * 70 + 15, y: Math.random() * 60 + 20 };
        markers.push({
          id: `incoming-${task.id}`,
          x: coords.x + 3,
          y: coords.y + 3,
          label: task.title,
          type: 'incoming',
          priority: task.priority,
          distance: task.distance,
          category: task.category,
        });
      });
    }

    if (filter === 'all' || filter === 'completed') {
      completedTasks.forEach(task => {
        const coords = issueCoordinates[task.id] || { x: Math.random() * 70 + 15, y: Math.random() * 60 + 20 };
        markers.push({
          id: `completed-${task.id}`,
          x: coords.x - 3,
          y: coords.y - 2,
          label: task.title,
          type: 'completed',
          priority: task.priority,
          category: task.category,
        });
      });
    }

    if (filter === 'all' || filter === 'volunteers') {
      volunteerLocations.forEach(vol => {
        markers.push({
          id: `vol-${vol.id}`,
          x: vol.x,
          y: vol.y,
          label: vol.name,
          type: 'volunteer',
          category: vol.status,
        });
      });
    }

    return markers;
  };

  const filters: { value: FilterType; label: string; color: string; count: number }[] = [
    { value: 'all', label: 'All', color: 'bg-gray-500', count: issues.length + volunteerLocations.length },
    { value: 'active', label: 'Active', color: 'bg-orange-500', count: activeTasks.length },
    { value: 'incoming', label: 'Incoming', color: 'bg-blue-500', count: incomingTasks.length },
    { value: 'completed', label: 'Completed', color: 'bg-green-500', count: completedTasks.length },
    { value: 'volunteers', label: 'Volunteers', color: 'bg-purple-500', count: volunteerLocations.length },
  ];

  const statCards = [
    {
      label: 'Active Tasks',
      value: activeTasks.length,
      icon: Activity,
      color: 'text-orange-500',
      bg: isDark ? 'bg-orange-900/20 border-orange-800/30' : 'bg-orange-50 border-orange-100',
    },
    {
      label: 'Incoming Issues',
      value: incomingTasks.length,
      icon: AlertTriangle,
      color: 'text-blue-500',
      bg: isDark ? 'bg-blue-900/20 border-blue-800/30' : 'bg-blue-50 border-blue-100',
    },
    {
      label: 'Active Volunteers',
      value: volunteerLocations.length,
      icon: Users,
      color: 'text-purple-500',
      bg: isDark ? 'bg-purple-900/20 border-purple-800/30' : 'bg-purple-50 border-purple-100',
    },
    {
      label: 'Resolved Today',
      value: completedTasks.length,
      icon: CheckCircle,
      color: 'text-green-500',
      bg: isDark ? 'bg-green-900/20 border-green-800/30' : 'bg-green-50 border-green-100',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-1`}>GPS Live Tracking</h1>
          <div className={`flex items-center gap-2 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span>Live</span>
            <span>•</span>
            <Clock className="w-3.5 h-3.5" />
            <span>Updated {lastUpdated.toLocaleTimeString()}</span>
          </div>
        </div>
        <button
          onClick={handleRefresh}
          disabled={isRefreshing}
          className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
            isDark
              ? 'bg-gray-700 hover:bg-gray-600 text-gray-200 border border-gray-600'
              : 'bg-white hover:bg-gray-50 text-gray-700 border border-gray-200 shadow-sm'
          } ${isRefreshing ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
          <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {/* Stat Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {statCards.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className={`${stat.bg} rounded-xl border p-4`}>
              <div className="flex items-center justify-between mb-2">
                <Icon className={`w-5 h-5 ${stat.color}`} />
                <span className={`text-2xl font-bold ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>{stat.value}</span>
              </div>
              <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 flex-wrap">
        <Filter className={`w-4 h-4 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
        {filters.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
              filter === f.value
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : isDark
                ? 'bg-gray-800 text-gray-300 hover:bg-gray-700 border border-gray-700'
                : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
            }`}
          >
            <div className={`w-2 h-2 rounded-full ${f.color}`} />
            {f.label}
            <span className={`text-xs px-1.5 py-0.5 rounded-full ${filter === f.value ? 'bg-white/20' : isDark ? 'bg-gray-700' : 'bg-gray-100'}`}>
              {f.count}
            </span>
          </button>
        ))}
      </div>

      {/* Main Map */}
      <InteractiveMap
        markers={getMapMarkers()}
        title="GPS Operations Map"
        height="450px"
        showLegend={true}
        userLocation={{ x: 50, y: 50 }}
      />

      {/* Two-column layout below map */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Active Tasks List */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border`}>
          <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse" />
              <h3 className={`font-medium ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Active Tasks</h3>
            </div>
            <span className="text-xs px-2 py-0.5 bg-orange-100 text-orange-700 rounded-full">{activeTasks.length}</span>
          </div>
          <div className="divide-y divide-gray-700/20 max-h-48 overflow-y-auto">
            {activeTasks.length === 0 ? (
              <p className={`p-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>No active tasks</p>
            ) : (
              activeTasks.map(task => (
                <div key={task.id} className={`p-4 ${isDark ? 'hover:bg-gray-750' : 'hover:bg-gray-50'} transition-colors`}>
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <p className={`text-sm font-medium truncate ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{task.title}</p>
                      <div className={`flex items-center gap-2 mt-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <MapPin className="w-3 h-3" />
                        <span className="truncate">{task.location}</span>
                      </div>
                      {task.assignedVolunteer && (
                        <p className={`text-xs mt-1 ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>
                          👤 {task.assignedVolunteer}
                        </p>
                      )}
                    </div>
                    <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                      task.priority === 'High' ? 'bg-red-100 text-red-700' :
                      task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-green-100 text-green-700'
                    }`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Volunteer Locations */}
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border`}>
          <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse" />
              <h3 className={`font-medium ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Volunteer Locations</h3>
            </div>
            <span className="text-xs px-2 py-0.5 bg-purple-100 text-purple-700 rounded-full">{volunteerLocations.length} active</span>
          </div>
          <div className="divide-y divide-gray-700/20 max-h-48 overflow-y-auto">
            {volunteerLocations.map(vol => (
              <div key={vol.id} className={`p-4 ${isDark ? 'hover:bg-gray-750' : 'hover:bg-gray-50'} transition-colors`}>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {vol.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{vol.name}</p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <div className={`w-1.5 h-1.5 rounded-full ${vol.status === 'On Task' ? 'bg-orange-500' : vol.status === 'En Route' ? 'bg-blue-500' : 'bg-green-500'}`} />
                      <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{vol.status}</span>
                    </div>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${
                    vol.status === 'On Task' ? 'bg-orange-100 text-orange-700' :
                    vol.status === 'En Route' ? 'bg-blue-100 text-blue-700' :
                    'bg-green-100 text-green-700'
                  }`}>
                    {vol.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Incoming Issues */}
      {incomingTasks.length > 0 && (
        <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border`}>
          <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-100'}`}>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
              <h3 className={`font-medium ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Incoming Issues</h3>
            </div>
            <span className="text-xs px-2 py-0.5 bg-blue-100 text-blue-700 rounded-full">{incomingTasks.length} pending</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0 divide-y md:divide-y-0 md:divide-x max-h-36 overflow-y-auto">
            {incomingTasks.map(task => (
              <div key={task.id} className={`p-4 ${isDark ? 'hover:bg-gray-750' : 'hover:bg-gray-50'} transition-colors`}>
                <p className={`text-sm font-medium ${isDark ? 'text-gray-200' : 'text-gray-800'}`}>{task.title}</p>
                <div className={`flex items-center gap-2 mt-1 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  <span className={`px-1.5 py-0.5 rounded ${task.status === 'Pending' ? 'bg-gray-100 text-gray-600' : 'bg-blue-100 text-blue-600'}`}>
                    {task.status}
                  </span>
                  <span>{task.category}</span>
                  <span>{task.urgency} urgency</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
