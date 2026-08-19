import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useShop } from '../context/ShopContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { ProductGrid } from '../components/product/ProductGrid';
import { QuickViewModal } from '../components/product/QuickViewModal';
import {
  Star,
  ShoppingBag,
  Heart,
  Plus,
  Minus,
  Check,
  Truck,
  ShieldCheck,
  RotateCcw,
  ArrowRight,
  UserCheck
} from 'lucide-react';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { addToCart, toggleWishlist, isInWishlist, addRecentlyViewed } = useShop();

  // Find product by slug or id
  const product = products.find((p) => p.slug === id || p.id === id);

  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'specs' | 'reviews'>('description');

  useEffect(() => {
    if (product) {
      setSelectedImage(product.images[0]);
      setQuantity(1);
      addRecentlyViewed(product);
      window.scrollTo(0, 0);
    }
  }, [id, product]);

  if (!product) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Product Not Found</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          We could not find the product you requested. It may be out of stock or removed.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop Store
        </Link>
      </div>
    );
  }

  const isWishlisted = isInWishlist(product.id);
  const relatedProducts = products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  const handleBuyNow = () => {
    addToCart(product, quantity);
    navigate('/checkout');
  };

  return (
    <div style={{ padding: '2.5rem 0 5rem 0' }}>
      <div className="container">
        {/* Breadcrumb Navigation */}
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '2rem' }}>
          <Link to="/" style={{ color: 'var(--text-secondary)' }}>Home</Link> /{' '}
          <Link to="/shop" style={{ color: 'var(--text-secondary)' }}>Shop</Link> /{' '}
          <Link to={`/category/${product.categorySlug}`} style={{ color: 'var(--text-secondary)' }}>
            {product.category}
          </Link>{' '}
          / <strong style={{ color: 'var(--text-primary)' }}>{product.name}</strong>
        </div>

        {/* Main Product Details Layout */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
            gap: '3rem',
            marginBottom: '4rem',
            alignItems: 'flex-start'
          }}
        >
          {/* Left Column: Image Gallery */}
          <div>
            {/* Main Stage Image */}
            <div
              style={{
                width: '100%',
                paddingTop: '90%',
                position: 'relative',
                borderRadius: 'var(--radius-lg)',
                overflow: 'hidden',
                backgroundColor: '#ffffff',
                border: '1px solid var(--border-color)',
                boxShadow: 'var(--shadow-md)',
                marginBottom: '1rem'
              }}
            >
              <ImageWithFallback
                src={selectedImage || product.images[0]}
                alt={product.name}
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover'
                }}
              />

              {product.discount > 0 && (
                <span
                  className="badge badge-sale"
                  style={{ position: 'absolute', top: '1rem', left: '1rem', fontSize: '0.85rem' }}
                >
                  Save {product.discount}%
                </span>
              )}
            </div>

            {/* Thumbnail Navigation */}
            {product.images.length > 1 && (
              <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(img)}
                    style={{
                      width: '76px',
                      height: '76px',
                      borderRadius: 'var(--radius-md)',
                      overflow: 'hidden',
                      border: selectedImage === img ? '2.5px solid var(--primary)' : '1px solid var(--border-color)',
                      padding: 0,
                      cursor: 'pointer',
                      boxShadow: 'var(--shadow-sm)'
                    }}
                  >
                    <img src={img} alt={`Thumbnail ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Right Column: Information & Actions */}
          <div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.5rem'
              }}
            >
              {product.category}
            </div>

            <h1
              style={{
                fontSize: 'clamp(1.6rem, 3vw, 2.2rem)',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.25,
                marginBottom: '0.85rem'
              }}
            >
              {product.name}
            </h1>

            {/* Ratings & Stock Status */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1.25rem',
                marginBottom: '1.25rem',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <div style={{ display: 'flex', color: '#f59e0b' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.95rem', fontWeight: 800 }}>{product.rating}</span>
                <span style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
                  ({product.reviewCount} customer reviews)
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  color: 'var(--accent)'
                }}
              >
                <Check size={16} /> In Stock ({product.stock} units available)
              </div>
            </div>

            {/* Price Box */}
            <div
              style={{
                padding: '1.25rem 1.5rem',
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                marginBottom: '1.5rem',
                display: 'flex',
                alignItems: 'baseline',
                gap: '1rem'
              }}
            >
              <span style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--primary)' }}>
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice > product.price && (
                <span
                  style={{
                    fontSize: '1.2rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'line-through'
                  }}
                >
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Short Summary Description */}
            <p
              style={{
                fontSize: '0.95rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '1.75rem'
              }}
            >
              {product.shortDescription || product.description}
            </p>

            {/* Quantity Selector & Main CTAs */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.5rem',
                flexWrap: 'wrap'
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1.5px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  height: '48px',
                  backgroundColor: '#ffffff'
                }}
              >
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '0 14px', height: '100%', color: 'var(--text-secondary)' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ padding: '0 14px', fontWeight: 800, fontSize: '1rem' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  style={{ padding: '0 14px', height: '100%', color: 'var(--text-secondary)' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => addToCart(product, quantity)}
                className="btn btn-primary btn-lg"
                style={{ flex: 1, minWidth: '180px' }}
              >
                <ShoppingBag size={20} /> Add to Cart
              </button>

              <button
                onClick={handleBuyNow}
                className="btn btn-secondary btn-lg"
                style={{ flex: 1, minWidth: '160px' }}
              >
                Buy Now <ArrowRight size={18} />
              </button>

              <button
                onClick={() => toggleWishlist(product)}
                style={{
                  width: '48px',
                  height: '48px',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--border-color)',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isWishlisted ? 'var(--highlight)' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
                aria-label="Toggle Wishlist"
              >
                <Heart size={22} fill={isWishlisted ? 'var(--highlight)' : 'none'} />
              </button>
            </div>

            {/* Trust Features Strip */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '1rem',
                padding: '1.25rem',
                border: '1px solid var(--border-color)',
                borderRadius: 'var(--radius-md)',
                backgroundColor: '#ffffff'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <Truck size={18} color="var(--primary)" />
                <span>Free Express Shipping</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <RotateCcw size={18} color="var(--accent)" />
                <span>30-Day Easy Returns</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', fontWeight: 600 }}>
                <ShieldCheck size={18} color="var(--highlight)" />
                <span>1-Year Official Warranty</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Detailed Specifications & Reviews */}
        <div
          style={{
            backgroundColor: '#ffffff',
            borderRadius: 'var(--radius-lg)',
            border: '1px solid var(--border-color)',
            overflow: 'hidden',
            marginBottom: '4rem'
          }}
        >
          {/* Tab Controls */}
          <div
            style={{
              display: 'flex',
              borderBottom: '1px solid var(--border-color)',
              backgroundColor: 'var(--bg-main)'
            }}
          >
            <button
              onClick={() => setActiveTab('description')}
              style={{
                padding: '1rem 1.75rem',
                fontWeight: 700,
                fontSize: '0.95rem',
                color: activeTab === 'description' ? 'var(--primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'description' ? '3px solid var(--primary)' : 'none',
                backgroundColor: activeTab === 'description' ? '#ffffff' : 'transparent'
              }}
            >
              Product Overview
            </button>

            <button
              onClick={() => setActiveTab('specs')}
              style={{
                padding: '1rem 1.75rem',
                fontWeight: 700,
                fontSize: '0.95rem',
                color: activeTab === 'specs' ? 'var(--primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'specs' ? '3px solid var(--primary)' : 'none',
                backgroundColor: activeTab === 'specs' ? '#ffffff' : 'transparent'
              }}
            >
              Specifications
            </button>

            <button
              onClick={() => setActiveTab('reviews')}
              style={{
                padding: '1rem 1.75rem',
                fontWeight: 700,
                fontSize: '0.95rem',
                color: activeTab === 'reviews' ? 'var(--primary)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'reviews' ? '3px solid var(--primary)' : 'none',
                backgroundColor: activeTab === 'reviews' ? '#ffffff' : 'transparent'
              }}
            >
              Reviews ({product.reviews ? product.reviews.length : product.reviewCount})
            </button>
          </div>

          {/* Tab Content */}
          <div style={{ padding: '2rem' }}>
            {activeTab === 'description' && (
              <div style={{ lineHeight: 1.8, color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                <p style={{ marginBottom: '1rem' }}>{product.description}</p>
                <p>
                  All VELORA products undergo strict quality inspection before dispatch. Designed for durability, modern functionality, and effortless style in your daily routine.
                </p>
              </div>
            )}

            {activeTab === 'specs' && (
              <div>
                {product.specifications ? (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.9rem' }}>
                    <tbody>
                      {Object.entries(product.specifications).map(([key, value], idx) => (
                        <tr key={key} style={{ backgroundColor: idx % 2 === 0 ? 'var(--bg-subtle)' : '#ffffff' }}>
                          <td style={{ padding: '0.75rem 1rem', fontWeight: 700, width: '35%', borderBottom: '1px solid var(--border-color)' }}>
                            {key}
                          </td>
                          <td style={{ padding: '0.75rem 1rem', color: 'var(--text-secondary)', borderBottom: '1px solid var(--border-color)' }}>
                            {value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>Standard manufacturer specifications apply.</p>
                )}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {product.reviews && product.reviews.length > 0 ? (
                  product.reviews.map((rev) => (
                    <div
                      key={rev.id}
                      style={{
                        padding: '1.25rem',
                        backgroundColor: 'var(--bg-main)',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid var(--border-color)'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                          <strong style={{ fontSize: '0.95rem' }}>{rev.author}</strong>
                          {rev.verified && (
                            <span style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                              <UserCheck size={12} /> Verified Buyer
                            </span>
                          )}
                        </div>
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{rev.date}</span>
                      </div>

                      <div style={{ display: 'flex', color: '#f59e0b', gap: '2px', marginBottom: '0.5rem' }}>
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill={i < rev.rating ? '#f59e0b' : 'none'} />
                        ))}
                      </div>

                      <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                        {rev.comment}
                      </p>
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-secondary)' }}>
                    Be the first to write a review for <strong>{product.name}</strong>!
                  </p>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Related Products Recommendations */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.6rem', fontWeight: 800, marginBottom: '1.5rem' }}>
              Related Products You Might Like
            </h2>
            <ProductGrid products={relatedProducts} />
          </div>
        )}
      </div>

      <QuickViewModal />
    </div>
  );
};
