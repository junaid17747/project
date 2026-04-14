import { useTheme } from '../../contexts/ThemeContext';

export function VolunteerNotifications() {
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  return (
    <div className="space-y-6">
      <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Notifications</h1>
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>No new notifications</p>
      </div>
    </div>
  );
}
