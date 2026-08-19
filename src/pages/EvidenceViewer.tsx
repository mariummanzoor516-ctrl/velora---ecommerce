import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import type { ConfidenceLevel } from '../types';
import { Quote, Search } from 'lucide-react';

const ConfidenceBadge: React.FC<{ level: ConfidenceLevel }> = ({ level }) => {
  const normalized = level.toLowerCase();
  let className = 'badge badge-neutral';
  if (normalized === 'high') className = 'badge badge-high';
  if (normalized === 'medium') className = 'badge badge-medium';
  if (normalized === 'low') className = 'badge badge-low';
  
  return <span className={className}>{level} Confidence</span>;
};

export const EvidenceViewer: React.FC = () => {
  const { findings } = useAppContext();
  const [activeTab, setActiveTab] = useState<'autonomy' | 'reflection'>('autonomy');

  if (!findings.autonomy && !findings.reflection) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-12)' }}>
        <h2>No Evidence Generated</h2>
        <p>Please run the Agent Team Analysis first.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Qualitative Evidence Viewer</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
        Direct quotations and agent interpretations of Learner Autonomy and Reflection.
      </p>

      <div style={{ display: 'flex', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-6)', borderBottom: '1px solid #e2e8f0', paddingBottom: 'var(--spacing-2)' }}>
        <button 
          className={`btn-secondary ${activeTab === 'autonomy' ? 'active' : ''}`}
          style={activeTab === 'autonomy' ? { backgroundColor: 'var(--color-primary)', color: 'white', borderColor: 'var(--color-primary)' } : {}}
          onClick={() => setActiveTab('autonomy')}
        >
          Autonomy Evidence
        </button>
        <button 
          className={`btn-secondary ${activeTab === 'reflection' ? 'active' : ''}`}
          style={activeTab === 'reflection' ? { backgroundColor: 'var(--color-primary)', color: 'white', borderColor: 'var(--color-primary)' } : {}}
          onClick={() => setActiveTab('reflection')}
        >
          Reflection Evidence
        </button>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-6)' }}>
        {activeTab === 'autonomy' && findings.autonomy?.map((ev, i) => (
          <div key={i} className="card animate-fade-in" style={{ borderLeft: '4px solid var(--color-accent-teal)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--spacing-4)' }}>
              <span style={{ fontWeight: 600, color: 'var(--color-accent-teal)' }}>Label: {ev.autonomyLabel}</span>
              <ConfidenceBadge level={ev.confidence} />
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-4)' }}>
              <Quote style={{ color: '#cbd5e1', flexShrink: 0 }} size={32} />
              <blockquote style={{ fontSize: '1.1rem', fontStyle: 'italic', margin: 0, color: 'var(--color-text-main)' }}>
                "{ev.quotation}"
              </blockquote>
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ margin: 0, fontSize: '0.95rem' }}><strong>Context:</strong> {ev.context}</p>
              <div style={{ marginTop: 'var(--spacing-3)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid #e2e8f0' }}>
                <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <Search size={16} /> Agent Interpretation:
                </strong>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{ev.explanation}</p>
              </div>
            </div>
          </div>
        ))}

        {activeTab === 'reflection' && findings.reflection?.map((ev, i) => (
          <div key={i} className="card animate-fade-in" style={{ borderLeft: '4px solid var(--color-accent-gold)' }}>
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: 'var(--spacing-4)' }}>
              <ConfidenceBadge level={ev.confidence} />
            </div>
            <div style={{ display: 'flex', gap: 'var(--spacing-4)', marginBottom: 'var(--spacing-4)' }}>
              <Quote style={{ color: '#cbd5e1', flexShrink: 0 }} size={32} />
              <blockquote style={{ fontSize: '1.1rem', fontStyle: 'italic', margin: 0, color: 'var(--color-text-main)' }}>
                "{ev.quotation}"
              </blockquote>
            </div>
            <div style={{ backgroundColor: '#f8fafc', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)' }}>
              <p style={{ margin: 0, fontSize: '0.95rem' }}><strong>Context:</strong> {ev.context}</p>
              <div style={{ marginTop: 'var(--spacing-3)', paddingTop: 'var(--spacing-3)', borderTop: '1px solid #e2e8f0' }}>
                <strong style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
                  <Search size={16} /> Interpretation:
                </strong>
                <p style={{ margin: 0, color: 'var(--color-text-muted)' }}>{ev.interpretation}</p>
              </div>
            </div>
          </div>
        ))}

        {((activeTab === 'autonomy' && findings.autonomy?.length === 0) || 
          (activeTab === 'reflection' && findings.reflection?.length === 0)) && (
          <p style={{ textAlign: 'center', color: 'var(--color-text-muted)', marginTop: 'var(--spacing-8)' }}>
            No evidence found for this category.
          </p>
        )}
      </div>
    </div>
  );
};
