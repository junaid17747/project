import { useState } from 'react';
import { Home, FileText, AlertCircle, Bell, Settings, LogOut, Search, Menu, X, Users } from 'lucide-react';
import logoImage from '../../../imports/WhatsApp_Image_2026-04-12_at_13.56.31.jpeg';
import { DashboardHome } from './DashboardHome';
import { ReportIssue } from './ReportIssue';
import { MyIssues } from './MyIssues';
import { IssueDetails } from './IssueDetails';
import { Notifications } from './Notifications';
import { SettingsPage } from './SettingsPage';
import { LocalityIssues } from './LocalityIssues';
import { LanguageSelector } from '../shared/LanguageSelector';
import { useTheme } from '../../contexts/ThemeContext';
import { useUser } from '../../contexts/UserContext';
import { useLanguage } from '../../contexts/LanguageContext';

interface CitizenDashboardProps {
  onLogout: () => void;
}

type PageType = 'dashboard' | 'report' | 'my-issues' | 'issue-details' | 'notifications' | 'settings' | 'locality-issues';

export function CitizenDashboard({ onLogout }: CitizenDashboardProps) {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [selectedIssueId, setSelectedIssueId] = useState<string | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const { effectiveTheme } = useTheme();
  const { userProfile } = useUser();
  const { t } = useLanguage();

  const isDark = effectiveTheme === 'dark';

  const menuItems = [
    { id: 'dashboard', label: t('dashboard'), icon: Home },
    { id: 'report', label: t('reportIssue'), icon: FileText },
    { id: 'my-issues', label: t('myIssues'), icon: AlertCircle },
    { id: 'locality-issues', label: t('localityIssues'), icon: Users },
    { id: 'notifications', label: t('notifications'), icon: Bell },
    { id: 'settings', label: t('settings'), icon: Settings },
  ];

  const handleViewIssueDetails = (issueId: string) => {
    setSelectedIssueId(issueId);
    setCurrentPage('issue-details');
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
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-[#3B82F6] text-white'
                      : isDark
                      ? 'text-gray-300 hover:bg-gray-700'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5 flex-shrink-0" />
                  <span className="text-sm">{item.label}</span>
                  {item.id === 'locality-issues' && (
                    <span className={`ml-auto text-xs px-1.5 py-0.5 rounded-full ${isActive ? 'bg-white/20 text-white' : 'bg-green-100 text-green-700'}`}>
                      New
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
                  placeholder={t('searchIssues')}
                  className={`bg-transparent outline-none w-full ${isDark ? 'text-gray-200 placeholder-gray-500' : 'text-gray-700 placeholder-gray-400'}`}
                />
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Language Selector */}
              <LanguageSelector />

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
                    {userProfile.fullName.charAt(0)}
                  </div>
                )}
                <div className="hidden md:block">
                  <p className={`text-sm ${isDark ? 'text-gray-200' : 'text-gray-900'}`}>{userProfile.fullName}</p>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>{userProfile.email}</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className={`flex-1 overflow-y-auto p-6 ${isDark ? 'bg-gray-900' : 'bg-gray-50'}`}>
          {currentPage === 'dashboard' && <DashboardHome onViewIssue={handleViewIssueDetails} />}
          {currentPage === 'report' && <ReportIssue />}
          {currentPage === 'my-issues' && <MyIssues onViewDetails={handleViewIssueDetails} />}
          {currentPage === 'locality-issues' && <LocalityIssues onViewDetails={handleViewIssueDetails} />}
          {currentPage === 'issue-details' && selectedIssueId && (
            <IssueDetails issueId={selectedIssueId} onBack={() => setCurrentPage('my-issues')} />
          )}
          {currentPage === 'notifications' && <Notifications />}
          {currentPage === 'settings' && <SettingsPage />}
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
