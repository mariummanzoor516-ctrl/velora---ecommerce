import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BookOpen, Link as LinkIcon, CheckCircle2 } from 'lucide-react';
import type { ConfidenceLevel } from '../types';

const ConfidenceBadge: React.FC<{ level: ConfidenceLevel }> = ({ level }) => {
  const normalized = level.toLowerCase();
  let className = 'badge badge-neutral';
  if (normalized === 'high') className = 'badge badge-high';
  if (normalized === 'medium') className = 'badge badge-medium';
  if (normalized === 'low') className = 'badge badge-low';
  
  return <span className={className}>{level}</span>;
};

export const TheoryVerification: React.FC = () => {
  const { findings } = useAppContext();
  const theory = findings.theory || [];

  if (theory.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-12)' }}>
        <h2>No Theory Connections Available</h2>
        <p>Please run the Agent Team Analysis to verify theoretical alignments.</p>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <h2 className="page-title">Theory Verification</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
        Mapping extracted evidence to established Applied Linguistics theories.
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-8)' }}>
        {theory.map((item, index) => (
          <div key={index} className="card animate-fade-in" style={{ padding: '0', overflow: 'hidden' }}>
            <div style={{ backgroundColor: 'var(--color-secondary)', color: 'white', padding: 'var(--spacing-4) var(--spacing-6)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'white' }}>
                <BookOpen size={20} /> {item.theoryConnection}
              </h3>
              <ConfidenceBadge level={item.confidence} />
            </div>
            
            <div style={{ padding: 'var(--spacing-6)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
                <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
                  <div style={{ minWidth: '120px', fontWeight: 600, color: 'var(--color-text-muted)' }}>Evidence</div>
                  <div style={{ flex: 1, backgroundColor: '#f8fafc', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
                    {item.evidence}
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'center', color: '#cbd5e1' }}>
                  <LinkIcon size={24} />
                </div>

                <div style={{ display: 'flex', gap: 'var(--spacing-4)' }}>
                  <div style={{ minWidth: '120px', fontWeight: 600, color: 'var(--color-text-muted)' }}>Explanation</div>
                  <div style={{ flex: 1, backgroundColor: '#f0fdf4', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)', borderLeft: '3px solid var(--color-success)' }}>
                    <div style={{ display: 'flex', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-1)' }}>
                      <CheckCircle2 size={18} style={{ color: 'var(--color-success)', marginTop: '2px' }} />
                      <p style={{ margin: 0 }}>{item.explanation}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
