// Mock data for the Task Manager application
export const mockTasks = [
  {
    id: '1',
    title: 'Complete Project Proposal',
    description: 'Finish the project proposal document for the client meeting',
    dueDate: '2025-08-10',
    priority: 'High',
    status: 'Pending'
  },
  {
    id: '2',
    title: 'Review Code Changes',
    description: 'Review pull request #123 on GitHub',
    dueDate: '2025-08-07',
    priority: 'Medium',
    status: 'Pending'
  },
  {
    id: '3',
    title: 'Update Documentation',
    description: 'Update API documentation with new endpoints',
    dueDate: '2025-08-12',
    priority: 'Low',
    status: 'Completed'
  },
  {
    id: '4',
    title: 'Fix Bug in Authentication',
    description: 'Address the login issue reported by users',
    dueDate: '2025-08-06',
    priority: 'High',
    status: 'Pending'
  },
  {
    id: '5',
    title: 'Prepare for Team Meeting',
    description: 'Create slides for the weekly team meeting',
    dueDate: '2025-08-08',
    priority: 'Medium',
    status: 'Completed'
  },
];

// Mock statistics for dashboard
export const mockStats = [
  {
    title: 'Total Tasks',
    value: '5',
    change: '+2',
    trend: 'up',
    icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
  },
  {
    title: 'Pending Tasks',
    value: '3',
    change: '+1',
    trend: 'up',
    icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: 'Completed Tasks',
    value: '2',
    change: '+1',
    trend: 'up',
    icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
  },
  {
    title: 'High Priority',
    value: '2',
    change: '0',
    trend: 'none',
    icon: 'M13 10V3L4 14h7v7l9-11h-7z'
  }
];

// Mock user for authentication
export const mockUser = {
  id: 'user1',
  name: 'John Doe',
  email: 'john.doe@example.com',
};