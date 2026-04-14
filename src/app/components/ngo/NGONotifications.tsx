import { useState } from 'react';
import { useTheme } from '../../contexts/ThemeContext';
import { useIssues } from '../../contexts/IssuesContext';
import { Bell, AlertCircle, CheckCircle, Users, Clock, Trash2, Check, Filter, X } from 'lucide-react';

interface Notification {
  id: string;
  type: 'new_issue' | 'task_completed' | 'volunteer_assigned' | 'high_priority' | 'system';
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  actionable?: boolean;
  issueId?: string;
}

interface NGONotificationsProps {
  onViewIssue?: (issueId: string) => void;
}

export function NGONotifications({ onViewIssue }: NGONotificationsProps = {}) {
  const { effectiveTheme } = useTheme();
  const { issues } = useIssues();
  const isDark = effectiveTheme === 'dark';
  const [filter, setFilter] = useState<'all' | 'unread'>('all');

  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'high_priority',
      title: 'High Priority Issue Reported',
      message: 'New high-priority issue: "Broken streetlight on Main Street" requires immediate attention.',
      timestamp: '2026-04-13T10:30:00',
      read: false,
      actionable: true,
      issueId: issues.find(i => i.title.includes('streetlight'))?.id
    },
    {
      id: '2',
      type: 'task_completed',
      title: 'Task Completed',
      message: 'Volunteer User completed the task "Food shortage in community center".',
      timestamp: '2026-04-13T09:15:00',
      read: false,
      actionable: false
    },
    {
      id: '3',
      type: 'new_issue',
      title: 'New Issue Reported',
      message: 'Citizen reported: "Medical supplies needed at clinic" in Sector 5.',
      timestamp: '2026-04-12T16:45:00',
      read: true,
      actionable: true,
      issueId: issues.find(i => i.title.includes('Medical'))?.id
    },
    {
      id: '4',
      type: 'volunteer_assigned',
      title: 'Volunteer Assigned',
      message: 'John Smith has been assigned to "Road damage after heavy rain".',
      timestamp: '2026-04-12T14:20:00',
      read: true,
      actionable: false
    },
    {
      id: '5',
      type: 'new_issue',
      title: 'New Issue Reported',
      message: 'Multiple issues reported in downtown area. Review pending.',
      timestamp: '2026-04-12T11:00:00',
      read: true,
      actionable: true,
      issueId: issues[0]?.id
    },
    {
      id: '6',
      type: 'system',
      title: 'System Update',
      message: 'Platform maintenance scheduled for Sunday, 2026-04-20 at 2:00 AM.',
      timestamp: '2026-04-11T08:00:00',
      read: true,
      actionable: false
    },
  ]);

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif => notif.id === id ? { ...notif, read: true } : notif)
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev =>
      prev.map(notif => ({ ...notif, read: true }))
    );
  };

  const deleteNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'high_priority':
        return <AlertCircle className="w-5 h-5 text-red-600" />;
      case 'task_completed':
        return <CheckCircle className="w-5 h-5 text-green-600" />;
      case 'new_issue':
        return <Bell className="w-5 h-5 text-blue-600" />;
      case 'volunteer_assigned':
        return <Users className="w-5 h-5 text-purple-600" />;
      case 'system':
        return <Clock className="w-5 h-5 text-gray-600" />;
      default:
        return <Bell className="w-5 h-5 text-gray-600" />;
    }
  };

  const getNotificationBgColor = (type: Notification['type'], read: boolean) => {
    if (read) {
      return isDark ? 'bg-gray-800' : 'bg-white';
    }
    switch (type) {
      case 'high_priority':
        return isDark ? 'bg-red-900/20' : 'bg-red-50';
      case 'task_completed':
        return isDark ? 'bg-green-900/20' : 'bg-green-50';
      case 'new_issue':
        return isDark ? 'bg-blue-900/20' : 'bg-blue-50';
      case 'volunteer_assigned':
        return isDark ? 'bg-purple-900/20' : 'bg-purple-50';
      default:
        return isDark ? 'bg-gray-800' : 'bg-white';
    }
  };

  const getTimeAgo = (timestamp: string) => {
    const now = new Date('2026-04-13T12:00:00');
    const time = new Date(timestamp);
    const diffMs = now.getTime() - time.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    return `${diffDays}d ago`;
  };

  const filteredNotifications = notifications.filter(notif =>
    filter === 'all' ? true : !notif.read
  );

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Notifications</h1>
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>
            Stay updated with latest activities and alerts
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            onClick={markAllAsRead}
            className="flex items-center gap-2 px-4 py-2 bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors text-sm font-medium"
          >
            <Check className="w-4 h-4" />
            Mark All Read
          </button>
        )}
      </div>

      {/* Stats & Filters */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div className="flex items-center gap-3">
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
            All ({notifications.length})
          </button>
          <button
            onClick={() => setFilter('unread')}
            className={`px-4 py-2 rounded-lg transition-colors ${
              filter === 'unread'
                ? 'bg-[#3B82F6] text-white'
                : isDark
                ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
            }`}
          >
            Unread ({unreadCount})
          </button>
        </div>

        {unreadCount > 0 && (
          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${isDark ? 'bg-blue-900/30 text-blue-400' : 'bg-blue-100 text-blue-700'}`}>
            <Bell className="w-4 h-4" />
            <span className="text-sm font-medium">{unreadCount} new</span>
          </div>
        )}
      </div>

      {/* Notifications List */}
      <div className="space-y-3">
        {filteredNotifications.length === 0 ? (
          <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-12 text-center`}>
            <Bell className={`w-12 h-12 ${isDark ? 'text-gray-600' : 'text-gray-400'} mx-auto mb-3`} />
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} text-lg`}>
              {filter === 'unread' ? 'No unread notifications' : 'No notifications'}
            </p>
          </div>
        ) : (
          filteredNotifications.map((notification) => (
            <div
              key={notification.id}
              className={`${getNotificationBgColor(notification.type, notification.read)} ${isDark ? 'border-gray-700' : 'border-gray-200'} rounded-xl shadow-sm border p-5 hover:shadow-md transition-all ${!notification.read ? 'border-l-4 border-l-blue-500' : ''}`}
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className={`${isDark ? 'bg-gray-700' : 'bg-white'} p-3 rounded-lg flex-shrink-0`}>
                  {getNotificationIcon(notification.type)}
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className={`${isDark ? 'text-gray-200' : 'text-gray-900'} font-semibold`}>
                        {notification.title}
                      </h3>
                      {!notification.read && (
                        <span className="w-2 h-2 bg-blue-500 rounded-full"></span>
                      )}
                    </div>
                    <span className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} whitespace-nowrap`}>
                      {getTimeAgo(notification.timestamp)}
                    </span>
                  </div>

                  <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'} mb-3`}>
                    {notification.message}
                  </p>

                  {/* Actions */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {!notification.read && (
                      <button
                        onClick={() => markAsRead(notification.id)}
                        className="flex items-center gap-1 px-3 py-1.5 text-xs font-medium text-[#3B82F6] hover:bg-blue-100 rounded-lg transition-colors"
                      >
                        <Check className="w-3 h-3" />
                        Mark as Read
                      </button>
                    )}
                    {notification.actionable && notification.issueId && (
                      <button
                        onClick={() => onViewIssue?.(notification.issueId!)}
                        className="px-3 py-1.5 text-xs font-medium bg-[#3B82F6] text-white rounded-lg hover:bg-[#2563EB] transition-colors"
                      >
                        View Details
                      </button>
                    )}
                    <button
                      onClick={() => deleteNotification(notification.id)}
                      className={`flex items-center gap-1 px-3 py-1.5 text-xs font-medium ${isDark ? 'text-gray-400 hover:bg-gray-700' : 'text-gray-600 hover:bg-gray-100'} rounded-lg transition-colors ml-auto`}
                    >
                      <Trash2 className="w-3 h-3" />
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
