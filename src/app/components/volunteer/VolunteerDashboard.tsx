import { useState } from 'react';
import { Home, ClipboardList, CheckSquare, Activity, Bell, Settings, LogOut, Search, Menu, X, Camera } from 'lucide-react';
import logoImage from '../../../imports/WhatsApp_Image_2026-04-12_at_13.56.31.jpeg';
import { VolunteerHome } from './VolunteerHome';
import { AvailableTasks } from './AvailableTasks';
import { MyTasks } from './MyTasks';
import { TaskHistory } from './TaskHistory';
import { VolunteerNotifications } from './VolunteerNotifications';
import { VolunteerSettings } from './VolunteerSettings';
import { TaskDetails } from './TaskDetails';
import { ReportIssueVolunteer } from './ReportIssueVolunteer';
import { LanguageSelector } from '../shared/LanguageSelector';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';
import { useIssues } from '../../contexts/IssuesContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface VolunteerDashboardProps {
  onLogout: () => void;
}

type PageType = 'dashboard' | 'available-tasks' | 'my-tasks' | 'task-details' | 'history' | 'notifications' | 'settings' | 'report-issue';

export function VolunteerDashboard({ onLogout }: VolunteerDashboardProps) {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [selectedTaskId, setSelectedTaskId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { effectiveTheme } = useTheme();
  const { userProfile } = useUser();
  const { issues } = useIssues();
  const { t } = useLanguage();

  const isDark = effectiveTheme === 'dark';

  const myTasksCount = issues.filter(i => i.assignedVolunteerId === 'v1' && i.status !== 'Completed').length;
  const notificationsCount = 3;

  const menuItems = [
    { id: 'dashboard', label: t('dashboard'), icon: Home, count: null },
    { id: 'available-tasks', label: t('availableTasks'), icon: ClipboardList, count: null },
    { id: 'my-tasks', label: t('myTasks'), icon: CheckSquare, count: myTasksCount },
    { id: 'report-issue', label: t('reportNewIssue'), icon: Camera, count: null, highlight: true },
    { id: 'history', label: t('activity'), icon: Activity, count: null },
    { id: 'notifications', label: t('notifications'), icon: Bell, count: notificationsCount },
    { id: 'settings', label: t('settings'), icon: Settings, count: null },
  ];

  const handleViewTaskDetails = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentPage('task-details');
  };

  const handleLogout = () => {
    setShowLogoutModal(false);
    onLogout();
  };

  return (
    <div className={`flex h-screen ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 z-50 w-64 ${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-r transform transition-transform duration-300 ease-in-out ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className={`flex items-center justify-between p-4 border-b ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <div className="flex items-center justify-center w-full">
              <img src={logoImage} alt="Communi-Link" className="h-16 w-auto object-contain" />
            </div>
            <button
              onClick={() => setIsSidebarOpen(false)}
              className={`md:hidden ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    setCurrentPage(item.id as PageType);
                    setIsSidebarOpen(false);
                  }}
                  className={`w-full flex items-center justify-between gap-3 px-4 py-3 rounded-xl transition-all ${
                    isActive
                      ? 'bg-[#3B82F6] text-white shadow-sm'
                      : (item as any).highlight
                      ? isDark
                        ? 'text-orange-400 hover:bg-orange-900/20 border border-orange-800/30'
                        : 'text-orange-600 hover:bg-orange-50 border border-orange-100'
                      : isDark
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className="w-5 h-5" />
                    <span className="text-sm">{item.label}</span>
                  </div>
                  {item.count !== null && item.count > 0 && (
                    <span className={`px-2 py-0.5 text-xs rounded-full ${
                      isActive
                        ? 'bg-white/20 text-white'
                        : 'bg-red-500 text-white'
                    }`}>
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Logout */}
          <div className={`p-4 border-t ${isDark ? 'border-gray-700' : 'border-gray-200'}`}>
            <button
              onClick={() => setShowLogoutModal(true)}
              className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span>{t('logout')}</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navbar */}
        <header className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} border-b px-6 py-4`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className={`md:hidden ${isDark ? 'text-gray-400 hover:text-gray-200' : 'text-gray-500 hover:text-gray-700'}`}
              >
                <Menu className="w-6 h-6" />
              </button>
              <div className={`hidden md:flex items-center gap-3 ${isDark ? 'bg-gray-700' : 'bg-gray-100'} rounded-lg px-4 py-2 w-80`}>
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder={t('searchTasks')}
                  className={`bg-transparent outline-none w-full ${isDark ? 'text-gray-200 placeholder-gray-500' : 'text-gray-700 placeholder-gray-400'}`}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Selector */}
              <LanguageSelector />

              {/* Quick Report Button */}
              <button
                onClick={() => setCurrentPage('report-issue')}
                className={`hidden md:flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  currentPage === 'report-issue'
                    ? 'bg-orange-500 text-white'
                    : isDark
                    ? 'bg-orange-900/20 text-orange-400 border border-orange-800/30 hover:bg-orange-900/30'
                    : 'bg-orange-50 text-orange-600 border border-orange-100 hover:bg-orange-100'
                }`}
              >
                <Camera className="w-4 h-4" />
                Report Issue
              </button>

              <button
                onClick={() => setCurrentPage('notifications')}
                className={`relative p-2 ${isDark ? 'text-gray-400 hover:text-gray-200 hover:bg-gray-700' : 'text-gray-500 hover:text-gray-700 hover:bg-gray-100'} rounded-lg transition-colors`}
              >
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <div className="flex items-center gap-3">
                {userProfile.profilePhoto ? (
                  <img
                    src={userProfile.profilePhoto}
                    alt="Profile"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 bg-[#3B82F6] rounded-full flex items-center justify-center text-white">
                    V
                  </div>
                )}
                <div className="hidden md:block">
                  <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>Volunteer User</p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>volunteer@demo.com</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className={`flex-1 overflow-y-auto p-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
          {currentPage === 'dashboard' && <VolunteerHome onViewTask={handleViewTaskDetails} />}
          {currentPage === 'available-tasks' && <AvailableTasks onViewTask={handleViewTaskDetails} />}
          {currentPage === 'my-tasks' && <MyTasks onViewTask={handleViewTaskDetails} />}
          {currentPage === 'report-issue' && <ReportIssueVolunteer />}
          {currentPage === 'task-details' && selectedTaskId && (
            <TaskDetails taskId={selectedTaskId} onBack={() => setCurrentPage('my-tasks')} />
          )}
          {currentPage === 'history' && <TaskHistory />}
          {currentPage === 'notifications' && <VolunteerNotifications />}
          {currentPage === 'settings' && <VolunteerSettings />}
        </main>
      </div>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className={`${isDark ? 'bg-gray-800' : 'bg-white'} rounded-2xl p-6 max-w-md w-full`}>
            <h3 className={`text-xl ${isDark ? 'text-gray-100' : 'text-gray-900'} mb-2`}>Confirm Logout</h3>
            <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'} mb-6`}>Are you sure you want to logout?</p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className={`flex-1 px-4 py-2 border ${isDark ? 'border-gray-600 text-gray-300 hover:bg-gray-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'} rounded-lg transition-colors`}
              >
                {t('cancel')}
              </button>
              <button
                onClick={handleLogout}
                className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                {t('logout')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
