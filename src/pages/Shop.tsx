import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products } from '../data/products';
import { categories } from '../data/categories';
import { ProductGrid } from '../components/product/ProductGrid';
import { QuickViewModal } from '../components/product/QuickViewModal';
import { Filter, X, SlidersHorizontal, Search, Star, RefreshCw } from 'lucide-react';

export const Shop: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  // State from URL or defaults
  const [searchQuery, setSearchQuery] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [maxPrice, setMaxPrice] = useState<number>(Number(searchParams.get('maxPrice')) || 300);
  const [minRating, setMinRating] = useState<number>(Number(searchParams.get('minRating')) || 0);
  const [sortBy, setSortBy] = useState<string>(searchParams.get('sort') || 'featured');
  const [onSaleOnly, setOnSaleOnly] = useState<boolean>(searchParams.get('sale') === 'true');
  const [showMobileFilter, setShowMobileFilter] = useState(false);

  // Sync state when searchParams change
  useEffect(() => {
    if (searchParams.get('search')) setSearchQuery(searchParams.get('search') || '');
    if (searchParams.get('category')) setSelectedCategory(searchParams.get('category') || 'all');
    if (searchParams.get('sale') === 'true') setOnSaleOnly(true);
    if (searchParams.get('sort')) setSortBy(searchParams.get('sort') || 'featured');
  }, [searchParams]);

  // Filtering Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      if (
        searchQuery &&
        !p.name.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.category.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !p.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()))
      ) {
        return false;
      }

      // Category
      if (selectedCategory !== 'all' && p.categorySlug !== selectedCategory) {
        return false;
      }

      // Max Price
      if (p.price > maxPrice) {
        return false;
      }

      // Rating
      if (p.rating < minRating) {
        return false;
      }

      // On Sale
      if (onSaleOnly && p.discount === 0) {
        return false;
      }

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'newest') return (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0);
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    });
  }, [searchQuery, selectedCategory, maxPrice, minRating, sortBy, onSaleOnly]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setMaxPrice(300);
    setMinRating(0);
    setOnSaleOnly(false);
    setSortBy('featured');
    setSearchParams({});
  };

  return (
    <div style={{ padding: '2.5rem 0 4rem 0' }}>
      <div className="container">
        {/* Breadcrumb & Header */}
        <div style={{ marginBottom: '2rem' }}>
          <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            Home / <strong style={{ color: 'var(--text-primary)' }}>Shop Store</strong>
          </div>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Explore All Products</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
            Showing {filteredProducts.length} premium products in stock.
          </p>
        </div>

        {/* Top Control Bar: Search + Sorting + Mobile Filter Toggle */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1rem',
            marginBottom: '2rem',
            flexWrap: 'wrap',
            padding: '1rem 1.25rem',
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-md)',
            border: '1px solid var(--border-color)',
            boxShadow: 'var(--shadow-sm)'
          }}
        >
          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowMobileFilter(true)}
            className="btn btn-outline btn-sm show-mobile-only"
          >
            <SlidersHorizontal size={16} /> Filters
          </button>

          {/* Quick Search Field */}
          <div style={{ position: 'relative', flex: 1, maxWidth: '360px', minWidth: '220px' }}>
            <input
              type="text"
              placeholder="Search products in catalog..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-field"
              style={{
                paddingLeft: '2.5rem',
                height: '40px',
                fontSize: '0.875rem'
              }}
            />
            <Search
              size={16}
              style={{
                position: 'absolute',
                left: '0.85rem',
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)'
              }}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                style={{
                  position: 'absolute',
                  right: '0.75rem',
                  top: '50%',
                  transform: 'translateY(-50%)',
                  color: 'var(--text-muted)'
                }}
              >
                <X size={14} />
              </button>
            )}
          </div>

          {/* Sorting Dropdown */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--text-secondary)' }} className="hide-mobile">
              Sort By:
            </span>
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="input-field"
                style={{
                  height: '40px',
                  paddingRight: '2rem',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  cursor: 'pointer'
                }}
              >
                <option value="featured">Featured First</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Sidebar Filters + Product Grid */}
        <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start' }}>
          {/* Desktop Filter Sidebar */}
          <aside
            style={{
              width: '260px',
              flexShrink: 0,
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '1.5rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}
            className="hide-mobile"
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Filter size={18} color="var(--primary)" /> Filters
              </h3>
              <button
                onClick={resetFilters}
                style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}
              >
                <RefreshCw size={12} /> Reset
              </button>
            </div>

            {/* Category Filter */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', color: 'var(--text-primary)' }}>
                Categories
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                <button
                  onClick={() => setSelectedCategory('all')}
                  style={{
                    textAlign: 'left',
                    padding: '0.4rem 0.65rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.85rem',
                    fontWeight: selectedCategory === 'all' ? 800 : 500,
                    color: selectedCategory === 'all' ? 'var(--primary)' : 'var(--text-secondary)',
                    backgroundColor: selectedCategory === 'all' ? 'var(--primary-light)' : 'transparent'
                  }}
                >
                  All Categories ({products.length})
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.slug)}
                    style={{
                      textAlign: 'left',
                      padding: '0.4rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem',
                      fontWeight: selectedCategory === cat.slug ? 800 : 500,
                      color: selectedCategory === cat.slug ? 'var(--primary)' : 'var(--text-secondary)',
                      backgroundColor: selectedCategory === cat.slug ? 'var(--primary-light)' : 'transparent'
                    }}
                  >
                    {cat.name} ({products.filter((p) => p.categorySlug === cat.slug).length})
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                  Max Price
                </h4>
                <span style={{ fontSize: '0.85rem', fontWeight: 800, color: 'var(--primary)' }}>
                  ${maxPrice}
                </span>
              </div>
              <input
                type="range"
                min="20"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%', accentColor: 'var(--primary)' }}
              />
            </div>

            {/* Rating Filter */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
                Minimum Rating
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {[0, 4.5, 4.8].map((stars) => (
                  <button
                    key={stars}
                    onClick={() => setMinRating(stars)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.4rem 0.65rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.85rem',
                      color: minRating === stars ? 'var(--primary)' : 'var(--text-secondary)',
                      backgroundColor: minRating === stars ? 'var(--primary-light)' : 'transparent'
                    }}
                  >
                    <Star size={14} fill={minRating === stars ? 'var(--primary)' : 'none'} />
                    {stars === 0 ? 'All Ratings' : `${stars}+ Stars Only`}
                  </button>
                ))}
              </div>
            </div>

            {/* On Sale Filter */}
            <div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', fontSize: '0.875rem', fontWeight: 700 }}>
                <input
                  type="checkbox"
                  checked={onSaleOnly}
                  onChange={(e) => setOnSaleOnly(e.target.checked)}
                  style={{ width: '16px', height: '16px', accentColor: 'var(--highlight)' }}
                />
                <span style={{ color: 'var(--highlight)' }}>Discounted Deals Only</span>
              </label>
            </div>
          </aside>

          {/* Product Grid Area */}
          <main style={{ flex: 1, minWidth: 0 }}>
            <ProductGrid
              products={filteredProducts}
              emptyMessage="No products match your criteria. Try adjusting your search or resetting filters."
              onClearFilters={resetFilters}
            />
          </main>
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      {showMobileFilter && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 1500,
            backgroundColor: 'rgba(15, 23, 42, 0.6)',
            display: 'flex',
            justifyContent: 'flex-start'
          }}
          onClick={() => setShowMobileFilter(false)}
        >
          <div
            style={{
              width: '85%',
              maxWidth: '320px',
              height: '100%',
              backgroundColor: '#ffffff',
              padding: '1.5rem',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.5rem'
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>Filter Products</h3>
              <button onClick={() => setShowMobileFilter(false)}>
                <X size={20} />
              </button>
            </div>

            {/* Mobile Category List */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Category</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                <button
                  onClick={() => { setSelectedCategory('all'); setShowMobileFilter(false); }}
                  style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.85rem' }}
                >
                  All Categories
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => { setSelectedCategory(cat.slug); setShowMobileFilter(false); }}
                    style={{ textAlign: 'left', padding: '0.5rem', fontSize: '0.85rem', fontWeight: selectedCategory === cat.slug ? 700 : 400 }}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Mobile Price Slider */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.5rem' }}>Max Price: ${maxPrice}</h4>
              <input
                type="range"
                min="20"
                max="300"
                step="10"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                style={{ width: '100%' }}
              />
            </div>

            <button onClick={resetFilters} className="btn btn-outline btn-full">
              Reset Filters
            </button>
          </div>
        </div>
      )}

      {/* Global Quick View Modal */}
      <QuickViewModal />
    </div>
  );
};
