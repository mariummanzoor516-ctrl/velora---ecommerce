import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { CheckCircle2, Truck, ShoppingBag, Calendar, Copy, MapPin } from 'lucide-react';

export const OrderSuccessPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const orderId = searchParams.get('orderId');
  const { orders, showToast } = useShop();

  // Find placed order from state or generate fallback view
  const currentOrder = orders.find((o) => o.orderNumber === orderId) || orders[0];

  const handleCopyOrderNumber = () => {
    if (currentOrder) {
      navigator.clipboard.writeText(currentOrder.orderNumber);
      showToast('Order number copied to clipboard!', 'info');
    }
  };

  return (
    <div style={{ padding: '4rem 0 6rem 0' }}>
      <div className="container" style={{ maxWidth: '750px' }}>
        <div
          className="card animate-slide-up"
          style={{
            padding: '3rem 2.5rem',
            textAlign: 'center',
            backgroundColor: '#ffffff',
            border: '1px solid var(--border-color)'
          }}
        >
          {/* Success Badge */}
          <div
            style={{
              width: '80px',
              height: '80px',
              borderRadius: '50%',
              backgroundColor: 'var(--accent-light)',
              color: 'var(--accent)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1.5rem auto'
            }}
          >
            <CheckCircle2 size={48} />
          </div>

          <span className="badge badge-new" style={{ marginBottom: '0.75rem' }}>
            ORDER CONFIRMED
          </span>

          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
            Thank You For Your Order!
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginBottom: '2rem' }}>
            We have received your order and are currently preparing it for dispatch. A confirmation message has been logged.
          </p>

          {currentOrder && (
            <div
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.5rem',
                textAlign: 'left',
                marginBottom: '2rem',
                border: '1px solid var(--border-color)'
              }}
            >
              {/* Order Number Row */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  paddingBottom: '1rem',
                  borderBottom: '1px solid var(--border-color)',
                  marginBottom: '1rem',
                  flexWrap: 'wrap',
                  gap: '0.5rem'
                }}
              >
                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Order Number
                  </div>
                  <div style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {currentOrder.orderNumber}
                    <button
                      onClick={handleCopyOrderNumber}
                      style={{ padding: '2px', color: 'var(--text-muted)', cursor: 'pointer' }}
                      title="Copy Order Number"
                    >
                      <Copy size={16} />
                    </button>
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                    Estimated Delivery
                  </div>
                  <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--accent)', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <Calendar size={16} /> {currentOrder.estimatedDelivery}
                  </div>
                </div>
              </div>

              {/* Delivery Details */}
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    Customer Info
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {currentOrder.shippingAddress.fullName}<br />
                    {currentOrder.shippingAddress.email}<br />
                    {currentOrder.shippingAddress.phone}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.2rem' }}>
                    Delivery Address
                  </div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', gap: '0.35rem' }}>
                    <MapPin size={16} style={{ marginTop: '2px', flexShrink: 0 }} />
                    <span>
                      {currentOrder.shippingAddress.address}, {currentOrder.shippingAddress.city} ({currentOrder.shippingAddress.postalCode})
                    </span>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                  Ordered Items:
                </div>
                {currentOrder.items.map((item, idx) => (
                  <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '0.35rem' }}>
                    <span>{item.name} (x{item.quantity})</span>
                    <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>${(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 800,
                    fontSize: '1.05rem',
                    color: 'var(--primary)',
                    borderTop: '1px dashed var(--border-color)',
                    paddingTop: '0.75rem',
                    marginTop: '0.5rem'
                  }}
                >
                  <span>Total Amount Paid:</span>
                  <span>${currentOrder.total.toFixed(2)} ({currentOrder.paymentMethod})</span>
                </div>
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <Link to="/track-order" className="btn btn-primary btn-lg">
              <Truck size={20} /> Track Order Status
            </Link>

            <Link to="/shop" className="btn btn-outline btn-lg">
              <ShoppingBag size={20} /> Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
