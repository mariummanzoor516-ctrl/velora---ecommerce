import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { ImageWithFallback } from '../components/common/ImageWithFallback';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag, Tag, ShieldCheck, X } from 'lucide-react';

export const CartPage: React.FC = () => {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    clearCart,
    subtotal,
    shippingFee,
    discountAmount,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
    total
  } = useShop();

  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const success = applyCoupon(couponInput);
      if (success) {
        setCouponInput('');
      }
    }
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <div
          style={{
            width: '90px',
            height: '90px',
            borderRadius: '50%',
            backgroundColor: 'var(--bg-subtle)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto',
            color: 'var(--text-muted)'
          }}
        >
          <ShoppingBag size={42} />
        </div>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '0.5rem' }}>Your Shopping Cart is Empty</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '450px', margin: '0 auto 2rem auto' }}>
          Explore our wide range of premium electronics, home living decor, and lifestyle accessories to add items to your cart.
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
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>Shopping Cart</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              You have {cart.reduce((sum, item) => sum + item.quantity, 0)} items in your cart.
            </p>
          </div>

          <button onClick={clearCart} className="btn btn-ghost btn-sm" style={{ color: 'var(--error)' }}>
            <Trash2 size={16} /> Clear Entire Cart
          </button>
        </div>

        {/* Layout: Cart Items Table + Order Summary */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'flex-start' }}>
          {/* Cart Items List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {cart.map((item) => (
              <div
                key={item.product.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.25rem',
                  padding: '1.25rem',
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  boxShadow: 'var(--shadow-sm)',
                  flexWrap: 'wrap'
                }}
              >
                {/* Product Image */}
                <div
                  style={{
                    width: '90px',
                    height: '90px',
                    borderRadius: 'var(--radius-md)',
                    overflow: 'hidden',
                    flexShrink: 0,
                    backgroundColor: 'var(--bg-subtle)'
                  }}
                >
                  <ImageWithFallback src={item.product.images[0]} alt={item.product.name} />
                </div>

                {/* Details */}
                <div style={{ flex: 1, minWidth: '180px' }}>
                  <Link
                    to={`/product/${item.product.slug}`}
                    style={{
                      fontSize: '1rem',
                      fontWeight: 700,
                      color: 'var(--text-primary)',
                      lineHeight: 1.3,
                      display: 'block',
                      marginBottom: '0.35rem'
                    }}
                  >
                    {item.product.name}
                  </Link>

                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                    Category: {item.product.category}
                  </div>

                  <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--primary)' }}>
                    ${item.product.price.toFixed(2)}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    border: '1.5px solid var(--border-color)',
                    borderRadius: 'var(--radius-md)',
                    height: '40px',
                    backgroundColor: '#ffffff'
                  }}
                >
                  <button
                    onClick={() => updateQuantity(item.product.id, -1)}
                    style={{ padding: '0 10px', height: '100%', color: 'var(--text-secondary)' }}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ padding: '0 12px', fontWeight: 800, fontSize: '0.9rem' }}>
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => updateQuantity(item.product.id, 1)}
                    style={{ padding: '0 10px', height: '100%', color: 'var(--text-secondary)' }}
                    aria-label="Increase quantity"
                  >
                    <Plus size={14} />
                  </button>
                </div>

                {/* Total per Item & Delete */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem', marginLeft: 'auto' }}>
                  <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>

                  <button
                    onClick={() => removeFromCart(item.product.id)}
                    style={{
                      color: 'var(--error)',
                      padding: '6px',
                      borderRadius: 'var(--radius-sm)',
                      cursor: 'pointer'
                    }}
                    title="Remove item"
                    aria-label="Remove item from cart"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sidebar */}
          <div
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '1.75rem',
              boxShadow: 'var(--shadow-md)',
              display: 'flex',
              flexDirection: 'column',
              gap: '1.25rem'
            }}
          >
            <h3 style={{ fontSize: '1.2rem', fontWeight: 800, borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
              Order Summary
            </h3>

            {/* Promo Code Form */}
            {appliedCoupon ? (
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '0.65rem 1rem',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: 'var(--accent-light)',
                  color: 'var(--accent)',
                  fontWeight: 700,
                  fontSize: '0.85rem'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <Tag size={16} /> Promo Code Applied: <strong>{appliedCoupon}</strong> (-15%)
                </span>
                <button
                  onClick={removeCoupon}
                  style={{ color: 'var(--error)', padding: '2px', cursor: 'pointer' }}
                  title="Remove coupon"
                  aria-label="Remove coupon"
                >
                  <X size={16} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyCoupon} style={{ display: 'flex', gap: '0.5rem' }}>
                <input
                  type="text"
                  placeholder="Promo Code (e.g. VELORA15)"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  className="input-field"
                  style={{ height: '40px', fontSize: '0.85rem' }}
                />
                <button type="submit" className="btn btn-secondary btn-sm" style={{ height: '40px' }}>
                  Apply
                </button>
              </form>
            )}

            {/* Line Items */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Subtotal:</span>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${subtotal.toFixed(2)}</span>
              </div>

              {discountAmount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent)' }}>
                  <span>VIP Discount (15%):</span>
                  <span style={{ fontWeight: 700 }}>-${discountAmount.toFixed(2)}</span>
                </div>
              )}

              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Delivery Charges:</span>
                <span style={{ fontWeight: 700, color: shippingFee === 0 ? 'var(--accent)' : 'var(--text-primary)' }}>
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '1.25rem',
                fontWeight: 800,
                color: 'var(--text-primary)',
                borderTop: '1px dashed var(--border-color)',
                paddingTop: '1rem'
              }}
            >
              <span>Grand Total:</span>
              <span style={{ color: 'var(--primary)' }}>${total.toFixed(2)}</span>
            </div>

            <button onClick={() => navigate('/checkout')} className="btn btn-primary btn-full btn-lg">
              Proceed to Checkout <ArrowRight size={20} />
            </button>

            <div style={{ textAlign: 'center', fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
              <ShieldCheck size={16} color="var(--accent)" /> 100% Cash on Delivery & SSL Guaranteed
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
