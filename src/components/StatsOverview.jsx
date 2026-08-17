import React from 'react';
import { CheckCircle2, Clock, AlertTriangle, Layers, TrendingUp } from 'lucide-react';

export default function StatsOverview({ stats }) {
  const { total = 0, completed = 0, inProgress = 0, overdue = 0, completionRate = 0 } = stats || {};

  return (
    <section className="animate-fade" style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
      gap: '16px'
    }}>
      {/* Total Tasks Card */}
      <div style={{
        background: 'var(--bg-surface)',
        padding: '18px 20px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--text-muted)' }}>Total Tasks</p>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--text-dark)', marginTop: '4px' }}>
            {total}
          </h3>
        </div>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          background: 'var(--bg-subtle)',
          color: 'var(--text-dark)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Layers size={22} />
        </div>
      </div>

      {/* In Progress */}
      <div style={{
        background: 'var(--bg-surface)',
        padding: '18px 20px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--orange-border)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--orange-primary)' }}>In Progress</p>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: 'var(--orange-primary)', marginTop: '4px' }}>
            {inProgress}
          </h3>
        </div>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          background: 'var(--orange-light)',
          color: 'var(--orange-primary)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Clock size={22} />
        </div>
      </div>

      {/* Completed */}
      <div style={{
        background: 'var(--bg-surface)',
        padding: '18px 20px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#10B981' }}>Completed</p>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#10B981', marginTop: '4px' }}>
            {completed}
          </h3>
        </div>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          background: '#ECFDF5',
          color: '#10B981',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <CheckCircle2 size={22} />
        </div>
      </div>

      {/* Overdue */}
      <div style={{
        background: 'var(--bg-surface)',
        padding: '18px 20px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#EF4444' }}>Overdue Tasks</p>
          <h3 style={{ fontSize: '1.8rem', fontWeight: 800, color: '#EF4444', marginTop: '4px' }}>
            {overdue}
          </h3>
        </div>
        <div style={{
          width: '46px',
          height: '46px',
          borderRadius: '12px',
          background: '#FEF2F2',
          color: '#EF4444',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <AlertTriangle size={22} />
        </div>
      </div>

      {/* Completion Rate Meter */}
      <div style={{
        background: 'var(--gradient-orange-subtle)',
        padding: '18px 20px',
        borderRadius: 'var(--radius-lg)',
        border: '1px solid var(--orange-border)',
        boxShadow: 'var(--shadow-sm)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <TrendingUp size={16} style={{ color: 'var(--orange-primary)' }} />
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-dark)' }}>Completion Rate</span>
          </div>
          <span style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--orange-primary)' }}>
            {completionRate}%
          </span>
        </div>
        <div style={{
          width: '100%',
          height: '8px',
          background: '#E2E8F0',
          borderRadius: '4px',
          overflow: 'hidden'
        }}>
          <div style={{
            width: `${completionRate}%`,
            height: '100%',
            background: 'var(--gradient-orange)',
            borderRadius: '4px',
            transition: 'width 0.5s ease-in-out'
          }}></div>
        </div>
      </div>
    </section>
  );
}
