import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { Key, Save, CheckCircle } from 'lucide-react';

export const Settings: React.FC = () => {
  const { apiKey, setApiKey } = useAppContext();
  const [inputKey, setInputKey] = useState(apiKey);
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    const trimmedKey = inputKey.trim();
    setApiKey(trimmedKey);
    setInputKey(trimmedKey); // Update the input field to show it was trimmed
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="glass-panel" style={{ maxWidth: '600px' }}>
      <h2 className="page-title" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-3)' }}>
        <Key /> API Configuration
      </h2>
      <p style={{ color: 'var(--color-text-muted)' }}>
        LARA uses the Google Gemini API to power the 6-agent analysis team. Your key is stored securely in your browser's local storage and is never sent to our servers.
      </p>

      <div style={{ marginTop: 'var(--spacing-6)', display: 'flex', flexDirection: 'column', gap: 'var(--spacing-4)' }}>
        <label className="label" htmlFor="apiKey">Google Gemini API Key</label>
        <input
          id="apiKey"
          type="password"
          className="input-field"
          placeholder="AIzaSy..."
          value={inputKey}
          onChange={(e) => setInputKey(e.target.value)}
        />
        
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-4)', marginTop: 'var(--spacing-2)' }}>
          <button className="btn-primary" onClick={handleSave}>
            <Save size={18} /> Save Key
          </button>
          {saved && (
            <span style={{ color: 'var(--color-success)', display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', fontWeight: 500 }} className="animate-fade-in">
              <CheckCircle size={18} /> Saved locally
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
