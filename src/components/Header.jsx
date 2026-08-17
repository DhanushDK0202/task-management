import React from 'react';
import { CheckSquare, Plus, Search, Server, Sparkles } from 'lucide-react';

export default function Header({ onOpenNewTaskModal, searchTerm, setSearchTerm, isServerConnected }) {
  return (
    <header style={{
      background: 'var(--bg-surface)',
      borderBottom: '1px solid var(--border-color)',
      padding: '16px 24px',
      position: 'sticky',
      top: 0,
      zIndex: 100,
      boxShadow: '0 2px 10px rgba(0, 0, 0, 0.03)'
    }}>
      <div style={{
        maxWidth: '1380px',
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px'
      }}>
        {/* Brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            width: '42px',
            height: '42px',
            borderRadius: '12px',
            background: 'var(--gradient-orange)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: 'var(--shadow-orange)',
            color: '#FFFFFF'
          }}>
            <CheckSquare size={24} strokeWidth={2.5} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <h1 style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: 'var(--text-dark)',
                letterSpacing: '-0.02em'
              }}>
                Task<span style={{ color: 'var(--orange-primary)' }}>Pulse</span>
              </h1>
              <span style={{
                fontSize: '0.7rem',
                padding: '2px 8px',
                background: 'var(--orange-light)',
                color: 'var(--orange-primary)',
                fontWeight: 700,
                borderRadius: '12px',
                border: '1px solid var(--orange-border)'
              }}>
                MERN LOCAL
              </span>
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
              Create, update & track your workflow seamlessly
            </p>
          </div>
        </div>

        {/* Search Bar & Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, maxWidth: '540px' }}>
          <div style={{ position: 'relative', width: '100%' }}>
            <Search size={18} style={{
              position: 'absolute',
              left: '12px',
              top: '50%',
              transform: 'translateY(-50%)',
              color: 'var(--text-muted)'
            }} />
            <input
              type="text"
              className="form-control"
              placeholder="Search tasks, descriptions or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ paddingLeft: '38px', borderRadius: '24px' }}
            />
          </div>
        </div>

        {/* Server status & New Task button */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            fontSize: '0.75rem',
            padding: '6px 12px',
            background: isServerConnected ? '#F0FDF4' : 'var(--orange-light)',
            color: isServerConnected ? '#15803D' : 'var(--orange-primary)',
            borderRadius: '20px',
            border: isServerConnected ? '1px solid #DCFCE7' : '1px solid var(--orange-border)',
            fontWeight: 600
          }}>
            <Server size={14} />
            <span>{isServerConnected ? 'Backend API Connected (Port 5000)' : 'API Local Fallback Active'}</span>
          </div>

          <button className="btn btn-primary" onClick={onOpenNewTaskModal}>
            <Plus size={18} strokeWidth={2.5} />
            <span>Create Task</span>
          </button>
        </div>
      </div>
    </header>
  );
}
