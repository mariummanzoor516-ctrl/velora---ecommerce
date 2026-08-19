import React from 'react';
import { useAppContext } from '../context/AppContext';
import { ShieldAlert, AlertTriangle, Eye, Info } from 'lucide-react';

export const Limitations: React.FC = () => {
  const { dataset, findings } = useAppContext();
  const review = findings.review;

  if (!review) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-12)' }}>
        <h2>No Review Data Available</h2>
        <p>Please run the Agent Team Analysis to generate the review and limitations report.</p>
      </div>
    );
  }

  const isSmallDataset = dataset && dataset.wordCount < 100;

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="page-title">Limitations & Human Review</h2>
      
      <div style={{ backgroundColor: '#fffbeb', border: '1px solid #fde68a', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-6)', display: 'flex', gap: 'var(--spacing-4)', alignItems: 'flex-start' }}>
        <Info size={24} style={{ color: '#d97706', flexShrink: 0, marginTop: '2px' }} />
        <div>
          <h3 style={{ color: '#92400e', margin: '0 0 var(--spacing-1) 0', fontSize: '1.1rem' }}>Human-in-the-Loop Requirement</h3>
          <p style={{ color: '#b45309', margin: 0, fontSize: '0.95rem' }}>
            The AI Agent team's analysis must be verified by a human researcher. The system uses tentative language and never claims absolute certainty. Please review the alerts below.
          </p>
        </div>
      </div>

      <div style={{ display: 'grid', gap: 'var(--spacing-6)' }}>
        {isSmallDataset && (
          <div className="card" style={{ borderLeft: '4px solid var(--color-warning)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-warning)' }}>
              <AlertTriangle /> Small Dataset Warning
            </h3>
            <p>The analyzed dataset contains fewer than 100 words. This may lead to missing context and weak evidence. Larger datasets provide more reliable theoretical alignments.</p>
          </div>
        )}

        <div className="card" style={{ borderLeft: '4px solid var(--color-error)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-error)' }}>
            <ShieldAlert /> Weak Evidence & Ambiguity Alerts
          </h3>
          <div style={{ marginTop: 'var(--spacing-4)' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-2)' }}>Weak Evidence</h4>
            <ul style={{ paddingLeft: 'var(--spacing-6)', marginBottom: 'var(--spacing-4)' }}>
              {review.weakEvidenceAlerts.map((alert, i) => <li key={i} style={{ marginBottom: '4px' }}>{alert}</li>)}
              {review.weakEvidenceAlerts.length === 0 && <li style={{ color: 'var(--color-text-muted)' }}>No weak evidence detected by the Review Agent.</li>}
            </ul>

            <h4 style={{ fontSize: '1rem', marginBottom: 'var(--spacing-2)' }}>Ambiguous Cases</h4>
            <ul style={{ paddingLeft: 'var(--spacing-6)', marginBottom: 'var(--spacing-4)' }}>
              {review.ambiguousCases.map((caseStr, i) => <li key={i} style={{ marginBottom: '4px' }}>{caseStr}</li>)}
              {review.ambiguousCases.length === 0 && <li style={{ color: 'var(--color-text-muted)' }}>No highly ambiguous cases detected.</li>}
            </ul>
          </div>
        </div>

        <div className="card" style={{ borderLeft: '4px solid var(--color-info)' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', color: 'var(--color-info)' }}>
            <Eye /> Human Verification Notes
          </h3>
          <ul style={{ paddingLeft: 'var(--spacing-6)', marginTop: 'var(--spacing-4)' }}>
            {review.humanVerificationNotes.map((note, i) => (
              <li key={i} style={{ marginBottom: 'var(--spacing-2)' }}>{note}</li>
            ))}
          </ul>
        </div>
        
      </div>
    </div>
  );
};
