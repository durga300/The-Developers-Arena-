import React, { useState, useEffect } from 'react';
import { CheckSquare, Clock, AlertTriangle, Plus } from 'lucide-react';
import { Task, Category } from '../../types';
import { apiClient } from '../../lib/api';
import { StatsCard } from './StatsCard';
import { TaskCard } from '../tasks/TaskCard';
import { TaskForm } from '../tasks/TaskForm';
import { CategoryManager } from '../categories/CategoryManager';

export const Dashboard: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [selectedTask, setSelectedTask] = useState<Task | undefined>();
  const [isTaskFormOpen, setIsTaskFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [tasksData, categoriesData] = await Promise.all([
        apiClient.getTasks(),
        apiClient.getCategories(),
      ]);
      setTasks(tasksData);
      setCategories(categoriesData);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateTask = async (taskData: Partial<Task>) => {
    try {
      const newTask = await apiClient.createTask(taskData);
      setTasks(prev => [newTask, ...prev]);
      setIsTaskFormOpen(false);
    } catch (error) {
      console.error('Failed to create task:', error);
    }
  };

  const handleUpdateTask = async (taskData: Partial<Task>) => {
    if (!selectedTask) return;
    
    try {
      const updatedTask = await apiClient.updateTask(selectedTask._id, taskData);
      setTasks(prev => prev.map(task => task._id === selectedTask._id ? updatedTask : task));
      setSelectedTask(undefined);
      setIsTaskFormOpen(false);
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleToggleComplete = async (id: string, completed: boolean) => {
    try {
      const updatedTask = await apiClient.updateTask(id, { completed });
      setTasks(prev => prev.map(task => task._id === id ? updatedTask : task));
    } catch (error) {
      console.error('Failed to update task:', error);
    }
  };

  const handleDeleteTask = async (id: string) => {
    try {
      await apiClient.deleteTask(id);
      setTasks(prev => prev.filter(task => task._id !== id));
    } catch (error) {
      console.error('Failed to delete task:', error);
    }
  };

  const handleCreateCategory = async (name: string, color: string) => {
    try {
      const newCategory = await apiClient.createCategory({ name, color });
      setCategories(prev => [...prev, newCategory]);
    } catch (error) {
      console.error('Failed to create category:', error);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    try {
      await apiClient.deleteCategory(id);
      setCategories(prev => prev.filter(cat => cat._id !== id));
    } catch (error) {
      console.error('Failed to delete category:', error);
    }
  };

  const handleEditTask = (task: Task) => {
    setSelectedTask(task);
    setIsTaskFormOpen(true);
  };

  const handleCloseTaskForm = () => {
    setSelectedTask(undefined);
    setIsTaskFormOpen(false);
  };

  // Calculate stats
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter(task => task.completed).length;
  const pendingTasks = totalTasks - completedTasks;
  const highPriorityTasks = tasks.filter(task => task.priority === 'high' && !task.completed).length;

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Tasks"
            value={totalTasks}
            icon={CheckSquare}
            color="bg-gradient-to-br from-blue-500 to-blue-600"
          />
          <StatsCard
            title="Completed"
            value={completedTasks}
            icon={CheckSquare}
            color="bg-gradient-to-br from-green-500 to-green-600"
            subtitle={`${totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0}% done`}
          />
          <StatsCard
            title="Pending"
            value={pendingTasks}
            icon={Clock}
            color="bg-gradient-to-br from-yellow-500 to-orange-500"
          />
          <StatsCard
            title="High Priority"
            value={highPriorityTasks}
            icon={AlertTriangle}
            color="bg-gradient-to-br from-red-500 to-pink-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Tasks Section */}
          <div className="lg:col-span-2">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">Tasks</h2>
              <button
                onClick={() => setIsTaskFormOpen(true)}
                className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl hover:from-blue-600 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
              >
                <Plus className="w-5 h-5" />
                <span>New Task</span>
              </button>
            </div>

            <div className="space-y-4">
              {tasks.length === 0 ? (
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
                  <CheckSquare className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-gray-900 mb-2">No tasks yet</h3>
                  <p className="text-gray-500 mb-6">Create your first task to get started with TaskFlow</p>
                  <button
                    onClick={() => setIsTaskFormOpen(true)}
                    className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all duration-200"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Create Task</span>
                  </button>
                </div>
              ) : (
                tasks.map(task => (
                  <TaskCard
                    key={task._id}
                    task={task}
                    onToggleComplete={handleToggleComplete}
                    onEdit={handleEditTask}
                    onDelete={handleDeleteTask}
                  />
                ))
              )}
            </div>
          </div>

          {/* Categories Section */}
          <div className="lg:col-span-1">
            <CategoryManager
              categories={categories}
              onCreateCategory={handleCreateCategory}
              onDeleteCategory={handleDeleteCategory}
            />
          </div>
        </div>
      </div>

      {/* Task Form Modal */}
      <TaskForm
        task={selectedTask}
        categories={categories}
        onSubmit={selectedTask ? handleUpdateTask : handleCreateTask}
        onCancel={handleCloseTaskForm}
        isOpen={isTaskFormOpen}
      />
    </div>
  );
};