import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { X, Star, ShoppingBag, Heart, Check, Plus, Minus, ArrowRight, Shield } from 'lucide-react';
import { useShop } from '../../context/ShopContext';
import { ImageWithFallback } from '../common/ImageWithFallback';

export const QuickViewModal: React.FC = () => {
  const { quickViewProduct, closeQuickView, addToCart, toggleWishlist, isInWishlist } = useShop();
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedImage(quickViewProduct.images[0]);
      setQuantity(1);
    }
  }, [quickViewProduct]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeQuickView();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [closeQuickView]);

  if (!quickViewProduct) return null;

  const isWishlisted = isInWishlist(quickViewProduct.id);

  return (
    <div className="modal-backdrop" onClick={closeQuickView}>
      <div
        className="animate-slide-up"
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '90vh',
          backgroundColor: '#ffffff',
          borderRadius: 'var(--radius-lg)',
          boxShadow: 'var(--shadow-xl)',
          overflowY: 'auto',
          position: 'relative',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))'
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={closeQuickView}
          style={{
            position: 'absolute',
            top: '1rem',
            right: '1rem',
            zIndex: 10,
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-subtle)',
            color: 'var(--text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
          aria-label="Close modal"
        >
          <X size={20} />
        </button>

        {/* Product Images Column */}
        <div style={{ padding: '2rem', backgroundColor: 'var(--bg-main)' }}>
          <div
            style={{
              width: '100%',
              paddingTop: '80%',
              position: 'relative',
              borderRadius: 'var(--radius-md)',
              overflow: 'hidden',
              marginBottom: '1rem',
              backgroundColor: '#ffffff'
            }}
          >
            <ImageWithFallback
              src={selectedImage || quickViewProduct.images[0]}
              alt={quickViewProduct.name}
              style={{
                position: 'absolute',
                inset: 0,
                width: '100%',
                height: '100%',
                objectFit: 'cover'
              }}
            />
          </div>

          {/* Thumbnails */}
          {quickViewProduct.images.length > 1 && (
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              {quickViewProduct.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: 'var(--radius-sm)',
                    overflow: 'hidden',
                    border: selectedImage === img ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                    padding: 0
                  }}
                >
                  <img src={img} alt={`Thumbnail ${i}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product Info Column */}
        <div
          style={{
            padding: '2rem',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '0.8rem',
                fontWeight: 700,
                color: 'var(--primary)',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                marginBottom: '0.4rem'
              }}
            >
              {quickViewProduct.category}
            </div>

            <h2
              style={{
                fontSize: '1.4rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                lineHeight: 1.3,
                marginBottom: '0.75rem'
              }}
            >
              {quickViewProduct.name}
            </h2>

            {/* Rating & Stock */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1rem',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <div style={{ display: 'flex', color: '#f59e0b' }}>
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      fill={i < Math.floor(quickViewProduct.rating) ? '#f59e0b' : 'none'}
                    />
                  ))}
                </div>
                <span style={{ fontSize: '0.875rem', fontWeight: 700 }}>
                  {quickViewProduct.rating}
                </span>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                  ({quickViewProduct.reviewCount} reviews)
                </span>
              </div>

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  color: quickViewProduct.stock > 0 ? 'var(--accent)' : 'var(--error)'
                }}
              >
                <Check size={14} /> In Stock ({quickViewProduct.stock} units left)
              </div>
            </div>

            {/* Price */}
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.75rem',
                marginBottom: '1.25rem'
              }}
            >
              <span style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--primary)' }}>
                ${quickViewProduct.price.toFixed(2)}
              </span>
              {quickViewProduct.originalPrice > quickViewProduct.price && (
                <span style={{ fontSize: '1.1rem', color: 'var(--text-muted)', textDecoration: 'line-through' }}>
                  ${quickViewProduct.originalPrice.toFixed(2)}
                </span>
              )}
              {quickViewProduct.discount > 0 && (
                <span className="badge badge-sale">Save {quickViewProduct.discount}%</span>
              )}
            </div>

            {/* Short Description */}
            <p
              style={{
                fontSize: '0.9rem',
                color: 'var(--text-secondary)',
                lineHeight: 1.6,
                marginBottom: '1.5rem'
              }}
            >
              {quickViewProduct.shortDescription || quickViewProduct.description}
            </p>
          </div>

          <div>
            {/* Quantity Selector & Action Buttons */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '1rem',
                marginBottom: '1.25rem',
                flexWrap: 'wrap'
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  border: '1.5px solid var(--border-color)',
                  borderRadius: 'var(--radius-md)',
                  height: '46px',
                  backgroundColor: '#ffffff'
                }}
              >
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  style={{ padding: '0 12px', height: '100%', color: 'var(--text-secondary)' }}
                >
                  <Minus size={16} />
                </button>
                <span style={{ padding: '0 12px', fontWeight: 800, fontSize: '0.95rem' }}>
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => q + 1)}
                  style={{ padding: '0 12px', height: '100%', color: 'var(--text-secondary)' }}
                >
                  <Plus size={16} />
                </button>
              </div>

              <button
                onClick={() => {
                  addToCart(quickViewProduct, quantity);
                  closeQuickView();
                }}
                className="btn btn-primary btn-lg"
                style={{ flex: 1, minWidth: '180px' }}
              >
                <ShoppingBag size={18} /> Add to Cart
              </button>

              <button
                onClick={() => toggleWishlist(quickViewProduct)}
                style={{
                  width: '46px',
                  height: '46px',
                  borderRadius: 'var(--radius-md)',
                  border: '1.5px solid var(--border-color)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: isWishlisted ? 'var(--highlight)' : 'var(--text-secondary)',
                  cursor: 'pointer'
                }}
                aria-label="Wishlist"
              >
                <Heart size={20} fill={isWishlisted ? 'var(--highlight)' : 'none'} />
              </button>
            </div>

            {/* View Full Details Link */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Link
                to={`/product/${quickViewProduct.slug}`}
                onClick={closeQuickView}
                style={{
                  fontSize: '0.875rem',
                  fontWeight: 700,
                  color: 'var(--primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.35rem'
                }}
              >
                View Full Product Details <ArrowRight size={16} />
              </Link>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <Shield size={14} color="var(--accent)" /> 1-Year Official Warranty
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
