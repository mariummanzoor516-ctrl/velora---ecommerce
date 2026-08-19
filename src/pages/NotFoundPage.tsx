import React from 'react';
import { Link } from 'react-router-dom';
import { Home, Search } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div style={{ padding: '6rem 0', textAlign: 'center' }}>
      <div className="container" style={{ maxWidth: '540px' }}>
        <span
          style={{
            fontSize: '5rem',
            fontWeight: 800,
            fontFamily: 'var(--font-heading)',
            color: 'var(--primary)',
            lineHeight: 1
          }}
        >
          404
        </span>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, margin: '1rem 0 0.5rem 0' }}>
          Page Not Found
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2rem', lineHeight: 1.6 }}>
          Oops! The page or product you are searching for might have been moved, renamed, or is temporarily unavailable.
        </p>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
          <Link to="/" className="btn btn-primary btn-lg">
            <Home size={18} /> Back to Homepage
          </Link>
          <Link to="/shop" className="btn btn-outline btn-lg">
            <Search size={18} /> Browse Products Catalog
          </Link>
        </div>
      </div>
    </div>
  );
};
