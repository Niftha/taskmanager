import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTasks } from '../context/TaskContext';
import { mockStats } from '../data/mockData';
import StatsCard from './StatsCard';

const Dashboard = () => {
  const { tasks } = useTasks();
  
  const taskStats = useMemo(() => {
    const totalTasks = tasks.length;
    const pendingTasks = tasks.filter(task => task.status === 'pending').length;
    const completedTasks = tasks.filter(task => task.status === 'completed').length;
    const highPriorityTasks = tasks.filter(task => task.priority === 'high').length;
    
    return [
      {
        title: 'Total Tasks',
        value: totalTasks.toString(),
        change: '',
        trend: 'none',
        icon: 'M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10'
      },
      {
        title: 'Pending Tasks',
        value: pendingTasks.toString(),
        change: '',
        trend: 'none',
        icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z'
      },
      {
        title: 'Completed Tasks',
        value: completedTasks.toString(),
        change: '',
        trend: 'none',
        icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z'
      },
      {
        title: 'High Priority',
        value: highPriorityTasks.toString(),
        change: '',
        trend: 'none',
        icon: 'M13 10V3L4 14h7v7l9-11h-7z'
      }
    ];
  }, [tasks]);
  
  // Get upcoming tasks (due in the next 7 days)
  const upcomingTasks = useMemo(() => {
    const today = new Date();
    const next7Days = new Date();
    next7Days.setDate(today.getDate() + 7);
    
    return tasks
      .filter(task => {
        const dueDate = new Date(task.dueDate);
        return task.status === 'Pending' && dueDate >= today && dueDate <= next7Days;
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 5); // Get top 5
  }, [tasks]);
  
  // Get overdue tasks
  const overdueTasks = useMemo(() => {
    const today = new Date();
    
    return tasks
      .filter(task => {
        const dueDate = new Date(task.dueDate);
        return task.status === 'Pending' && dueDate < today;
      })
      .sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate))
      .slice(0, 5); // Get top 5
  }, [tasks]);
  
  // Format date for display
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };
  
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600 mt-1">Welcome to your task management dashboard</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {taskStats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Upcoming Tasks */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Upcoming Tasks</h2>
            <Link to="/tasks" className="text-sm text-indigo-600 hover:text-indigo-800">View all</Link>
          </div>
          
          {upcomingTasks.length > 0 ? (
            <div className="space-y-3">
              {upcomingTasks.map(task => (
                <div key={task.id} className="flex items-start p-3 border-b border-gray-100 last:border-b-0">
                  <div className={`flex-shrink-0 w-3 h-3 mt-1.5 rounded-full ${task.priority === 'High' ? 'bg-red-500' : task.priority === 'Medium' ? 'bg-yellow-500' : 'bg-green-500'}`}></div>
                  <div className="ml-3 flex-grow">
                    <Link to={`/tasks/edit/${task.id}`} className="text-sm font-medium text-gray-900 hover:text-indigo-600">{task.title}</Link>
                    <p className="text-xs text-gray-500 mt-1">Due: {formatDate(task.dueDate)}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${task.priority === 'High' ? 'bg-red-100 text-red-800' : task.priority === 'Medium' ? 'bg-yellow-100 text-yellow-800' : 'bg-green-100 text-green-800'}`}>
                      {task.priority}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-500 py-4 text-center">No upcoming tasks in the next 7 days</div>
          )}
        </div>
        
        {/* Overdue Tasks */}
        <div className="bg-white shadow rounded-lg p-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Overdue Tasks</h2>
            <Link to="/tasks" className="text-sm text-indigo-600 hover:text-indigo-800">View all</Link>
          </div>
          
          {overdueTasks.length > 0 ? (
            <div className="space-y-3">
              {overdueTasks.map(task => (
                <div key={task.id} className="flex items-start p-3 border-b border-gray-100 last:border-b-0">
                  <div className="flex-shrink-0 w-3 h-3 mt-1.5 rounded-full bg-red-500"></div>
                  <div className="ml-3 flex-grow">
                    <Link to={`/tasks/edit/${task.id}`} className="text-sm font-medium text-gray-900 hover:text-indigo-600">{task.title}</Link>
                    <p className="text-xs text-gray-500 mt-1">Due: {formatDate(task.dueDate)}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      Overdue
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-sm text-gray-500 py-4 text-center">No overdue tasks</div>
          )}
        </div>
      </div>
      
      {/* Recent Activity */}
      <div className="bg-white shadow rounded-lg p-6">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Link to="/tasks/add" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-colors">
            <svg className="w-6 h-6 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            <span className="text-gray-800 font-medium">Add New Task</span>
          </Link>
          
          <Link to="/tasks" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-colors">
            <svg className="w-6 h-6 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <span className="text-gray-800 font-medium">View All Tasks</span>
          </Link>
          
          <Link to="/tasks" className="flex items-center justify-center p-4 border border-gray-200 rounded-lg hover:bg-indigo-50 hover:border-indigo-300 transition-colors">
            <svg className="w-6 h-6 text-indigo-600 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-gray-800 font-medium">View Completed</span>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;