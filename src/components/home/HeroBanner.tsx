import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, ShieldCheck, Flame, Star } from 'lucide-react';
import { ImageWithFallback } from '../common/ImageWithFallback';

export const HeroBanner: React.FC = () => {
  return (
    <section
      style={{
        position: 'relative',
        backgroundColor: 'var(--secondary)',
        color: '#ffffff',
        padding: '4rem 0',
        overflow: 'hidden'
      }}
    >
      {/* Background Subtle Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          top: '-20%',
          right: '-10%',
          width: '600px',
          height: '600px',
          background: 'radial-gradient(circle, rgba(79, 70, 229, 0.25) 0%, rgba(15, 23, 42, 0) 70%)',
          borderRadius: '50%',
          pointerEvents: 'none'
        }}
      />

      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 2,
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '3rem',
          alignItems: 'center'
        }}
      >
        {/* Left Column Text & CTAs */}
        <div>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              padding: '0.4rem 1rem',
              borderRadius: 'var(--radius-full)',
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              fontSize: '0.85rem',
              fontWeight: 700,
              color: 'var(--primary-light)',
              marginBottom: '1.25rem'
            }}
          >
            <Sparkles size={16} color="var(--accent)" /> NEW SUMMER COLLECTION 2026
          </div>

          <h1
            style={{
              fontSize: 'clamp(2.2rem, 5vw, 3.5rem)',
              fontWeight: 800,
              color: '#ffffff',
              lineHeight: 1.15,
              letterSpacing: '-0.03em',
              marginBottom: '1.25rem'
            }}
          >
            Redefine Your Space & Lifestyle With <span style={{ color: 'var(--primary-light)' }}>Everyday Luxury.</span>
          </h1>

          <p
            style={{
              fontSize: '1.1rem',
              color: '#94a3b8',
              lineHeight: 1.6,
              marginBottom: '2rem',
              maxWidth: '540px'
            }}
          >
            Curated premium home living decor, cutting-edge noise-canceling audio, smart lifestyle appliances, and aesthetic accessories shipped directly to your door.
          </p>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              flexWrap: 'wrap',
              marginBottom: '2.5rem'
            }}
          >
            <Link to="/shop" className="btn btn-primary btn-lg">
              Shop Now <ArrowRight size={20} />
            </Link>

            <Link
              to="/shop?sale=true"
              className="btn btn-outline btn-lg"
              style={{ color: '#ffffff', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            >
              <Flame size={20} color="var(--highlight)" /> Flash Sale Deals
            </Link>
          </div>

          {/* Social Proof Badges */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid rgba(255, 255, 255, 0.1)',
              flexWrap: 'wrap'
            }}
          >
            <div>
              <div style={{ display: 'flex', color: '#f59e0b', gap: '2px', marginBottom: '0.2rem' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill="#f59e0b" />
                ))}
              </div>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>
                <strong>4.9/5 Rating</strong> from 10,000+ Customers
              </p>
            </div>

            <div style={{ width: '1px', height: '30px', backgroundColor: 'rgba(255, 255, 255, 0.15)' }} />

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.85rem', color: '#ffffff' }}>
              <ShieldCheck size={20} color="var(--accent)" />
              <span>100% Cash on Delivery & Free Returns</span>
            </div>
          </div>
        </div>

        {/* Right Column Featured Image Showcase Card */}
        <div style={{ position: 'relative' }}>
          <div
            style={{
              position: 'relative',
              borderRadius: 'var(--radius-xl)',
              overflow: 'hidden',
              boxShadow: 'var(--shadow-xl)',
              border: '1px solid rgba(255, 255, 255, 0.15)',
              backgroundColor: '#1e293b'
            }}
          >
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80"
              alt="Hero SoundPro Headphones"
              style={{
                width: '100%',
                height: '460px',
                objectFit: 'cover'
              }}
            />

            {/* Overlaid Highlight Floating Badge */}
            <div
              style={{
                position: 'absolute',
                bottom: '1.5rem',
                left: '1.5rem',
                right: '1.5rem',
                backgroundColor: 'rgba(15, 23, 42, 0.85)',
                backdropFilter: 'blur(12px)',
                borderRadius: 'var(--radius-md)',
                padding: '1rem 1.25rem',
                border: '1px solid rgba(255, 255, 255, 0.15)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem'
              }}
            >
              <div>
                <span className="badge badge-sale" style={{ marginBottom: '0.25rem' }}>25% OFF TODAY</span>
                <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700 }}>
                  Aura SoundPro Wireless
                </h4>
                <p style={{ color: 'var(--primary-light)', fontSize: '0.85rem', fontWeight: 800 }}>
                  $149.99 <span style={{ color: '#94a3b8', textDecoration: 'line-through', fontSize: '0.75rem' }}>$199.99</span>
                </p>
              </div>

              <Link to="/product/aura-soundpro-wireless-headphones" className="btn btn-primary btn-sm">
                View Deal
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
