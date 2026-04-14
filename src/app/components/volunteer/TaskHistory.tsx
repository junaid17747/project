import { useIssues } from '../../contexts/IssuesContext';
import { useTheme } from '../../contexts/ThemeContext';

export function TaskHistory() {
  const { issues } = useIssues();
  const { effectiveTheme } = useTheme();
  const isDark = effectiveTheme === 'dark';

  const completedTasks = issues.filter(i => i.assignedVolunteerId === 'v1' && i.status === 'Completed');

  return (
    <div className="space-y-6">
      <h1 className={`text-3xl ${isDark ? 'text-gray-100' : 'text-gray-900'}`}>Activity History</h1>
      <div className={`${isDark ? 'bg-gray-800 border-gray-700' : 'bg-white border-gray-200'} rounded-xl shadow-sm border p-6`}>
        {completedTasks.length === 0 ? (
          <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>No completed tasks yet</p>
        ) : (
          <ul className="space-y-3">
            {completedTasks.map(task => (
              <li key={task.id} className={`p-4 ${isDark ? 'bg-gray-700' : 'bg-gray-50'} rounded-lg`}>
                <h3 className={isDark ? 'text-gray-200' : 'text-gray-900'}>{task.title}</h3>
                <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>Completed on {task.completedDate || task.date}</p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
