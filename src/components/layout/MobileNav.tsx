import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, Home, ShoppingBag, Grid, Tag, Flame, User, Heart, Truck, HelpCircle, PhoneCall } from 'lucide-react';
import { categories } from '../../data/categories';

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();

  if (!isOpen) return null;

  const handleCategoryClick = (slug: string) => {
    navigate(`/category/${slug}`);
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1500,
        backgroundColor: 'rgba(15, 23, 42, 0.7)',
        backdropFilter: 'blur(4px)',
        display: 'flex',
        animation: 'fadeIn 0.2s ease-out'
      }}
      onClick={onClose}
    >
      <div
        style={{
          width: '85%',
          maxWidth: '340px',
          height: '100%',
          backgroundColor: '#ffffff',
          display: 'flex',
          flexDirection: 'column',
          boxShadow: 'var(--shadow-xl)',
          overflowY: 'auto'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div
          style={{
            padding: '1.25rem 1.5rem',
            borderBottom: '1px solid var(--border-color)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            backgroundColor: 'var(--secondary)',
            color: '#ffffff'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span
              style={{
                fontFamily: 'var(--font-heading)',
                fontSize: '1.4rem',
                fontWeight: 800,
                letterSpacing: '-0.02em',
                color: '#ffffff'
              }}
            >
              VELORA<span style={{ color: 'var(--primary-light)' }}>.</span>
            </span>
          </div>
          <button
            onClick={onClose}
            style={{ color: '#ffffff', padding: '0.25rem' }}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>
        </div>

        {/* Main Navigation Links */}
        <div style={{ padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--text-muted)',
              paddingLeft: '0.75rem',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Navigation
          </div>

          <Link
            to="/"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <Home size={18} color="var(--primary)" />
            Home
          </Link>

          <Link
            to="/shop"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <ShoppingBag size={18} color="var(--primary)" />
            All Products
          </Link>

          <Link
            to="/shop?sort=newest"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <Tag size={18} color="var(--accent)" />
            New Arrivals
          </Link>

          <Link
            to="/shop?sale=true"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <Flame size={18} color="var(--highlight)" />
            Flash Deals
          </Link>

          <Link
            to="/wishlist"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <Heart size={18} color="var(--highlight)" />
            My Wishlist
          </Link>

          <Link
            to="/account"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              padding: '0.75rem 1rem',
              borderRadius: 'var(--radius-md)',
              fontWeight: 600,
              color: 'var(--text-primary)'
            }}
          >
            <User size={18} color="var(--primary)" />
            My Account
          </Link>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-color)', margin: '0 1rem' }} />

        {/* Categories Section */}
        <div style={{ padding: '1.25rem 1rem', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 800,
              color: 'var(--text-muted)',
              paddingLeft: '0.75rem',
              marginBottom: '0.5rem',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Categories
          </div>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.slug)}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.65rem 1rem',
                borderRadius: 'var(--radius-sm)',
                textAlign: 'left',
                fontSize: '0.9rem',
                color: 'var(--text-secondary)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Grid size={16} color="var(--text-muted)" />
                {cat.name}
              </span>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                {cat.itemCount}
              </span>
            </button>
          ))}
        </div>

        <div style={{ marginTop: 'auto', padding: '1.25rem 1rem', backgroundColor: 'var(--bg-subtle)' }}>
          <Link
            to="/track-order"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '0.5rem'
            }}
          >
            <Truck size={16} /> Track My Order
          </Link>
          <Link
            to="/faq"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)',
              marginBottom: '0.5rem'
            }}
          >
            <HelpCircle size={16} /> FAQs & Help
          </Link>
          <Link
            to="/contact"
            onClick={onClose}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.5rem',
              fontSize: '0.85rem',
              color: 'var(--text-secondary)'
            }}
          >
            <PhoneCall size={16} /> Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
};
