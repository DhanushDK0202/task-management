import React from 'react';
import { Calendar, CheckCircle2, Edit3, Trash2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TaskList({ tasks, onEdit, onDelete, onStatusChange }) {
  const priorityClassMap = {
    Low: 'badge-low',
    Medium: 'badge-medium',
    High: 'badge-high',
    Urgent: 'badge-urgent',
  };

  const handleToggleComplete = (task) => {
    const isDone = task.status === 'Completed';
    const newStatus = isDone ? 'To Do' : 'Completed';
    if (newStatus === 'Completed') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FF6B00', '#FF8800', '#10B981', '#FFFFFF'],
      });
    }
    onStatusChange(task.id, newStatus);
  };

  if (!tasks || tasks.length === 0) {
    return (
      <div style={{
        background: 'var(--bg-surface)',
        borderRadius: 'var(--radius-xl)',
        border: '1px solid var(--border-color)',
        padding: '48px 24px',
        textAlign: 'center',
        color: 'var(--text-muted)'
      }}>
        <p style={{ fontSize: '1.1rem', fontWeight: 600 }}>No tasks match your search or filter</p>
        <p style={{ fontSize: '0.875rem', marginTop: '4px' }}>Try adjusting your search criteria or create a new task.</p>
      </div>
    );
  }

  return (
    <div style={{
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-xl)',
      border: '1px solid var(--border-color)',
      boxShadow: 'var(--shadow-sm)',
      overflow: 'hidden'
    }}>
      <div style={{ overflowX: 'auto' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{
              background: 'var(--bg-subtle)',
              borderBottom: '1px solid var(--border-color)',
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--text-muted)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}>
              <th style={{ padding: '14px 18px', width: '50px' }}>Done</th>
              <th style={{ padding: '14px 18px' }}>Task Title & Category</th>
              <th style={{ padding: '14px 18px' }}>Status</th>
              <th style={{ padding: '14px 18px' }}>Priority</th>
              <th style={{ padding: '14px 18px' }}>Due Date</th>
              <th style={{ padding: '14px 18px', textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {tasks.map((task) => {
              const isDone = task.status === 'Completed';
              const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && !isDone;

              return (
                <tr
                  key={task.id}
                  style={{
                    borderBottom: '1px solid var(--border-color)',
                    transition: 'background 0.15s ease',
                    opacity: isDone ? 0.75 : 1,
                  }}
                >
                  {/* Complete Checkbox */}
                  <td style={{ padding: '14px 18px' }}>
                    <button
                      className="btn btn-ghost btn-sm btn-icon"
                      onClick={() => handleToggleComplete(task)}
                      title={isDone ? 'Mark as To Do' : 'Mark as Completed'}
                    >
                      <CheckCircle2
                        size={20}
                        style={{ color: isDone ? '#10B981' : 'var(--border-hover)' }}
                      />
                    </button>
                  </td>

                  {/* Title & Description */}
                  <td style={{ padding: '14px 18px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{
                          fontWeight: 700,
                          fontSize: '0.95rem',
                          color: 'var(--text-dark)',
                          textDecoration: isDone ? 'line-through' : 'none'
                        }}>
                          {task.title}
                        </span>
                        <span className="badge badge-category" style={{ fontSize: '0.7rem' }}>
                          {task.category || 'General'}
                        </span>
                      </div>
                      {task.description && (
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                          {task.description}
                        </p>
                      )}
                    </div>
                  </td>

                  {/* Status Dropdown / Badge */}
                  <td style={{ padding: '14px 18px' }}>
                    <select
                      className="form-control"
                      value={task.status}
                      onChange={(e) => onStatusChange(task.id, e.target.value)}
                      style={{
                        padding: '4px 28px 4px 10px',
                        fontSize: '0.8rem',
                        height: '32px',
                        fontWeight: 600,
                        borderColor: task.status === 'In Progress' ? 'var(--orange-border)' : 'var(--border-color)',
                        background: task.status === 'In Progress' ? 'var(--orange-light)' : 'var(--bg-surface)',
                        color: task.status === 'In Progress' ? 'var(--orange-primary)' : 'var(--text-dark)',
                      }}
                    >
                      <option value="To Do">To Do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="In Review">In Review</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </td>

                  {/* Priority */}
                  <td style={{ padding: '14px 18px' }}>
                    <span className={`badge ${priorityClassMap[task.priority] || 'badge-medium'}`}>
                      {task.priority}
                    </span>
                  </td>

                  {/* Due Date */}
                  <td style={{ padding: '14px 18px', fontSize: '0.85rem' }}>
                    {task.dueDate ? (
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '4px',
                        color: isOverdue ? '#EF4444' : 'var(--text-main)',
                        fontWeight: isOverdue ? 700 : 500
                      }}>
                        <Calendar size={14} />
                        {new Date(task.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    ) : (
                      <span style={{ color: 'var(--text-muted)' }}>-</span>
                    )}
                  </td>

                  {/* Actions */}
                  <td style={{ padding: '14px 18px', textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => onEdit(task)}
                        title="Edit Task"
                      >
                        <Edit3 size={16} />
                      </button>
                      <button
                        className="btn btn-danger-ghost btn-sm"
                        onClick={() => onDelete(task.id)}
                        title="Delete Task"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
