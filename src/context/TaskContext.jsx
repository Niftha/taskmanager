import React, { createContext, useState, useContext, useEffect } from 'react';
import { useAuth } from './AuthContext';

const TaskContext = createContext();

export const useTasks = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ pending: 0, 'in-progress': 0, completed: 0 });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { currentUser } = useAuth();

  // Load tasks when user changes
  useEffect(() => {
    if (currentUser) {
      fetchTasks();
    } else {
      setTasks([]);
      setStats({ pending: 0, 'in-progress': 0, completed: 0 });
    }
  }, [currentUser]);

  // Calculate stats whenever tasks change
  useEffect(() => {
    if (tasks.length > 0) {
      calculateTaskStats();
    }
  }, [tasks]);

  // Fetch all tasks for current user from localStorage
  const fetchTasks = () => {
    try {
      setLoading(true);
      setError('');
      
      // Get tasks from localStorage
      const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      
      // Filter tasks for the current user
      const userTasks = currentUser 
        ? storedTasks.filter(task => task.userId === currentUser.id)
        : [];
        
      setTasks(userTasks);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching tasks:', err);
      setError('Error fetching tasks');
      setLoading(false);
    }
  };

  // Calculate task statistics
  const calculateTaskStats = () => {
    const newStats = tasks.reduce((acc, task) => {
      const status = task.status.toLowerCase();
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    }, { pending: 0, 'in-progress': 0, completed: 0 });
    
    setStats(newStats);
  };

  // Add a new task
  const addTask = async (task) => {
    try {
      setError('');
      
      // Validate task input
      if (!task.title.trim()) {
        setError('Title is required');
        return null;
      }
      
      // Create new task with ID and user ID
      const newTask = {
        _id: Date.now().toString(), // Use timestamp as ID
        userId: currentUser.id,
        title: task.title,
        description: task.description,
        priority: task.priority,
        status: task.status,
        dueDate: task.dueDate,
        createdAt: new Date().toISOString()
      };
      
      // Get existing tasks from localStorage
      const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      
      // Add new task
      const updatedTasks = [...storedTasks, newTask];
      
      // Save to localStorage
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      
      // Update state
      setTasks([...tasks, newTask]);
      
      return newTask;
    } catch (err) {
      console.error('Error creating task:', err);
      setError('Error creating task');
      return null;
    }
  };

  // Update an existing task
  const updateTask = async (id, updatedTask) => {
    try {
      setError('');
      
      // Get existing tasks from localStorage
      const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      
      // Find task index
      const taskIndex = storedTasks.findIndex(task => task._id === id);
      
      if (taskIndex === -1) {
        setError('Task not found');
        return null;
      }
      
      // Update task
      const updatedTaskWithId = {
        ...storedTasks[taskIndex],
        ...updatedTask,
        updatedAt: new Date().toISOString()
      };
      
      // Replace task in array
      storedTasks[taskIndex] = updatedTaskWithId;
      
      // Save to localStorage
      localStorage.setItem('tasks', JSON.stringify(storedTasks));
      
      // Update state
      setTasks(
        tasks.map(task => task._id === id ? updatedTaskWithId : task)
      );
      
      return updatedTaskWithId;
    } catch (err) {
      console.error('Error updating task:', err);
      setError('Error updating task');
      return null;
    }
  };

  // Delete a task
  const deleteTask = async (id) => {
    try {
      setError('');
      
      // Get existing tasks from localStorage
      const storedTasks = JSON.parse(localStorage.getItem('tasks') || '[]');
      
      // Filter out the task to delete
      const updatedTasks = storedTasks.filter(task => task._id !== id);
      
      // Save to localStorage
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      
      // Update state
      setTasks(tasks.filter(task => task._id !== id));
      
      return true;
    } catch (err) {
      console.error('Error deleting task:', err);
      setError('Error deleting task');
      return false;
    }
  };

  // Get a single task
  const getTask = (id) => {
    return tasks.find(task => task._id === id);
  };

  const value = {
    tasks,
    stats,
    addTask,
    updateTask,
    deleteTask,
    getTask,
    fetchTasks,
    loading,
    error
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
};