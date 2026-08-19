import React from 'react';
import { Link } from 'react-router-dom';
import { categories } from '../../data/categories';
import { ImageWithFallback } from '../common/ImageWithFallback';
import { ArrowRight } from 'lucide-react';

export const CategoryGrid: React.FC = () => {
  return (
    <section style={{ padding: '4rem 0' }}>
      <div className="container">
        {/* Section Heading */}
        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div>
            <span
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em'
              }}
            >
              Curated Collections
            </span>
            <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Explore By Category</h2>
          </div>

          <Link
            to="/shop"
            style={{
              fontSize: '0.9rem',
              fontWeight: 700,
              color: 'var(--primary)',
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem'
            }}
          >
            All Categories <ArrowRight size={16} />
          </Link>
        </div>

        {/* Category Cards Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {categories.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.slug}`}
              className="card"
              style={{
                position: 'relative',
                height: '220px',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
                padding: '1.25rem',
                color: '#ffffff'
              }}
            >
              {/* Image Background with Dark Gradient Overlay */}
              <div style={{ position: 'absolute', inset: 0, zIndex: 1 }}>
                <ImageWithFallback
                  src={cat.image}
                  alt={cat.name}
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    transition: 'transform 0.5s ease'
                  }}
                  className="product-card-img"
                />
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(15, 23, 42, 0.85) 0%, rgba(15, 23, 42, 0.15) 70%)'
                  }}
                />
              </div>

              {/* Text Info */}
              <div style={{ position: 'relative', zIndex: 2 }}>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: '#ffffff', marginBottom: '0.2rem' }}>
                  {cat.name}
                </h3>
                <p style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>
                  {cat.itemCount} Items Available
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
