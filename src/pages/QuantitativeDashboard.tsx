import React from 'react';
import { useAppContext } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Table } from 'lucide-react';

export const QuantitativeDashboard: React.FC = () => {
  const { findings } = useAppContext();
  const data = findings.strategies || [];

  if (data.length === 0) {
    return (
      <div className="card" style={{ textAlign: 'center', padding: 'var(--spacing-12)' }}>
        <h2>No Quantitative Data Available</h2>
        <p>Please run the Agent Team Analysis to extract strategy frequencies.</p>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Quantitative Dashboard</h2>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: 'var(--spacing-6)' }}>
        Analysis of learning strategy frequencies extracted from the text.
      </p>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-6)', marginBottom: 'var(--spacing-6)' }}>
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-2)', marginBottom: 'var(--spacing-4)' }}>
            <Table style={{ color: 'var(--color-primary)' }} /> Strategy Frequency Table
          </h3>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead>
                <tr style={{ borderBottom: '2px solid #e2e8f0' }}>
                  <th style={{ padding: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>Learning Strategy</th>
                  <th style={{ padding: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>Mentions</th>
                  <th style={{ padding: 'var(--spacing-3)', color: 'var(--color-text-muted)' }}>Relative %</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item, index) => (
                  <tr key={index} style={{ borderBottom: '1px solid #e2e8f0' }}>
                    <td style={{ padding: 'var(--spacing-3)', fontWeight: 500 }}>{item.strategy}</td>
                    <td style={{ padding: 'var(--spacing-3)' }}>{item.frequency}</td>
                    <td style={{ padding: 'var(--spacing-3)' }}>{item.percentage}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="card">
          <h3 style={{ marginBottom: 'var(--spacing-4)' }}>Strategy Distribution</h3>
          <div style={{ height: '300px', width: '100%' }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#e2e8f0" />
                <XAxis type="number" hide />
                <YAxis dataKey="strategy" type="category" axisLine={false} tickLine={false} />
                <Tooltip cursor={{ fill: '#f1f5f9' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }} />
                <Bar dataKey="frequency" fill="var(--color-primary)" radius={[0, 4, 4, 0]} barSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};
