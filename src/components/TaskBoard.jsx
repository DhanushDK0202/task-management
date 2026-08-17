import React from 'react';
import TaskCard from './TaskCard';
import { Plus } from 'lucide-react';

export default function TaskBoard({ tasks, onEdit, onDelete, onStatusChange, onToggleSubtask, onAddNewInStatus }) {
  const columns = [
    { title: 'To Do', color: '#64748B', bg: '#F1F5F9' },
    { title: 'In Progress', color: 'var(--orange-primary)', bg: 'var(--orange-light)' },
    { title: 'In Review', color: '#8B5CF6', bg: '#F3E8FF' },
    { title: 'Completed', color: '#10B981', bg: '#ECFDF5' },
  ];

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
      gap: '20px',
      alignItems: 'start'
    }}>
      {columns.map((col) => {
        const colTasks = tasks.filter((t) => t.status === col.title);

        return (
          <div
            key={col.title}
            style={{
              background: '#F8FAFC',
              borderRadius: 'var(--radius-xl)',
              border: '1px solid var(--border-color)',
              padding: '16px',
              display: 'flex',
              flexDirection: 'column',
              gap: '14px',
              minHeight: '400px'
            }}
          >
            {/* Column Header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              paddingBottom: '10px',
              borderBottom: '2px solid var(--border-color)'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: col.color }} />
                <h3 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-dark)' }}>
                  {col.title}
                </h3>
                <span style={{
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  background: col.bg,
                  color: col.color,
                  padding: '2px 8px',
                  borderRadius: '12px'
                }}>
                  {colTasks.length}
                </span>
              </div>

              <button
                className="btn btn-ghost btn-sm btn-icon"
                onClick={() => onAddNewInStatus(col.title)}
                title={`Add task to ${col.title}`}
              >
                <Plus size={16} />
              </button>
            </div>

            {/* Column Tasks */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '12px',
              flex: 1
            }}>
              {colTasks.length > 0 ? (
                colTasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    onEdit={onEdit}
                    onDelete={onDelete}
                    onStatusChange={onStatusChange}
                    onToggleSubtask={onToggleSubtask}
                  />
                ))
              ) : (
                <div style={{
                  border: '2px dashed #E2E8F0',
                  borderRadius: 'var(--radius-md)',
                  padding: '32px 16px',
                  textAlign: 'center',
                  color: 'var(--text-muted)',
                  fontSize: '0.85rem'
                }}>
                  No tasks in {col.title}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
