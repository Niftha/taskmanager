/*
import React from 'react';
import { useTasks } from '../context/TaskContext';
import { Link } from 'react-router-dom';
import { FiEdit, FiTrash2, FiCheck, FiClock } from 'react-icons/fi';

function TaskList() {
  const { tasks, deleteTask, updateTask, loading, error } = useTasks();

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return '';
    }
  };

  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <span className="px-2 py-1 text-xs text-white bg-green-500 rounded-full">Completed</span>;
      case 'in-progress':
        return <span className="px-2 py-1 text-xs text-white bg-blue-500 rounded-full">In Progress</span>;
      case 'pending':
        return <span className="px-2 py-1 text-xs text-white bg-gray-500 rounded-full">Pending</span>;
      default:
        return null;
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };

  const handleStatusChange = async (task, newStatus) => {
    await updateTask(task._id, { ...task, status: newStatus });
  };

  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };

  if (loading) {
    return <div className="flex justify-center p-6">Loading tasks...</div>;
  }

  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Tasks</h2>
        <Link
          to="/tasks/add"
          className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Add New Task
        </Link>
      </div>

      {error && (
        <div className="p-3 mb-4 text-sm text-white bg-red-500 rounded-md">
          {error}
        </div>
      )}

      {tasks.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-gray-500">No tasks found. Create your first task!</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Task
                </th>
                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Status
                </th>
                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Due Date
                </th>
                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Priority
                </th>
                <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {tasks.map((task) => (
                <tr key={task._id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">{task.title}</div>
                    <div className="text-sm text-gray-500">{task.description}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(task.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{formatDate(task.dueDate)}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
                      {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                    </div>
                  </td>
                  <td className="px-6 py-4 space-x-2 whitespace-nowrap">
                    {task.status !== 'completed' && (
                      <button
                        onClick={() => handleStatusChange(task, 'completed')}
                        className="p-1 text-green-600 hover:text-green-800"
                        title="Mark as Complete"
                      >
                        <FiCheck className="w-5 h-5" />
                      </button>
                    )}
                    {task.status === 'completed' && (
                      <button
                        onClick={() => handleStatusChange(task, 'in-progress')}
                        className="p-1 text-blue-600 hover:text-blue-800"
                        title="Mark as In Progress"
                      >
                        <FiClock className="w-5 h-5" />
                      </button>
                    )}
                    <Link
                      to={`/tasks/edit/${task._id}`}
                      className="p-1 text-indigo-600 hover:text-indigo-800"
                      title="Edit Task"
                    >
                      <FiEdit className="w-5 h-5" />
                    </Link>
                    <button
                      onClick={() => handleDeleteTask(task._id)}
                      className="p-1 text-red-600 hover:text-red-800"
                      title="Delete Task"
                    >
                      <FiTrash2 className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default TaskList;
*/







import React, { useState, useMemo } from 'react';
import { useTasks } from '../context/TaskContext';
import { Link } from 'react-router-dom';
import { FiEdit, FiTrash2, FiCheck, FiClock, FiSearch, FiChevronDown, FiChevronUp } from 'react-icons/fi';

function TaskList() {
  const { tasks, deleteTask, updateTask, loading, error } = useTasks();
  
  // State for search and filters
  const [searchTerm, setSearchTerm] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  
  // State for sorting
  const [sortConfig, setSortConfig] = useState({ key: 'dueDate', direction: 'ascending' });
  
  // State for pagination
  const [currentPage, setCurrentPage] = useState(1);
  const tasksPerPage = 5;
  
  // Get priority color
  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high':
        return 'text-red-600';
      case 'medium':
        return 'text-yellow-600';
      case 'low':
        return 'text-green-600';
      default:
        return '';
    }
  };
  
  // Get status badge
  const getStatusBadge = (status) => {
    switch (status) {
      case 'completed':
        return <span className="px-2 py-1 text-xs text-white bg-green-500 rounded-full">Completed</span>;
      case 'in-progress':
        return <span className="px-2 py-1 text-xs text-white bg-blue-500 rounded-full">In Progress</span>;
      case 'pending':
        return <span className="px-2 py-1 text-xs text-white bg-gray-500 rounded-full">Pending</span>;
      default:
        return null;
    }
  };
  
  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };
  
  // Handle status change
  const handleStatusChange = async (task, newStatus) => {
    await updateTask(task._id, { ...task, status: newStatus });
  };
  
  // Handle task deletion
  const handleDeleteTask = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await deleteTask(id);
    }
  };
  
  // Handle sorting
  const handleSort = (key) => {
    let direction = 'ascending';
    if (sortConfig.key === key && sortConfig.direction === 'ascending') {
      direction = 'descending';
    }
    setSortConfig({ key, direction });
  };
  
  // Get sort indicator
  const getSortIndicator = (key) => {
    if (sortConfig.key !== key) return null;
    return sortConfig.direction === 'ascending' ? <FiChevronUp className="inline ml-1" /> : <FiChevronDown className="inline ml-1" />;
  };
  
  // Apply filters and sorting
  const filteredAndSortedTasks = useMemo(() => {
    // Filter tasks
    let result = tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                           task.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
      const matchesStatus = statusFilter === 'all' || task.status === statusFilter;
      
      return matchesSearch && matchesPriority && matchesStatus;
    });
    
    // Sort tasks
    result.sort((a, b) => {
      if (sortConfig.key === 'dueDate') {
        const dateA = new Date(a.dueDate);
        const dateB = new Date(b.dueDate);
        return sortConfig.direction === 'ascending' ? dateA - dateB : dateB - dateA;
      } else if (sortConfig.key === 'priority') {
        const priorityOrder = { high: 3, medium: 2, low: 1 };
        const priorityA = priorityOrder[a.priority] || 0;
        const priorityB = priorityOrder[b.priority] || 0;
        return sortConfig.direction === 'ascending' ? priorityB - priorityA : priorityA - priorityB;
      }
      return 0;
    });
    
    return result;
  }, [tasks, searchTerm, priorityFilter, statusFilter, sortConfig]);
  
  // Pagination
  const indexOfLastTask = currentPage * tasksPerPage;
  const indexOfFirstTask = indexOfLastTask - tasksPerPage;
  const currentTasks = filteredAndSortedTasks.slice(indexOfFirstTask, indexOfLastTask);
  const totalPages = Math.ceil(filteredAndSortedTasks.length / tasksPerPage);
  
  // Reset pagination when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, priorityFilter, statusFilter, sortConfig]);
  
  // Handle page change
  const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
  // Generate page numbers
  const pageNumbers = [];
  for (let i = 1; i <= totalPages; i++) {
    pageNumbers.push(i);
  }
  
  if (loading) {
    return <div className="flex justify-center p-6">Loading tasks...</div>;
  }
  
  return (
    <div className="p-6 bg-white rounded-lg shadow-md">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
        <h2 className="text-2xl font-bold mb-4 md:mb-0">Tasks</h2>
        <Link
          to="/tasks/add"
          className="px-4 py-2 text-white bg-indigo-600 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          Add New Task
        </Link>
      </div>
      
      {error && (
        <div className="p-3 mb-4 text-sm text-white bg-red-500 rounded-md">
          {error}
        </div>
      )}
      
      {/* Search and Filters */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <FiSearch className="text-gray-400" />
          </div>
          <input
            type="text"
            placeholder="Search tasks..."
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
          >
            <option value="all">All Priorities</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
        
        <div>
          <select
            className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Statuses</option>
            <option value="pending">Pending</option>
            <option value="in-progress">In Progress</option>
            <option value="completed">Completed</option>
          </select>
        </div>
      </div>
      
      {tasks.length === 0 ? (
        <div className="py-8 text-center">
          <p className="text-gray-500">No tasks found. Create your first task!</p>
        </div>
      ) : (
        <>
          {filteredAndSortedTasks.length === 0 ? (
            <div className="py-8 text-center">
              <p className="text-gray-500">No tasks match your filters. Try adjusting your search criteria.</p>
            </div>
          ) : (
            <>
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                        Task
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                        Status
                      </th>
                      <th 
                        scope="col" 
                        className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('dueDate')}
                      >
                        Due Date {getSortIndicator('dueDate')}
                      </th>
                      <th 
                        scope="col" 
                        className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase cursor-pointer hover:bg-gray-100"
                        onClick={() => handleSort('priority')}
                      >
                        Priority {getSortIndicator('priority')}
                      </th>
                      <th scope="col" className="px-6 py-3 text-xs font-medium tracking-wider text-left text-gray-500 uppercase">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {currentTasks.map((task) => (
                      <tr key={task._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm font-medium text-gray-900">{task.title}</div>
                          <div className="text-sm text-gray-500">{task.description}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          {getStatusBadge(task.status)}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="text-sm text-gray-900">{formatDate(task.dueDate)}</div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className={`text-sm font-medium ${getPriorityColor(task.priority)}`}>
                            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
                          </div>
                        </td>
                        <td className="px-6 py-4 space-x-2 whitespace-nowrap">
                          {task.status !== 'completed' && (
                            <button
                              onClick={() => handleStatusChange(task, 'completed')}
                              className="p-1 text-green-600 hover:text-green-800"
                              title="Mark as Complete"
                            >
                              <FiCheck className="w-5 h-5" />
                            </button>
                          )}
                          {task.status === 'completed' && (
                            <button
                              onClick={() => handleStatusChange(task, 'in-progress')}
                              className="p-1 text-blue-600 hover:text-blue-800"
                              title="Mark as In Progress"
                            >
                              <FiClock className="w-5 h-5" />
                            </button>
                          )}
                          <Link
                            to={`/tasks/edit/${task._id}`}
                            className="p-1 text-indigo-600 hover:text-indigo-800"
                            title="Edit Task"
                          >
                            <FiEdit className="w-5 h-5" />
                          </Link>
                          <button
                            onClick={() => handleDeleteTask(task._id)}
                            className="p-1 text-red-600 hover:text-red-800"
                            title="Delete Task"
                          >
                            <FiTrash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              
              {/* Pagination */}
              {totalPages > 1 && (
                <div className="flex items-center justify-between mt-6">
                  <div className="text-sm text-gray-700">
                    Showing <span className="font-medium">{indexOfFirstTask + 1}</span> to{' '}
                    <span className="font-medium">
                      {Math.min(indexOfLastTask, filteredAndSortedTasks.length)}
                    </span>{' '}
                    of <span className="font-medium">{filteredAndSortedTasks.length}</span> results
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => paginate(currentPage - 1)}
                      disabled={currentPage === 1}
                      className={`px-3 py-1 rounded-md ${
                        currentPage === 1
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Previous
                    </button>
                    {pageNumbers.map((number) => (
                      <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={`px-3 py-1 rounded-md ${
                          currentPage === number
                            ? 'bg-indigo-600 text-white'
                            : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                        }`}
                      >
                        {number}
                      </button>
                    ))}
                    <button
                      onClick={() => paginate(currentPage + 1)}
                      disabled={currentPage === totalPages}
                      className={`px-3 py-1 rounded-md ${
                        currentPage === totalPages
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                      }`}
                    >
                      Next
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </>
      )}
    </div>
  );
}

export default TaskList;