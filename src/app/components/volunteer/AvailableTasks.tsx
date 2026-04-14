import { MapPin, Calendar, Eye, AlertTriangle, Clock, X, Map, List } from 'lucide-react';
import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { useState } from 'react';
import { InteractiveMap, MapMarker } from '../shared/InteractiveMap';

interface AvailableTasksProps {
  onViewTask: (taskId: string) => void;
}

// Demo coordinates for task markers
const taskCoordinates: Record<string, { x: number; y: number }> = {
  '1': { x: 35, y: 28 },
  '2': { x: 62, y: 55 },
  '3': { x: 80, y: 35 },
  '4': { x: 20, y: 68 },
};

export function AvailableTasks({ onViewTask }: AvailableTasksProps) {
  const { issues, updateIssue } = useIssues();
  const { effectiveTheme } = useTheme();
  const { t } = useLanguage();
  const isDark = effectiveTheme === 'dark';
  const [rejectedTasks, setRejectedTasks] = useState<string[]>([]);
  const [viewMode, setViewMode] = useState<'map' | 'list'>('map');
  const [highlightedTask, setHighlightedTask] = useState<string | null>(null);

  const availableTasks = issues.filter(i => i.status === 'Accepted' && !i.assignedVolunteerId && !rejectedTasks.includes(i.id));

  const handleAcceptTask = (taskId: string) => {
    updateIssue(taskId, {
      status: 'Assigned',
      assignedVolunteerId: 'v1',
      assignedVolunteer: 'Volunteer User'
    });
  };

  const handleRejectTask = (taskId: string) => {
    setRejectedTasks([...rejectedTasks, taskId]);
  };

  // Build map markers from available tasks
  const mapMarkers: MapMarker[] = availableTasks.map((task, idx) => ({
    id: task.id,
    x: taskCoordinates[task.id]?.x ?? (20 + idx * 18),
    y: taskCoordinates[task.id]?.y ?? (25 + idx * 14),
    label: task.title,
    type: idx === 0 ? 'nearest' : 'incoming',
    priority: task.priority,
    distance: task.distance,
    category: task.category,
  }));

  const getPriorityBadge = (priority?: 'High' | 'Medium' | 'Low') => {
    switch (priority) {
      case 'High':
        return (
          <div className="flex items-center gap-1 px-2 py-1 bg-red-100 text-red-700 text-xs rounded-full font-medium">
            <AlertTriangle className="w-3 h-3" />
            High Priority
          </div>
        );
      case 'Medium':
        return <span className="px-2 py-1 bg-yellow-100 text-yellow-700 text-xs rounded-full font-medium">Medium Priority</span>;
      case 'Low':
        return <span className="px-2 py-1 bg-green-100 text-green-700 text-xs rounded-full font-medium">Low Priority</span>;
      default:
        return null;
    }
  };

  const getDeadlineStatus = (deadline?: string) => {
    if (!deadline) return null;
    const today = new Date();
    const deadlineDate = new Date(deadline);
    const diffDays = Math.ceil((deadlineDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return <span className="text-xs text-red-600 font-medium">Overdue</span>;
    if (diffDays === 0) return <span className="text-xs text-orange-600 font-medium">Due today</span>;
    if (diffDays <= 2) return <span className="text-xs text-orange-600 font-medium">Due in {diffDays} day{diffDays > 1 ? 's' : ''}</span>;
    return <span className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Due in {diffDays} days</span>;
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-1`}>{t('availableTasks')}</h1>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Discover and accept tasks to help your community</p>
        </div>

        {/* View Toggle */}
        <div className={`flex items-center gap-1 p-1 rounded-xl ${isDark ? 'bg-gray-800 border border-gray-700' : 'bg-gray-100 border border-gray-200'}`}>
          <button
            onClick={() => setViewMode('map')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'map'
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <Map className="w-4 h-4" />
            {t('mapView')}
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              viewMode === 'list'
                ? 'bg-[#3B82F6] text-white shadow-sm'
                : isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            <List className="w-4 h-4" />
            {t('listView')}
          </button>
        </div>
      </div>

      {/* Map View */}
      {viewMode === 'map' && (
        <div className="space-y-4">
          <InteractiveMap
            markers={mapMarkers}
            title={t('tasksNearYou')}
            height="380px"
            showLegend={true}
            userLocation={{ x: 50, y: 50 }}
            onMarkerClick={(marker) => setHighlightedTask(marker.id)}
          />

          {/* Task Cards under map */}
          {availableTasks.length === 0 ? (
            <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-10 text-center`}>
              <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t('noTasksAvailable')}</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-3">
              {availableTasks.map((task, idx) => (
                <div
                  key={task.id}
                  onClick={() => setHighlightedTask(task.id)}
                  className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl border p-4 cursor-pointer transition-all ${
                    highlightedTask === task.id
                      ? 'ring-2 ring-[#3B82F6] shadow-lg'
                      : 'hover:shadow-md'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {/* Distance badge */}
                    <div className={`w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center text-white text-sm font-bold ${
                      idx === 0 ? 'bg-red-500' : 'bg-[#3B82F6]'
                    }`}>
                      {task.distance?.split(' ')[0] || `${idx + 1}km`}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className={`text-sm font-medium truncate ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{task.title}</h3>
                        {idx === 0 && <span className="text-xs px-2 py-0.5 bg-red-100 text-red-600 rounded-full">Nearest ⭐</span>}
                        {getPriorityBadge(task.priority)}
                      </div>
                      <div className={`flex items-center gap-3 text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                        <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{task.location.substring(0, 30)}...</span>
                        {task.distance && <span className="text-[#3B82F6]">📍 {task.distance}</span>}
                      </div>
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <button
                        onClick={(e) => { e.stopPropagation(); handleAcceptTask(task.id); }}
                        className="px-3 py-1.5 bg-[#3B82F6] text-white text-xs rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                      >
                        {t('acceptTask')}
                      </button>
                      <button
                        onClick={(e) => { e.stopPropagation(); onViewTask(task.id); }}
                        className={`px-3 py-1.5 text-xs rounded-lg transition-colors whitespace-nowrap ${isDark ? 'border border-gray-600 text-gray-300 hover:bg-gray-700' : 'border border-gray-300 text-gray-700 hover:bg-gray-50'}`}
                      >
                        {t('viewDetails')}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* List View */}
      {viewMode === 'list' && (
        <div className="grid grid-cols-1 gap-4">
          {availableTasks.length === 0 ? (
            <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-12 text-center`}>
              <p className={isDark ? 'text-gray-400' : 'text-gray-500'}>{t('noTasksAvailable')}</p>
            </div>
          ) : (
            availableTasks.map((task) => (
              <div
                key={task.id}
                className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6 hover:shadow-md transition-shadow`}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3 flex-wrap">
                      <h3 className={`text-lg ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{task.title}</h3>
                      {getPriorityBadge(task.priority)}
                    </div>
                    <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-4`}>{task.description.substring(0, 150)}...</p>
                    <div className={`flex flex-wrap items-center gap-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        <span>{task.location}</span>
                      </div>
                      {task.distance && (
                        <div className="flex items-center gap-1 text-[#3B82F6]">
                          <MapPin className="w-4 h-4" />
                          <span>{task.distance} away</span>
                        </div>
                      )}
                      <span className="px-2 py-1 rounded bg-purple-100 text-purple-700 text-xs">{task.category}</span>
                    </div>
                    <div className={`flex flex-wrap items-center gap-4 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                      <div className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        <span>Reported {task.reportedTime || task.date}</span>
                      </div>
                      {task.deadline && (
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {getDeadlineStatus(task.deadline)}
                        </div>
                      )}
                    </div>
                    {task.assignedNGO && (
                      <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>Posted by: {task.assignedNGO}</p>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      onClick={() => onViewTask(task.id)}
                      className={`flex items-center gap-2 px-4 py-2 border ${isDark ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} rounded-lg transition-colors whitespace-nowrap`}
                    >
                      <Eye className="w-4 h-4" />
                      {t('viewDetails')}
                    </button>
                    <button
                      onClick={() => handleAcceptTask(task.id)}
                      className="px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors whitespace-nowrap"
                    >
                      {t('acceptTask')}
                    </button>
                    <button
                      onClick={() => handleRejectTask(task.id)}
                      className={`flex items-center gap-2 px-4 py-2 ${isDark ? 'text-red-400 hover:bg-red-900/20' : 'text-red-600 hover:bg-red-50'} rounded-lg transition-colors whitespace-nowrap`}
                    >
                      <X className="w-4 h-4" />
                      {t('rejectTask')}
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
