import React from 'react';
import type { Product } from '../../types/ecommerce';
import { ProductCard } from './ProductCard';
import { ShoppingBag } from 'lucide-react';

interface ProductGridProps {
  products: Product[];
  isLoading?: boolean;
  emptyMessage?: string;
  onClearFilters?: () => void;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products,
  isLoading = false,
  emptyMessage = 'No products found matching your search or filters.',
  onClearFilters
}) => {
  if (isLoading) {
    return (
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))',
          gap: '1.5rem'
        }}
      >
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="card"
            style={{ padding: '1rem', height: '360px', display: 'flex', flexDirection: 'column', gap: '1rem' }}
          >
            <div className="skeleton" style={{ width: '100%', height: '200px', borderRadius: 'var(--radius-md)' }} />
            <div className="skeleton" style={{ width: '40%', height: '14px' }} />
            <div className="skeleton" style={{ width: '85%', height: '20px' }} />
            <div className="skeleton" style={{ width: '60%', height: '16px' }} />
          </div>
        ))}
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div
        style={{
          textAlign: 'center',
          padding: '4rem 2rem',
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--border-color)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '1rem'
        }}
      >
        <div
          style={{
            width: '64px',
            height: '64px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--text-muted)'
          }}
        >
          <ShoppingBag size={32} />
        </div>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>No Products Available</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '400px' }}>
          {emptyMessage}
        </p>
        {onClearFilters && (
          <button onClick={onClearFilters} className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
        gap: '1.5rem'
      }}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};
