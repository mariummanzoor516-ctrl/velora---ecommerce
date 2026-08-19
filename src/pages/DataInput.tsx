import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { Upload, FileText, Type, AlertCircle } from 'lucide-react';

export const DataInput: React.FC = () => {
  const { setDataset } = useAppContext();
  const navigate = useNavigate();
  const [textInput, setTextInput] = useState('');
  const [error, setError] = useState('');

  const handleTextSubmit = () => {
    if (textInput.trim().length < 50) {
      setError('Please provide a larger dataset (at least 50 characters) for meaningful analysis.');
      return;
    }
    
    setDataset({
      content: textInput,
      wordCount: textInput.trim().split(/\s+/).length,
      fileName: 'Pasted Text'
    });
    
    navigate('/preview');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type === 'text/plain' || file.name.endsWith('.csv')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const content = event.target?.result as string;
        setDataset({
          content,
          wordCount: content.trim().split(/\s+/).length,
          fileName: file.name
        });
        navigate('/preview');
      };
      reader.readAsText(file);
    } else {
      setError(`For this prototype, please upload .txt or .csv files, or paste the text directly. Attempted to upload: ${file.name}`);
    }
  };

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 className="page-title">Data Input</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
        Provide the qualitative dataset for analysis. This can include learner reflections, classroom surveys, or teacher feedback.
      </p>

      {error && (
        <div style={{ backgroundColor: 'var(--color-error)', color: 'white', padding: 'var(--spacing-4)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-6)', display: 'flex', gap: 'var(--spacing-3)', alignItems: 'center' }}>
          <AlertCircle />
          <span>{error}</span>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-6)' }}>
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
            <Type style={{ color: 'var(--color-primary)' }} /> Paste Text
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Paste transcripts or reflections directly here.
          </p>
          <textarea 
            className="input-field" 
            placeholder="e.g., 'I realized that organizing my notes helped me learn better...'"
            value={textInput}
            onChange={(e) => setTextInput(e.target.value)}
            style={{ minHeight: '200px', marginBottom: 'var(--spacing-4)' }}
          />
          <button className="btn-primary" onClick={handleTextSubmit} style={{ width: '100%' }}>
            Process Text
          </button>
        </div>

        <div className="card" style={{ display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)' }}>
            <Upload style={{ color: 'var(--color-accent-teal)' }} /> Upload File
          </h3>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-4)' }}>
            Supported formats: TXT, CSV. (PDF/DOCX support requires backend parsing).
          </p>
          <div style={{ flex: 1, border: '2px dashed #cbd5e1', borderRadius: 'var(--radius-md)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--spacing-6)', textAlign: 'center', backgroundColor: '#f8fafc' }}>
            <FileText size={48} style={{ color: '#94a3b8', marginBottom: 'var(--spacing-4)' }} />
            <p style={{ fontWeight: 500, marginBottom: 'var(--spacing-2)' }}>Drag & Drop or Click</p>
            <input 
              type="file" 
              accept=".txt,.csv,.pdf,.docx" 
              onChange={handleFileUpload}
              style={{ display: 'none' }} 
              id="file-upload" 
            />
            <label htmlFor="file-upload" className="btn-secondary" style={{ cursor: 'pointer' }}>
              Select File
            </label>
          </div>
        </div>
      </div>
    </div>
  );
};
