import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { ArrowRight, AlertTriangle } from 'lucide-react';

export const DataPreview: React.FC = () => {
  const { dataset } = useAppContext();
  const navigate = useNavigate();

  if (!dataset) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-12)' }}>
        <h2 style={{ marginBottom: 'var(--spacing-4)' }}>No Data Loaded</h2>
        <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
          Please go back and input data for analysis.
        </p>
        <button className="btn-primary" onClick={() => navigate('/input')}>
          Go to Data Input
        </button>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="page-title">Dataset Preview</h2>
      
      <div className="card" style={{ marginBottom: 'var(--spacing-6)' }}>
        <h3>Dataset Summary</h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-4)', marginTop: 'var(--spacing-4)' }}>
          <div style={{ padding: 'var(--spacing-4)', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Source</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{dataset.fileName}</div>
          </div>
          <div style={{ padding: 'var(--spacing-4)', backgroundColor: '#f8fafc', borderRadius: 'var(--radius-md)' }}>
            <div style={{ fontSize: '0.875rem', color: 'var(--color-text-muted)' }}>Total Words</div>
            <div style={{ fontSize: '1.25rem', fontWeight: 600 }}>{dataset.wordCount}</div>
          </div>
        </div>

        {dataset.wordCount < 100 && (
          <div style={{ marginTop: 'var(--spacing-4)', display: 'flex', gap: 'var(--spacing-2)', alignItems: 'center', color: 'var(--color-warning)', backgroundColor: '#fef3c7', padding: 'var(--spacing-3)', borderRadius: 'var(--radius-md)' }}>
            <AlertTriangle size={20} />
            <span style={{ fontSize: '0.9rem', fontWeight: 500 }}>Warning: Small dataset detected. The agents may find limited evidence.</span>
          </div>
        )}
      </div>

      <div className="card" style={{ marginBottom: 'var(--spacing-6)' }}>
        <h3>Content Excerpt</h3>
        <div style={{ 
          backgroundColor: '#f1f5f9', 
          padding: 'var(--spacing-4)', 
          borderRadius: 'var(--radius-md)', 
          marginTop: 'var(--spacing-4)',
          maxHeight: '300px',
          overflowY: 'auto',
          fontFamily: 'monospace',
          fontSize: '0.9rem',
          lineHeight: 1.5,
          color: 'var(--color-text-main)',
          whiteSpace: 'pre-wrap'
        }}>
          {dataset.content.substring(0, 1500)}
          {dataset.content.length > 1500 ? '...\n[Content truncated for preview]' : ''}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button className="btn-primary" onClick={() => navigate('/agents')}>
          Initialize Agent Team <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
};
