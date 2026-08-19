import React from 'react';
import { Outlet } from 'react-router-dom';
import { Sidebar } from './Sidebar';
import { useAppContext } from '../context/AppContext';

export const Layout: React.FC = () => {
  const { dataset, apiKey } = useAppContext();

  return (
    <div className="app-container">
      <Sidebar />
      <div className="main-content">
        <header className="top-header">
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
              Status: {apiKey ? 'API Connected' : 'API Key Required'}
            </span>
          </div>
          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <span style={{ fontSize: '0.875rem', color: '#64748b' }}>
              Dataset: {dataset ? `${dataset.wordCount} words loaded` : 'No data loaded'}
            </span>
          </div>
        </header>
        <main className="page-container animate-fade-in">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
