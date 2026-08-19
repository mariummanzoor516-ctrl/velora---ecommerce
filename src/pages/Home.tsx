import React from 'react';
import { Link } from 'react-router-dom';
import { HeroBanner } from '../components/home/HeroBanner';
import { CategoryGrid } from '../components/home/CategoryGrid';
import { WhyShopWithUs } from '../components/home/WhyShopWithUs';
import { CustomerReviews } from '../components/home/CustomerReviews';
import { Newsletter } from '../components/home/Newsletter';
import { ProductGrid } from '../components/product/ProductGrid';
import { FlashSaleCountdown } from '../components/product/FlashSaleCountdown';
import { products } from '../data/products';
import { ArrowRight, Flame, Sparkles, Award } from 'lucide-react';
import { QuickViewModal } from '../components/product/QuickViewModal';

export const Home: React.FC = () => {
  const flashSaleProducts = products.filter((p) => p.flashSale).slice(0, 4);
  const featuredProducts = products.filter((p) => p.featured).slice(0, 8);
  const trendingProducts = products.filter((p) => p.trending).slice(0, 4);
  const bestSellerProducts = products.filter((p) => p.bestSeller).slice(0, 4);

  return (
    <div>
      {/* Hero Promotional Banner */}
      <HeroBanner />

      {/* Trust Badges Bar */}
      <WhyShopWithUs />

      {/* Categories Grid */}
      <CategoryGrid />

      {/* Flash Sale Section */}
      <section
        style={{
          padding: '4rem 0',
          backgroundColor: 'rgba(244, 63, 94, 0.04)',
          borderTop: '1px solid var(--border-color)',
          borderBottom: '1px solid var(--border-color)'
        }}
      >
        <div className="container">
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: '2rem',
              flexWrap: 'wrap',
              gap: '1rem'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.2rem' }}>
                <span className="badge badge-sale">LIMITED TIME</span>
                <FlashSaleCountdown initialHours={14} />
              </div>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>🔥 Daily Flash Sale</h2>
            </div>

            <Link
              to="/shop?sale=true"
              className="btn btn-outline btn-sm"
              style={{ color: 'var(--highlight)', borderColor: 'var(--highlight)' }}
            >
              View All Flash Deals <ArrowRight size={16} />
            </Link>
          </div>

          <ProductGrid products={flashSaleProducts} />
        </div>
      </section>

      {/* Featured Products */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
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
                Selected For You
              </span>
              <h2 style={{ fontSize: '2rem', fontWeight: 800 }}>Featured Products</h2>
            </div>

            <Link
              to="/shop?featured=true"
              style={{
                fontSize: '0.9rem',
                fontWeight: 700,
                color: 'var(--primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              View All Featured <ArrowRight size={16} />
            </Link>
          </div>

          <ProductGrid products={featuredProducts} />
        </div>
      </section>

      {/* Mid Promotional Callout Banner */}
      <section style={{ padding: '2rem 0' }}>
        <div className="container">
          <div
            style={{
              borderRadius: 'var(--radius-xl)',
              background: 'linear-gradient(135deg, #0F172A 0%, #1E1B4B 100%)',
              color: '#ffffff',
              padding: '3.5rem 2.5rem',
              position: 'relative',
              overflow: 'hidden',
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '2rem',
              alignItems: 'center'
            }}
          >
            <div>
              <span className="badge badge-new" style={{ marginBottom: '0.75rem' }}>
                <Award size={14} /> EXCLUSIVE EDITION
              </span>
              <h2
                style={{
                  fontSize: 'clamp(1.8rem, 4vw, 2.6rem)',
                  fontWeight: 800,
                  lineHeight: 1.2,
                  marginBottom: '1rem',
                  color: '#ffffff'
                }}
              >
                BaristaTouch Home Espresso & Cold Brew Station
              </h2>
              <p style={{ color: '#cbd5e1', fontSize: '1rem', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                Experience café-quality 19-bar extraction with built-in microfoam steam wand. Save 21% with free express delivery today.
              </p>
              <Link to="/product/baristatouch-espresso-cold-brew-maker" className="btn btn-primary btn-lg">
                Claim Offer — $219.99 <ArrowRight size={18} />
              </Link>
            </div>

            <div style={{ textAlign: 'center' }}>
              <img
                src="https://images.unsplash.com/photo-1517668808822-9eaa03afd497?auto=format&fit=crop&w=800&q=80"
                alt="BaristaTouch Espresso Maker"
                style={{
                  maxHeight: '300px',
                  margin: '0 auto',
                  borderRadius: 'var(--radius-lg)',
                  boxShadow: 'var(--shadow-xl)',
                  objectFit: 'cover'
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Trending & Best Sellers Tabbed Showcase */}
      <section style={{ padding: '4rem 0' }}>
        <div className="container">
          {/* Trending Row */}
          <div style={{ marginBottom: '4rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Flame color="var(--highlight)" size={24} />
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Trending This Week</h2>
              </div>
              <Link to="/shop?sort=rating" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)' }}>
                View All
              </Link>
            </div>
            <ProductGrid products={trendingProducts} />
          </div>

          {/* Best Sellers Row */}
          <div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '1.5rem'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Sparkles color="var(--accent)" size={24} />
                <h2 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Best Seller Favorites</h2>
              </div>
              <Link to="/shop?sort=rating" style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--primary)' }}>
                View All
              </Link>
            </div>
            <ProductGrid products={bestSellerProducts} />
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <CustomerReviews />

      {/* Newsletter Signup */}
      <Newsletter />

      {/* Quick View Global Modal Portal */}
      <QuickViewModal />
    </div>
  );
};
