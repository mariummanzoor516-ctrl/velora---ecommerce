import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import type { Order, ShippingAddress } from '../types/ecommerce';
import { Truck, CreditCard, Wallet, ArrowRight, Lock, Tag, AlertCircle } from 'lucide-react';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, shippingFee, discountAmount, appliedCoupon, applyCoupon, removeCoupon, total, addOrder, showToast } = useShop();
  const navigate = useNavigate();

  const [couponInput, setCouponInput] = useState('');
  const [formData, setFormData] = useState<ShippingAddress>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    notes: ''
  });

  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Card Payment'>('Cash on Delivery');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  if (cart.length === 0) {
    return (
      <div className="container" style={{ padding: '5rem 1.5rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '1.8rem', fontWeight: 800, marginBottom: '1rem' }}>No Items in Cart for Checkout</h2>
        <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
          Please add items to your cart before proceeding to checkout.
        </p>
        <Link to="/shop" className="btn btn-primary">
          Back to Shop Store
        </Link>
      </div>
    );
  }

  const validate = () => {
    const errs: { [key: string]: string } = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.fullName.trim() || formData.fullName.trim().length < 2) {
      errs.fullName = 'Full Name must be at least 2 characters';
    }
    if (!formData.email.trim() || !emailRegex.test(formData.email.trim())) {
      errs.email = 'Please enter a valid email address (e.g. sarah@example.com)';
    }
    if (!formData.phone.trim() || formData.phone.replace(/[^0-9]/g, '').length < 7) {
      errs.phone = 'Please enter a valid contact phone number (min 7 digits)';
    }
    if (!formData.address.trim()) errs.address = 'Street Address is required';
    if (!formData.city.trim()) errs.city = 'City Name is required';
    if (!formData.postalCode.trim()) errs.postalCode = 'Postal Code is required';

    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (couponInput.trim()) {
      const success = applyCoupon(couponInput);
      if (success) setCouponInput('');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      showToast('Please complete all required shipping fields correctly.', 'error', 'Form Validation Error');
      return;
    }

    // Generate unique order number (e.g. VEL-892410)
    const randomNum = Math.floor(100000 + Math.random() * 900000);
    const orderNumber = `VEL-${randomNum}`;

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9),
      orderNumber,
      createdAt: new Date().toISOString(),
      status: 'Order Placed',
      items: cart.map((item) => ({
        id: item.product.id,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        image: item.product.images[0]
      })),
      shippingAddress: formData,
      paymentMethod,
      subtotal,
      shippingFee,
      discount: discountAmount,
      total,
      estimatedDelivery: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toLocaleDateString('en-US', {
        weekday: 'short',
        month: 'short',
        day: 'numeric'
      })
    };

    addOrder(newOrder);
    showToast(`Order #${orderNumber} placed successfully!`, 'success', 'Order Confirmed');
    navigate(`/order-success?orderId=${newOrder.orderNumber}`);
  };

  return (
    <div style={{ padding: '3rem 0 5rem 0' }}>
      <div className="container">
        {/* Breadcrumb */}
        <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>
          <Link to="/cart">Cart</Link> / <strong style={{ color: 'var(--text-primary)' }}>Checkout</strong>
        </div>

        <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '2rem' }}>Checkout & Delivery Details</h1>

        <form onSubmit={handleSubmitOrder}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2.5rem', alignItems: 'flex-start' }}>
            {/* Left Column: Shipping & Payment Form */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
              {/* Shipping Address Box */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  padding: '1.75rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Truck size={20} color="var(--primary)" /> Delivery Information
                </h3>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      placeholder="e.g. Sarah Jenkins"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className={`input-field ${errors.fullName ? 'input-error' : ''}`}
                    />
                    {errors.fullName && <span className="error-text">{errors.fullName}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      placeholder="e.g. +1 (555) 019-2834"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`input-field ${errors.phone ? 'input-error' : ''}`}
                    />
                    {errors.phone && <span className="error-text">{errors.phone}</span>}
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address (For Order Confirmation Receipt) *</label>
                  <input
                    type="email"
                    placeholder="e.g. sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={`input-field ${errors.email ? 'input-error' : ''}`}
                  />
                  {errors.email && <span className="error-text">{errors.email}</span>}
                </div>

                <div className="form-group">
                  <label className="form-label">Street Address *</label>
                  <input
                    type="text"
                    placeholder="House / Apartment #, Street Name, Landmark"
                    value={formData.address}
                    onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                    className={`input-field ${errors.address ? 'input-error' : ''}`}
                  />
                  {errors.address && <span className="error-text">{errors.address}</span>}
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '1rem' }}>
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      placeholder="City Name"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`input-field ${errors.city ? 'input-error' : ''}`}
                    />
                    {errors.city && <span className="error-text">{errors.city}</span>}
                  </div>

                  <div className="form-group">
                    <label className="form-label">Postal Code *</label>
                    <input
                      type="text"
                      placeholder="e.g. 10001"
                      value={formData.postalCode}
                      onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      className={`input-field ${errors.postalCode ? 'input-error' : ''}`}
                    />
                    {errors.postalCode && <span className="error-text">{errors.postalCode}</span>}
                  </div>
                </div>

                <div className="form-group" style={{ marginBottom: 0 }}>
                  <label className="form-label">Delivery Notes / Instructions (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Special instructions for delivery rider (e.g. ring doorbell, leave at front desk)..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="input-field"
                  />
                </div>
              </div>

              {/* Payment Option Selection Box */}
              <div
                style={{
                  backgroundColor: '#ffffff',
                  borderRadius: 'var(--radius-lg)',
                  border: '1px solid var(--border-color)',
                  padding: '1.75rem',
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '1.25rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CreditCard size={20} color="var(--primary)" /> Select Payment Method
                </h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  {/* Cash on Delivery Option */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === 'Cash on Delivery' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: paymentMethod === 'Cash on Delivery' ? 'var(--primary-light)' : '#ffffff',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Cash on Delivery'}
                      onChange={() => setPaymentMethod('Cash on Delivery')}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                    />
                    <Wallet size={24} color="var(--primary)" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                        Cash on Delivery (COD)
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                        Pay cash directly to the courier agent when your parcel arrives.
                      </div>
                    </div>
                  </label>

                  {/* Online Card Payment Placeholder Option */}
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '1rem',
                      padding: '1.25rem',
                      borderRadius: 'var(--radius-md)',
                      border: paymentMethod === 'Card Payment' ? '2px solid var(--primary)' : '1px solid var(--border-color)',
                      backgroundColor: paymentMethod === 'Card Payment' ? 'var(--primary-light)' : '#ffffff',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'Card Payment'}
                      onChange={() => setPaymentMethod('Card Payment')}
                      style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }}
                    />
                    <CreditCard size={24} color="var(--accent)" />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 800, color: 'var(--text-primary)', fontSize: '0.95rem' }}>
                        Credit / Debit Card (Visa, MasterCard, Amex)
                      </div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                        Demo Gateway Interface — No real card charge processed.
                      </div>
                    </div>
                  </label>

                  {paymentMethod === 'Card Payment' && (
                    <div
                      style={{
                        padding: '1rem',
                        borderRadius: 'var(--radius-md)',
                        backgroundColor: 'var(--bg-subtle)',
                        border: '1px solid var(--border-color)',
                        fontSize: '0.825rem',
                        color: 'var(--text-secondary)',
                        display: 'flex',
                        gap: '0.5rem',
                        alignItems: 'flex-start'
                      }}
                    >
                      <AlertCircle size={18} color="var(--info)" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <div>
                        <strong>Demo Mode Notice:</strong> Card payment integration is rendered for frontend state testing. Placing an order will generate a confirmed order receipt in your local store state without requesting real credit card credentials.
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Column: Order Items & Total Summary */}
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
                Your Order Summary ({cart.length} Items)
              </h3>

              {/* Items Preview List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', maxHeight: '240px', overflowY: 'auto' }}>
                {cart.map((item) => (
                  <div key={item.product.id} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      style={{ width: '48px', height: '48px', objectFit: 'cover', borderRadius: 'var(--radius-sm)' }}
                    />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: '0.85rem', fontWeight: 700, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                        {item.product.name}
                      </div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        Qty: {item.quantity} × ${item.product.price.toFixed(2)}
                      </div>
                    </div>
                    <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Promo Code Input on Checkout */}
              {appliedCoupon ? (
                <div style={{ fontSize: '0.85rem', color: 'var(--accent)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Tag size={14} /> Coupon {appliedCoupon} (-15%)
                  </span>
                  <button type="button" onClick={removeCoupon} style={{ color: 'var(--error)', fontSize: '0.75rem', cursor: 'pointer' }}>
                    Remove
                  </button>
                </div>
              ) : (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <input
                    type="text"
                    placeholder="Promo Code (e.g. VELORA15)"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    className="input-field"
                    style={{ height: '38px', fontSize: '0.825rem' }}
                  />
                  <button type="button" onClick={handleApplyCoupon} className="btn btn-secondary btn-sm" style={{ height: '38px' }}>
                    Apply
                  </button>
                </div>
              )}

              {/* Price Calculation */}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem', display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Subtotal:</span>
                  <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${subtotal.toFixed(2)}</span>
                </div>

                {discountAmount > 0 && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--accent)' }}>
                    <span>Discount:</span>
                    <span style={{ fontWeight: 700 }}>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                  <span>Shipping Fee:</span>
                  <span style={{ fontWeight: 700, color: shippingFee === 0 ? 'var(--accent)' : 'var(--text-primary)' }}>
                    {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                  </span>
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    borderTop: '1px dashed var(--border-color)',
                    paddingTop: '0.75rem'
                  }}
                >
                  <span>Total Payable:</span>
                  <span style={{ color: 'var(--primary)' }}>${total.toFixed(2)}</span>
                </div>
              </div>

              <button type="submit" className="btn btn-primary btn-full btn-lg" style={{ marginTop: '0.5rem' }}>
                Place Order Now <ArrowRight size={20} />
              </button>

              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem' }}>
                <Lock size={14} color="var(--accent)" /> Guaranteed Safe & Secure Checkout
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
