import React from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ProductCard } from '../components/product/ProductCard';
import { Heart, ShoppingBag, ArrowRight } from 'lucide-react';
import { QuickViewModal } from '../components/product/QuickViewModal';

export const WishlistPage: React.FC = () => {
  const { wishlist, moveWishlistToCart } = useShop();

  if (wishlist.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            backgroundColor: 'var(--highlight-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
            color: 'var(--highlight)'
          }}
        >
          <Heart size={42} />
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Your Wishlist is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '450px', margin: '0 auto 2rem auto' }}>
          Explore our store and tap the heart icon on any product to save items for later.
        </p>
        <Link to="/shop" className="btn btn-primary btn-lg">
          Explore Products <ArrowRight size={20} />
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: '3rem 0 5rem 0' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ marginBottom: '2rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>My Saved Wishlist</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              You have {wishlist.length} saved products in your wishlist.
            </p>
          </div>

          <button
            onClick={() => {
              wishlist.forEach((product) => moveWishlistToCart(product));
            }}
            className="btn btn-primary btn-md"
          >
            <ShoppingBag size={18} /> Move All Items To Cart
          </button>
        </div>

        {/* Wishlist Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {wishlist.map((product) => (
            <div key={product.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <ProductCard product={product} />
              <button
                onClick={() => moveWishlistToCart(product)}
                className="btn btn-secondary btn-sm"
                style={{ marginTop: '0.5rem', width: '100%' }}
              >
                <ShoppingBag size={16} /> Move To Cart
              </button>
            </div>
          ))}
        </div>
      </div>

      <QuickViewModal />
    </div>
  );
};
