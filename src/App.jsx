import React, { useState, useEffect, useCallback } from 'react';
import Header from './components/Header';
import StatsOverview from './components/StatsOverview';
import FilterBar from './components/FilterBar';
import TaskBoard from './components/TaskBoard';
import TaskList from './components/TaskList';
import TaskModal from './components/TaskModal';
import { api } from './services/api';
import { Code, Globe, RefreshCw, Layers } from 'lucide-react';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, completed: 0, inProgress: 0, overdue: 0, completionRate: 0 });
  const [loading, setLoading] = useState(true);
  const [isServerConnected, setIsServerConnected] = useState(false);

  // Filters & Views
  const [viewMode, setViewMode] = useState('board'); // 'board' | 'list'
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('All');
  const [selectedPriority, setSelectedPriority] = useState('All');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('createdAt');

  // Modal controls
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);
  const [initialModalStatus, setInitialModalStatus] = useState('To Do');

  // Fetch tasks and statistics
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
      if (fetchedStats) {
        setStats(fetchedStats);
      }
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

  // Modal open helpers
  const handleOpenNewTaskModal = (status = 'To Do') => {
    setTaskToEdit(null);
    setInitialModalStatus(status);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (task) => {
    setTaskToEdit(task);
    setIsModalOpen(true);
  };

  // Task Action Handlers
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
      // Optimistic update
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
      // Optimistic update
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
      {/* Header */}
      <Header
        onOpenNewTaskModal={() => handleOpenNewTaskModal('To Do')}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        isServerConnected={isServerConnected}
      />

      {/* Main Content Area */}
      <main className="app-container">
        {/* Dashboard Statistics */}
        <StatsOverview stats={stats} />

        {/* Filters and View Switcher */}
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

        {/* Active View: Kanban Board or List View */}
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
            <p style={{ marginTop: '12px', fontWeight: 600, color: 'var(--text-muted)' }}>Syncing tasks from localhost...</p>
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

        {/* Localhost Integration Guide for Embedding in Web Sites */}
        <section style={{
          marginTop: '40px',
          borderRadius: 'var(--radius-xl)',
          border: '1px solid var(--orange-border)',
          padding: '24px',
          boxShadow: 'var(--shadow-sm)',
          background: 'var(--gradient-card-header)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
            <Globe size={22} style={{ color: 'var(--orange-primary)' }} />
            <h3 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-dark)' }}>
              Localhost Website Integration Guide
            </h3>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '16px' }}>
            Since you are running this locally to embed into your custom websites, here are two quick ways to integrate:
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '16px' }}>
            {/* Option A: IFrame Embed */}
            <div style={{
              background: 'var(--bg-subtle)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '8px' }}>
                <Code size={16} style={{ color: 'var(--orange-primary)' }} />
                <span>1. HTML Iframe Embed (Any Website)</span>
              </div>
              <pre style={{
                background: '#0F172A',
                color: '#F8FAFC',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                overflowX: 'auto',
                fontFamily: 'monospace'
              }}>
{`<iframe
  src="http://localhost:5173"
  width="100%"
  height="750px"
  style="border:none; border-radius:16px;"
></iframe>`}
              </pre>
            </div>

            {/* Option B: REST API Direct Integration */}
            <div style={{
              background: 'var(--bg-subtle)',
              padding: '16px',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-color)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-dark)', marginBottom: '8px' }}>
                <Layers size={16} style={{ color: 'var(--orange-primary)' }} />
                <span>2. Express Backend API Direct Fetch</span>
              </div>
              <pre style={{
                background: '#0F172A',
                color: '#F8FAFC',
                padding: '12px',
                borderRadius: '8px',
                fontSize: '0.78rem',
                overflowX: 'auto',
                fontFamily: 'monospace'
              }}>
{`// Fetch tasks in your custom website frontend
const res = await fetch('http://localhost:5000/api/tasks');
const tasks = await res.json();`}
              </pre>
            </div>
          </div>
        </section>
      </main>

      {/* Task Modal Dialog */}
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
