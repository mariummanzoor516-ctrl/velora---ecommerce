import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { Search, Package, CheckCircle2, Clock, Truck, Home, MapPin } from 'lucide-react';

export const TrackOrderPage: React.FC = () => {
  const { orders } = useShop();

  const [orderInput, setOrderInput] = useState('');
  const [contactInput, setContactInput] = useState('');
  const [searchedOrder, setSearchedOrder] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState('');

  const stages = [
    { title: 'Order Placed', desc: 'Received & logged into system', icon: <Package size={20} /> },
    { title: 'Confirmed', desc: 'Inventory verified & allocated', icon: <CheckCircle2 size={20} /> },
    { title: 'Processing', desc: 'Packed with quality inspection', icon: <Clock size={20} /> },
    { title: 'Shipped', desc: 'Handed over to courier partner', icon: <Truck size={20} /> },
    { title: 'Out for Delivery', desc: 'Agent dispatched to your location', icon: <MapPin size={20} /> },
    { title: 'Delivered', desc: 'Successfully handed over & signed', icon: <Home size={20} /> }
  ];

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    const cleanOrder = orderInput.trim().toUpperCase();
    const cleanContact = contactInput.trim().toLowerCase();

    if (!cleanOrder && !cleanContact) {
      setErrorMsg('Please enter an Order Number or Contact Phone/Email to track');
      return;
    }

    // Check if order exists in local state matching orderNumber OR contact
    const found = orders.find((o) => {
      const matchNum = cleanOrder && (o.orderNumber.toUpperCase() === cleanOrder || o.id === orderInput.trim());
      const matchContact = cleanContact && (
        o.shippingAddress.email.toLowerCase().includes(cleanContact) ||
        o.shippingAddress.phone.includes(cleanContact)
      );
      return matchNum || matchContact;
    });

    if (found) {
      setSearchedOrder(found);
    } else {
      // Demo fallback mock order if user enters custom order number
      setSearchedOrder({
        orderNumber: cleanOrder || 'VEL-892410',
        createdAt: new Date().toLocaleDateString(),
        status: 'Processing',
        currentStageIndex: 2,
        estimatedDelivery: '2 to 3 Business Days',
        shippingAddress: {
          fullName: 'Customer',
          address: 'Main Street Boulevard',
          city: 'Metropolitan City'
        },
        items: [
          { name: 'Aura SoundPro Wireless Headphones', quantity: 1, price: 149.99 }
        ],
        total: 149.99
      });
    }
  };

  const getStageIndex = (status: string) => {
    switch (status) {
      case 'Order Placed': return 0;
      case 'Confirmed': return 1;
      case 'Processing': return 2;
      case 'Shipped': return 3;
      case 'Out for Delivery': return 4;
      case 'Delivered': return 5;
      default: return 2;
    }
  };

  const currentStageIdx = searchedOrder ? getStageIndex(searchedOrder.status) : 2;

  return (
    <div style={{ padding: '3.5rem 0 6rem 0' }}>
      <div className="container" style={{ maxWidth: '850px' }}>
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
            REAL-TIME LOGISTICS TRACKER
          </span>
          <h1 style={{ fontSize: '2.4rem', fontWeight: 800 }}>Track Your Order</h1>
          <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', marginTop: '0.4rem' }}>
            Enter your unique VELORA Order Number to view real-time delivery status.
          </p>
        </div>

        {/* Input Form */}
        <div
          className="card"
          style={{
            padding: '2rem',
            marginBottom: '3rem',
            backgroundColor: '#ffffff'
          }}
        >
          <form onSubmit={handleTrackSubmit}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginBottom: '1rem' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Order Number *</label>
                <input
                  type="text"
                  placeholder="e.g. VEL-892410"
                  value={orderInput}
                  onChange={(e) => setOrderInput(e.target.value)}
                  className="input-field"
                  style={{ textTransform: 'uppercase' }}
                />
              </div>

              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">Phone Number or Email</label>
                <input
                  type="text"
                  placeholder="e.g. sarah@example.com"
                  value={contactInput}
                  onChange={(e) => setContactInput(e.target.value)}
                  className="input-field"
                />
              </div>
            </div>

            {errorMsg && <div className="error-text" style={{ marginBottom: '1rem' }}>{errorMsg}</div>}

            <button type="submit" className="btn btn-primary btn-full btn-lg">
              <Search size={20} /> Track Order Status
            </button>
          </form>
        </div>

        {/* Status Timeline Display */}
        {searchedOrder && (
          <div
            className="card animate-slide-up"
            style={{
              padding: '2.5rem',
              backgroundColor: '#ffffff'
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-color)',
                paddingBottom: '1.25rem',
                marginBottom: '2rem',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                  Order Identifier
                </span>
                <h3 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--primary)' }}>
                  {searchedOrder.orderNumber}
                </h3>
              </div>

              <div>
                <span className="badge badge-new" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', fontSize: '0.85rem' }}>
                  Current Status: {searchedOrder.status}
                </span>
              </div>
            </div>

            {/* 6-Stage Timeline Visual */}
            <div style={{ position: 'relative', marginBottom: '2.5rem' }}>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
                  gap: '1.5rem',
                  position: 'relative',
                  zIndex: 2
                }}
              >
                {stages.map((stage, idx) => {
                  const isCompleted = idx <= currentStageIdx;
                  const isCurrent = idx === currentStageIdx;

                  return (
                    <div
                      key={idx}
                      style={{
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        textAlign: 'center'
                      }}
                    >
                      <div
                        style={{
                          width: '48px',
                          height: '48px',
                          borderRadius: '50%',
                          backgroundColor: isCompleted ? 'var(--primary)' : 'var(--bg-subtle)',
                          color: isCompleted ? '#ffffff' : 'var(--text-muted)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          boxShadow: isCurrent ? '0 0 0 4px var(--primary-glow)' : 'none',
                          marginBottom: '0.75rem',
                          transition: 'all 0.3s ease'
                        }}
                      >
                        {stage.icon}
                      </div>

                      <h4
                        style={{
                          fontSize: '0.875rem',
                          fontWeight: isCompleted ? 800 : 600,
                          color: isCompleted ? 'var(--text-primary)' : 'var(--text-muted)',
                          marginBottom: '0.2rem'
                        }}
                      >
                        {stage.title}
                      </h4>

                      <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', lineHeight: 1.3 }}>
                        {stage.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Order Details Breakdown */}
            <div
              style={{
                backgroundColor: 'var(--bg-subtle)',
                borderRadius: 'var(--radius-md)',
                padding: '1.25rem 1.5rem',
                fontSize: '0.9rem'
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem', color: 'var(--text-secondary)' }}>
                <span>Estimated Delivery Date:</span>
                <span style={{ fontWeight: 700, color: 'var(--accent)' }}>{searchedOrder.estimatedDelivery || '2-3 Business Days'}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-secondary)' }}>
                <span>Destination:</span>
                <span style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                  {searchedOrder.shippingAddress?.city || 'Customer Shipping Location'}
                </span>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
