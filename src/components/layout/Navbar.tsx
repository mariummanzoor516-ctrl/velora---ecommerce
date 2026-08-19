import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Menu,
  Search,
  ShoppingBag,
  Heart,
  User,
  ChevronDown,
  X,
  Truck,
  Sparkles,
  PhoneCall
} from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { MobileNav } from './MobileNav';

export const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const { cartCount, wishlist, toggleCart } = useShop();

  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [searchQuery, setSearchQueryState] = useState('');
  const [showSearchDropdown, setShowSearchDropdown] = useState(false);
  const [showCategoryMenu, setShowCategoryMenu] = useState(false);
  const [mobileSearchActive, setMobileSearchActive] = useState(false);

  const searchRef = useRef<HTMLDivElement>(null);
  const categoryMenuRef = useRef<HTMLDivElement>(null);

  // Filter products for search autocomplete
  const searchResults = searchQuery.trim()
    ? products
        .filter(
          (p) =>
            p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
        )
        .slice(0, 5)
    : [];

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setShowSearchDropdown(false);
      }
      if (categoryMenuRef.current && !categoryMenuRef.current.contains(e.target as Node)) {
        setShowCategoryMenu(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setShowSearchDropdown(false);
      setMobileSearchActive(false);
    }
  };

  const handleSelectSearchResult = (slug: string) => {
    navigate(`/product/${slug}`);
    setSearchQueryState('');
    setShowSearchDropdown(false);
    setMobileSearchActive(false);
  };

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, backgroundColor: '#ffffff' }}>
      {/* Top Promotional Bar */}
      <div
        style={{
          backgroundColor: 'var(--secondary)',
          color: '#ffffff',
          fontSize: '0.8rem',
          padding: '0.45rem 1.5rem',
          fontWeight: 500,
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles size={14} color="var(--accent)" />
            <span>
              <strong>FLASH SALE</strong> — Up to 40% OFF + <strong>FREE Delivery</strong> over $50!
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem'
            }}
            className="hide-mobile"
          >
            <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <Truck size={14} color="var(--accent)" /> Cash on Delivery Available
            </span>
            <Link to="/track-order" style={{ color: 'var(--text-muted)' }}>
              Track Order
            </Link>
            <Link to="/contact" style={{ color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              <PhoneCall size={12} /> Contact Us
            </Link>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div
        style={{
          borderBottom: '1px solid var(--border-color)',
          boxShadow: 'var(--shadow-sm)',
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          backdropFilter: 'blur(8px)'
        }}
      >
        <div
          className="container"
          style={{
            height: 'var(--header-height)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem'
          }}
        >
          {/* Left: Mobile Menu Trigger + Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <button
              onClick={() => setMobileNavOpen(true)}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.5rem',
                color: 'var(--text-primary)'
              }}
              className="show-mobile-only"
              aria-label="Open navigation menu"
            >
              <Menu size={26} />
            </button>

            <Link
              to="/"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem'
              }}
            >
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.7rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: 'var(--secondary)'
                }}
              >
                VELORA<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
            </Link>
          </div>

          {/* Center Search Bar (Desktop) */}
          <div
            ref={searchRef}
            style={{
              flex: 1,
              maxWidth: '520px',
              position: 'relative'
            }}
            className="hide-mobile"
          >
            <form onSubmit={handleSearchSubmit}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Search products, brands, categories..."
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQueryState(e.target.value);
                    setShowSearchDropdown(true);
                  }}
                  onFocus={() => setShowSearchDropdown(true)}
                  className="input-field"
                  style={{
                    paddingLeft: '2.75rem',
                    paddingRight: '2.5rem',
                    borderRadius: 'var(--radius-full)',
                    backgroundColor: 'var(--bg-subtle)',
                    borderColor: 'transparent'
                  }}
                />
                <Search
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '1rem',
                    color: 'var(--text-muted)'
                  }}
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQueryState('')}
                    style={{
                      position: 'absolute',
                      right: '0.85rem',
                      color: 'var(--text-muted)'
                    }}
                  >
                    <X size={16} />
                  </button>
                )}
              </div>
            </form>

            {/* Live Autocomplete Dropdown */}
            {showSearchDropdown && searchResults.length > 0 && (
              <div
                style={{
                  position: 'absolute',
                  top: 'calc(100% + 8px)',
                  left: 0,
                  right: 0,
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-color)',
                  overflow: 'hidden',
                  zIndex: 1100
                }}
              >
                {searchResults.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => handleSelectSearchResult(product.slug)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.85rem',
                      padding: '0.65rem 1rem',
                      cursor: 'pointer',
                      borderBottom: '1px solid var(--border-color)',
                      transition: 'background 0.15s ease'
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      style={{
                        width: '42px',
                        height: '42px',
                        objectFit: 'cover',
                        borderRadius: 'var(--radius-sm)'
                      }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: 600,
                          color: 'var(--text-primary)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis'
                        }}
                      >
                        {product.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {product.category}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, color: 'var(--primary)', fontSize: '0.9rem' }}>
                      ${product.price.toFixed(2)}
                    </div>
                  </div>
                ))}
                <button
                  onClick={handleSearchSubmit}
                  style={{
                    width: '100%',
                    padding: '0.75rem',
                    textAlign: 'center',
                    fontSize: '0.85rem',
                    fontWeight: 700,
                    color: 'var(--primary)',
                    backgroundColor: 'var(--primary-light)',
                    border: 'none'
                  }}
                >
                  View all results for "{searchQuery}"
                </button>
              </div>
            )}
          </div>

          {/* Right Action Icons */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Mobile Search Button */}
            <button
              onClick={() => setMobileSearchActive((prev) => !prev)}
              className="show-mobile-only btn-icon btn-ghost"
              aria-label="Search"
            >
              <Search size={22} />
            </button>

            {/* Account Icon */}
            <Link
              to="/account"
              className="btn-icon btn-ghost hide-mobile"
              title="My Account"
              aria-label="My Account"
            >
              <User size={22} />
            </Link>

            {/* Wishlist Icon with Counter Badge */}
            <Link
              to="/wishlist"
              className="btn-icon btn-ghost"
              style={{ position: 'relative' }}
              title="Wishlist"
              aria-label="Wishlist"
            >
              <Heart size={22} />
              {wishlist.length > 0 && (
                <span
                  style={{
                    position: 'absolute',
                    top: '2px',
                    right: '2px',
                    backgroundColor: 'var(--highlight)',
                    color: '#ffffff',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    width: '18px',
                    height: '18px',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                  }}
                >
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart Icon with Counter Badge & Drawer Trigger */}
            <button
              onClick={toggleCart}
              className="btn btn-primary"
              style={{
                padding: '0.55rem 1rem',
                borderRadius: 'var(--radius-full)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}
              aria-label="Shopping Cart"
            >
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <ShoppingBag size={18} />
              </div>
              <span className="hide-mobile" style={{ fontSize: '0.875rem' }}>
                Cart
              </span>
              <span
                style={{
                  backgroundColor: '#ffffff',
                  color: 'var(--primary)',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  padding: '2px 7px',
                  borderRadius: 'var(--radius-full)'
                }}
              >
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Mobile Search Bar Expansion */}
        {mobileSearchActive && (
          <div
            style={{
              padding: '0.75rem 1.5rem 1rem 1.5rem',
              borderTop: '1px solid var(--border-color)',
              backgroundColor: '#ffffff'
            }}
            className="show-mobile-only animate-slide-up"
          >
            <form onSubmit={handleSearchSubmit}>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                <input
                  type="text"
                  placeholder="Search products..."
                  value={searchQuery}
                  onChange={(e) => setSearchQueryState(e.target.value)}
                  className="input-field"
                  style={{
                    paddingLeft: '2.5rem',
                    borderRadius: 'var(--radius-full)'
                  }}
                  autoFocus
                />
                <Search
                  size={18}
                  style={{
                    position: 'absolute',
                    left: '1rem',
                    color: 'var(--text-muted)'
                  }}
                />
              </div>
            </form>
          </div>
        )}

        {/* Navigation Categories Row (Desktop) */}
        <div
          style={{
            borderTop: '1px solid var(--border-color)',
            backgroundColor: '#ffffff',
            fontSize: '0.9rem',
            fontWeight: 600
          }}
          className="hide-mobile"
        >
          <div
            className="container"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '2rem',
              height: '46px'
            }}
          >
            {/* Categories Dropdown Trigger */}
            <div ref={categoryMenuRef} style={{ position: 'relative' }}>
              <button
                onClick={() => setShowCategoryMenu((prev) => !prev)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  color: 'var(--primary)',
                  fontWeight: 700
                }}
              >
                All Categories <ChevronDown size={16} />
              </button>

              {showCategoryMenu && (
                <div
                  style={{
                    position: 'absolute',
                    top: 'calc(100% + 8px)',
                    left: 0,
                    width: '260px',
                    backgroundColor: '#ffffff',
                    borderRadius: 'var(--radius-md)',
                    boxShadow: 'var(--shadow-xl)',
                    border: '1px solid var(--border-color)',
                    padding: '0.5rem 0',
                    zIndex: 1100
                  }}
                >
                  {categories.map((cat) => (
                    <Link
                      key={cat.id}
                      to={`/category/${cat.slug}`}
                      onClick={() => setShowCategoryMenu(false)}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.6rem 1.25rem',
                        color: 'var(--text-primary)',
                        transition: 'background 0.15s ease'
                      }}
                      onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--bg-subtle)')}
                      onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'transparent')}
                    >
                      <span>{cat.name}</span>
                      <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {cat.itemCount}
                      </span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {/* Quick Links */}
            <Link to="/" style={{ color: 'var(--text-primary)' }}>
              Home
            </Link>
            <Link to="/shop" style={{ color: 'var(--text-primary)' }}>
              Shop
            </Link>
            <Link to="/shop?sort=newest" style={{ color: 'var(--text-primary)' }}>
              New Arrivals
            </Link>
            <Link to="/shop?sale=true" style={{ color: 'var(--highlight)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
              Deals & Flash Sale
            </Link>
            <Link to="/about" style={{ color: 'var(--text-secondary)' }}>
              About Us
            </Link>
            <Link to="/faq" style={{ color: 'var(--text-secondary)' }}>
              FAQ
            </Link>
          </div>
        </div>
      </div>

      <MobileNav isOpen={mobileNavOpen} onClose={() => setMobileNavOpen(false)} />
    </header>
  );
};
