import { createContext, useContext, useState, ReactNode } from 'react';

export interface Issue {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  urgency: string;
  status: string;
  date: string;
  images: string[];
  assignedNGO?: string;
  assignedVolunteer?: string;
  assignedVolunteerId?: string;
  reportedBy?: string;
  completedDate?: string;
  proofImages?: string[];
  volunteerNotes?: string;
  deadline?: string;
  distance?: string; // Distance from volunteer
  priority?: 'High' | 'Medium' | 'Low'; // Task priority
  reportedTime?: string; // When the task was reported
  ngoContact?: string; // NGO contact info
}

interface IssuesContextType {
  issues: Issue[];
  addIssue: (issue: Omit<Issue, 'id' | 'status' | 'date' | 'reportedBy'>, reportedBy?: string) => void;
  updateIssue: (id: string, updates: Partial<Issue>) => void;
  getIssue: (id: string) => Issue | undefined;
}

const IssuesContext = createContext<IssuesContextType | undefined>(undefined);

export function IssuesProvider({ children }: { children: ReactNode }) {
  const [issues, setIssues] = useState<Issue[]>([
    {
      id: '1',
      title: 'Broken streetlight on Main Street',
      description: 'The streetlight at the corner of Main Street and 5th Avenue has been non-functional for the past week.',
      location: 'Main Street & 5th Avenue, Downtown',
      category: 'Infrastructure',
      status: 'Assigned',
      date: '2026-04-10',
      urgency: 'High',
      images: [],
      assignedNGO: 'City Infrastructure Foundation',
      assignedVolunteer: 'John Smith',
      assignedVolunteerId: 'v1',
      reportedBy: 'Citizen User',
      deadline: '2026-04-15',
      distance: '2.3 km',
      priority: 'High',
      reportedTime: '3 hours ago',
      ngoContact: 'contact@cityinfra.org',
    },
    {
      id: '2',
      title: 'Food shortage in community center',
      description: 'Community center running low on food supplies for distribution.',
      location: 'Community Center, Block A',
      category: 'Food',
      status: 'Completed',
      date: '2026-04-11',
      urgency: 'High',
      images: [],
      reportedBy: 'Citizen User',
      distance: '1.5 km',
      priority: 'High',
      reportedTime: '2 days ago',
    },
    {
      id: '3',
      title: 'Medical supplies needed at clinic',
      description: 'Local health clinic requires emergency medical supplies.',
      location: 'Health Clinic, Sector 5',
      category: 'Health',
      status: 'Accepted',
      date: '2026-04-10',
      urgency: 'Medium',
      images: [],
      reportedBy: 'Citizen User',
      distance: '3.8 km',
      priority: 'Medium',
      reportedTime: '5 hours ago',
      deadline: '2026-04-14',
      assignedNGO: 'Health Aid Foundation',
      ngoContact: 'help@healthaid.org',
    },
    {
      id: '4',
      title: 'Road damage after heavy rain',
      description: 'Major road damage causing traffic issues.',
      location: 'Highway 101, Mile 45',
      category: 'Infrastructure',
      status: 'Pending',
      date: '2026-04-09',
      urgency: 'Low',
      images: [],
      reportedBy: 'Citizen User',
      distance: '7.2 km',
      priority: 'Low',
      reportedTime: '1 day ago',
    },
  ]);

  const addIssue = (issueData: Omit<Issue, 'id' | 'status' | 'date' | 'reportedBy'>, reportedBy: string = 'Citizen User') => {
    const newIssue: Issue = {
      ...issueData,
      id: Date.now().toString(),
      status: 'Pending',
      date: new Date().toISOString().split('T')[0],
      reportedBy,
    };
    setIssues((prev) => [newIssue, ...prev]);
  };

  const updateIssue = (id: string, updates: Partial<Issue>) => {
    setIssues((prev) =>
      prev.map((issue) => (issue.id === id ? { ...issue, ...updates } : issue))
    );
  };

  const getIssue = (id: string) => {
    return issues.find((issue) => issue.id === id);
  };

  return (
    <IssuesContext.Provider value={{ issues, addIssue, updateIssue, getIssue }}>
      {children}
    </IssuesContext.Provider>
  );
}

export function useIssues() {
  const context = useContext(IssuesContext);
  if (context === undefined) {
    throw new Error('useIssues must be used within an IssuesProvider');
  }
  return context;
}