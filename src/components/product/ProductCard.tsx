import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Heart, Eye, ShoppingBag } from 'lucide-react';
import type { Product } from '../../types/ecommerce';
import { useShop } from '../../context/ShopContext';
import { ImageWithFallback } from '../common/ImageWithFallback';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isInWishlist, openQuickView } = useShop();
  const isWishlisted = isInWishlist(product.id);

  return (
    <div
      className="card"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
        backgroundColor: '#ffffff'
      }}
    >
      {/* Image Container */}
      <div
        style={{
          position: 'relative',
          paddingTop: '100%', // 1:1 Aspect ratio
          overflow: 'hidden',
          backgroundColor: 'var(--bg-subtle)'
        }}
      >
        <Link
          to={`/product/${product.slug}`}
          style={{ position: 'absolute', inset: 0 }}
        >
          <ImageWithFallback
            src={product.images[0]}
            alt={product.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              transition: 'transform 0.5s ease'
            }}
            className="product-card-img"
          />
        </Link>

        {/* Badges Overlay */}
        <div
          style={{
            position: 'absolute',
            top: '0.75rem',
            left: '0.75rem',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.35rem',
            zIndex: 2
          }}
        >
          {product.discount > 0 && (
            <span className="badge badge-sale">-{product.discount}%</span>
          )}
          {product.newArrival && <span className="badge badge-new">New</span>}
          {product.bestSeller && <span className="badge badge-hot">Hot</span>}
        </div>

        {/* Wishlist Toggle Button */}
        <button
          onClick={() => toggleWishlist(product)}
          style={{
            position: 'absolute',
            top: '0.75rem',
            right: '0.75rem',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(4px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: isWishlisted ? 'var(--highlight)' : 'var(--text-secondary)',
            boxShadow: 'var(--shadow-sm)',
            transition: 'transform 0.2s ease, color 0.2s ease',
            zIndex: 2
          }}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={18} fill={isWishlisted ? 'var(--highlight)' : 'none'} />
        </button>

        {/* Quick View Button Hover Overlay */}
        <div
          style={{
            position: 'absolute',
            bottom: '0.75rem',
            left: '0.75rem',
            right: '0.75rem',
            zIndex: 2
          }}
        >
          <button
            onClick={() => openQuickView(product)}
            className="btn btn-secondary btn-sm btn-full"
            style={{
              opacity: 0.95,
              fontSize: '0.8rem',
              boxShadow: 'var(--shadow-md)'
            }}
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Card Details */}
      <div
        style={{
          padding: '1.15rem',
          display: 'flex',
          flexDirection: 'column',
          flex: 1,
          justifyContent: 'space-between'
        }}
      >
        <div>
          {/* Category */}
          <div
            style={{
              fontSize: '0.75rem',
              fontWeight: 600,
              color: 'var(--text-muted)',
              marginBottom: '0.3rem',
              textTransform: 'uppercase',
              letterSpacing: '0.04em'
            }}
          >
            {product.category}
          </div>

          {/* Product Name */}
          <Link
            to={`/product/${product.slug}`}
            style={{
              fontSize: '0.95rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: '1.35',
              display: '-webkit-box',
              WebkitLineClamp: 2,
              WebkitBoxOrient: 'vertical',
              overflow: 'hidden',
              marginBottom: '0.5rem'
            }}
          >
            {product.name}
          </Link>

          {/* Rating */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.35rem',
              marginBottom: '0.75rem'
            }}
          >
            <div style={{ display: 'flex', color: '#f59e0b' }}>
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  fill={i < Math.floor(product.rating) ? '#f59e0b' : 'none'}
                />
              ))}
            </div>
            <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-primary)' }}>
              {product.rating}
            </span>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              ({product.reviewCount})
            </span>
          </div>
        </div>

        {/* Price & Add to Cart Action */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '0.75rem',
            borderTop: '1px solid var(--border-color)',
            marginTop: '0.5rem'
          }}
        >
          <div>
            <div
              style={{
                fontSize: '1.15rem',
                fontWeight: 800,
                color: 'var(--primary)'
              }}
            >
              ${product.price.toFixed(2)}
            </div>
            {product.originalPrice > product.price && (
              <div
                style={{
                  fontSize: '0.75rem',
                  color: 'var(--text-muted)',
                  textDecoration: 'line-through'
                }}
              >
                ${product.originalPrice.toFixed(2)}
              </div>
            )}
          </div>

          <button
            onClick={() => addToCart(product, 1)}
            className="btn btn-primary btn-sm"
            style={{ padding: '0.5rem 0.85rem' }}
            aria-label="Add to cart"
          >
            <ShoppingBag size={16} /> Add
          </button>
        </div>
      </div>
    </div>
  );
};
