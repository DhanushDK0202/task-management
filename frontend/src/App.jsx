import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import FilterBar from './components/FilterBar';
import TaskBoard from './components/TaskBoard';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import { api } from './services/api';
import { RefreshCw } from 'lucide-react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, inProgress: 0, overdue: 0, completionRate: 0 });
  const [loading, setLoading] = useState(true);
  const [isServerConnected, setIsServerConnected] = useState(false);

  const [viewMode, setViewMode] = useState('board');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [initialModalStatus, setInitialModalStatus] = useState('To Do');

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const filters = {
        search: searchTerm,
        status: selectedStatus,
        priority: selectedPriority,
        category: selectedCategory,
        sortBy,
      };

      const [fetchedTasks, fetchedStats] = await Promise.all([
        api.getTasks(filters),
        api.getStats().catch(() => null),
      ]);

      setTasks(fetchedTasks || []);
      if (fetchedStats) setStats(fetchedStats);
      setIsServerConnected(true);
    } catch (err) {
      console.warn('API unavailable, switching to local state driver:', err.message);
      setIsServerConnected(false);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedStatus, selectedPriority, selectedCategory, sortBy]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleOpenNewTaskModal = (status = 'To Do') => {
    setTaskToEdit(null);
    setInitialModalStatus(status);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  const handleSaveTask = async (taskPayload) => {
    try {
      if (taskToEdit) {
        const updated = await api.updateTask(taskToEdit.id, taskPayload);
        setTasks((prev) => prev.map((t) => (t.id === taskToEdit.id ? updated : t)));
      } else {
        const created = await api.createTask(taskPayload);
        setTasks((prev) => [created, ...prev]);
      }
      loadData();
    } catch (err) {
      console.error('Error saving task:', err);
    }
  };

  const handleStatusChange = async (taskId, newStatus) => {
    try {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, status: newStatus } : t))
      );
      await api.updateTaskStatus(taskId, newStatus);
      loadData();
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  const handleToggleSubtask = async (taskId, subtaskId) => {
    const task = tasks.find((t) => t.id === taskId);
    if (!task) return;

    const updatedSubtasks = task.subtasks.map((st) =>
      st.id === subtaskId ? { ...st, completed: !st.completed } : st
    );

    try {
      setTasks((prev) =>
        prev.map((t) => (t.id === taskId ? { ...t, subtasks: updatedSubtasks } : t))
      );
      await api.updateTask(taskId, { ...task, subtasks: updatedSubtasks });
      loadData();
    } catch (err) {
      console.error('Failed to toggle subtask:', err);
    }
  };

  const handleDeleteTask = async (taskId) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;
    try {
      setTasks((prev) => prev.filter((t) => t.id !== taskId));
      await api.deleteTask(taskId);
      loadData();
    } catch (err) {
      console.error('Failed to delete task:', err);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header
        onOpenNewTaskModal={() => handleOpenNewTaskModal('To Do')}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isServerConnected={isServerConnected}
      />

      <main className="app-container">
        <StatsOverview stats={stats} />

        <FilterBar
          viewMode={viewMode}
          setViewMode={setViewMode}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
          selectedPriority={selectedPriority}
          setSelectedPriority={setSelectedPriority}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
          sortBy={sortBy}
          setSortBy={setSortBy}
        />

        {loading && tasks.length === 0 ? (
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '60px 20px',
            color: 'var(--orange-primary)'
          }}>
            <RefreshCw className="animate-spin" size={32} style={{ animation: 'spin 1s linear infinite' }} />
            <p style={{ marginTop: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Loading tasks...</p>
          </div>
        ) : viewMode === 'board' ? (
          <TaskBoard
            tasks={tasks}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
            onToggleSubtask={handleToggleSubtask}
            onAddNewInStatus={handleOpenNewTaskModal}
          />
        ) : (
          <TaskList
            tasks={tasks}
            onEdit={handleOpenEditModal}
            onDelete={handleDeleteTask}
            onStatusChange={handleStatusChange}
          />
        )}
      </main>

      <TaskModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTask}
        taskToEdit={taskToEdit}
        initialStatus={initialModalStatus}
      />
    </div>
  );
}
