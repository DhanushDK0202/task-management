import React from 'react';
import { Calendar, CheckSquare, Edit3, Trash2, CheckCircle2, Clock } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TaskCard({ task, onEdit, onDelete, onStatusChange, onToggleSubtask }) {
  const { id, title, description, status, priority, category, dueDate, subtasks = [] } = task;

  const isCompleted = status === 'Completed';

  // Subtask calculations
  const totalSubtasks = subtasks.length;
  const completedSubtasks = subtasks.filter((s) => s.completed).length;
  const subtaskProgress = totalSubtasks > 0 ? Math.round((completedSubtasks / totalSubtasks) * 100) : 0;

  // Due date formatting & overdue check
  const formatDueDate = (dateStr) => {
    if (!dateStr) return null;
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = dueDate && new Date(dueDate) < new Date() && !isCompleted;

  // Handle quick completion click
  const handleToggleComplete = (e) => {
    e.stopPropagation();
    const newStatus = isCompleted ? 'To Do' : 'Completed';
    if (newStatus === 'Completed') {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.7 },
        colors: ['#FF6B00', '#FF8800', '#10B981', '#FFFFFF'],
      });
    }
    onStatusChange(id, newStatus);
  };

  const priorityClassMap = {
    Low: 'badge-low',
    Medium: 'badge-medium',
    High: 'badge-high',
    Urgent: 'badge-urgent',
  };

  return (
    <div className="animate-fade" style={{
      background: 'var(--bg-surface)',
      borderRadius: 'var(--radius-lg)',
      border: isCompleted ? '1px solid #E2E8F0' : isOverdue ? '1px solid #FECACA' : '1px solid var(--border-color)',
      padding: '16px 18px',
      boxShadow: 'var(--shadow-sm)',
      display: 'flex',
      flexDirection: 'column',
      gap: '12px',
      transition: 'all 0.2s ease',
      position: 'relative',
      opacity: isCompleted ? 0.85 : 1,
    }}>
      {/* Top Header: Priority Badge & Category */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span className={`badge ${priorityClassMap[priority] || 'badge-medium'}`}>
            {priority}
          </span>
          <span className="badge badge-category">
            {category || 'General'}
          </span>
        </div>

        {/* Quick Complete Button */}
        <button
          className={`btn btn-sm ${isCompleted ? 'btn-secondary' : 'btn-ghost'}`}
          onClick={handleToggleComplete}
          title={isCompleted ? 'Mark as To Do' : 'Mark as Completed'}
          style={{
            padding: '4px 8px',
            color: isCompleted ? '#10B981' : 'var(--text-muted)',
            borderColor: isCompleted ? '#A7F3D0' : 'transparent',
          }}
        >
          <CheckCircle2 size={16} style={{ color: isCompleted ? '#10B981' : 'var(--text-muted)' }} />
          <span style={{ fontSize: '0.75rem' }}>{isCompleted ? 'Done' : 'Complete'}</span>
        </button>
      </div>

      {/* Task Title & Description */}
      <div>
        <h4 style={{
          fontSize: '1rem',
          fontWeight: 700,
          color: 'var(--text-dark)',
          lineHeight: '1.3',
          textDecoration: isCompleted ? 'line-through' : 'none',
        }}>
          {title}
        </h4>
        {description && (
          <p style={{
            fontSize: '0.85rem',
            color: 'var(--text-muted)',
            marginTop: '6px',
            lineClamp: 2,
            display: '-webkit-box',
            WebkitLineClamp: 2,
            WebkitBoxOrient: 'vertical',
            overflow: 'hidden'
          }}>
            {description}
          </p>
        )}
      </div>

      {/* Subtask Checklist Summary */}
      {totalSubtasks > 0 && (
        <div style={{
          background: 'var(--bg-subtle)',
          padding: '10px 12px',
          borderRadius: 'var(--radius-md)',
          display: 'flex',
          flexDirection: 'column',
          gap: '6px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-dark)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <CheckSquare size={13} style={{ color: 'var(--orange-primary)' }} />
              Subtasks
            </span>
            <span>{completedSubtasks}/{totalSubtasks} ({subtaskProgress}%)</span>
          </div>
          <div style={{ width: '100%', height: '5px', background: '#CBD5E1', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{
              width: `${subtaskProgress}%`,
              height: '100%',
              background: 'var(--gradient-orange)',
              borderRadius: '3px',
              transition: 'width 0.3s ease'
            }} />
          </div>

          {/* Subtask items preview */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', marginTop: '4px' }}>
            {subtasks.map((st) => (
              <label key={st.id} style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.8rem',
                color: st.completed ? 'var(--text-muted)' : 'var(--text-dark)',
                textDecoration: st.completed ? 'line-through' : 'none',
                cursor: 'pointer'
              }}>
                <input
                  type="checkbox"
                  checked={st.completed}
                  onChange={() => onToggleSubtask(id, st.id)}
                  style={{ accentColor: 'var(--orange-primary)', cursor: 'pointer' }}
                />
                <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                  {st.title}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Card Footer: Due Date & Actions */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '8px',
        borderTop: '1px solid var(--bg-subtle)'
      }}>
        {/* Due Date Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.775rem' }}>
          {dueDate ? (
            <span style={{
              display: 'flex',
              alignItems: 'center',
              gap: '4px',
              fontWeight: 600,
              color: isOverdue ? '#EF4444' : isCompleted ? 'var(--text-muted)' : 'var(--orange-primary)',
              background: isOverdue ? '#FEF2F2' : 'var(--orange-light)',
              padding: '3px 8px',
              borderRadius: '6px',
              border: isOverdue ? '1px solid #FECACA' : '1px solid var(--orange-border)'
            }}>
              <Calendar size={13} />
              {isOverdue ? `Overdue (${formatDueDate(dueDate)})` : formatDueDate(dueDate)}
            </span>
          ) : (
            <span style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>No due date</span>
          )}
        </div>

        {/* Edit & Delete Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
          <button
            className="btn btn-ghost btn-sm"
            onClick={() => onEdit(task)}
            title="Edit Task"
            style={{ padding: '6px' }}
          >
            <Edit3 size={15} />
          </button>
          <button
            className="btn btn-danger-ghost btn-sm"
            onClick={() => onDelete(id)}
            title="Delete Task"
            style={{ padding: '6px' }}
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>
    </div>
  );
}
