import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { categories } from '../data/categories';
import { products } from '../data/products';
import { ProductGrid } from '../components/product/ProductGrid';
import { QuickViewModal } from '../components/product/QuickViewModal';

export const CategoryPage: React.FC = () => {
  const { categorySlug } = useParams<{ categorySlug: string }>();

  const currentCategory = categories.find((c) => c.slug === categorySlug);
  const categoryProducts = products.filter((p) => p.categorySlug === categorySlug);

  if (!currentCategory) {
    return (
      <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>Category Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          The category you are looking for does not exist or has been moved.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Explore All Products
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Category Hero Banner */}
      <div
        style={{
          position: 'relative',
          backgroundColor: 'var(--secondary)',
          color: '#ffffff',
          padding: '3.5rem 0',
          overflow: 'hidden'
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${currentCategory.image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: 0.25,
            filter: 'blur(3px)'
          }}
        />

        <div className="container" style={{ position: 'relative', zIndex: 2, textAlign: 'center', maxWidth: '700px' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--primary-light)', marginBottom: '0.5rem' }}>
            <Link to="/" style={{ color: '#cbd5e1' }}>Home</Link> / <Link to="/shop" style={{ color: '#cbd5e1' }}>Categories</Link> / <strong style={{ color: '#ffffff' }}>{currentCategory.name}</strong>
          </div>
          <h1 style={{ fontSize: '2.5rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.75rem' }}>
            {currentCategory.name}
          </h1>
          <p style={{ fontSize: '1rem', color: '#e2e8f0', lineHeight: 1.6 }}>
            {currentCategory.description}
          </p>
        </div>
      </div>

      {/* Main Catalog Grid */}
      <div style={{ padding: '3.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '2rem' }}>
            <h2 style={{ fontSize: '1.4rem', fontWeight: 800 }}>
              Category Products ({categoryProducts.length})
            </h2>
            <Link to="/shop" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)' }}>
              View All Categories →
            </Link>
          </div>

          <ProductGrid
            products={categoryProducts}
            emptyMessage={`No products currently available in ${currentCategory.name}.`}
          />
        </div>
      </div>

      <QuickViewModal />
    </div>
  );
};
