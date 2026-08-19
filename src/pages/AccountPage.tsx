import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useShop } from '../context/ShopContext';
import { User, Package, MapPin, Heart, Settings, LogOut, Truck } from 'lucide-react';

export const AccountPage: React.FC = () => {
  const { orders, wishlist, showToast } = useShop();
  const [activeTab, setActiveTab] = useState<'profile' | 'orders' | 'addresses' | 'settings'>('orders');

  const [profile, setProfile] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.jenkins@example.com',
    phone: '+1 (555) 019-2834'
  });

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    showToast('Account profile settings updated!', 'success');
  };

  return (
    <div style={{ padding: '3rem 0 5rem 0' }}>
      <div className="container">
        {/* Page Header */}
        <div style={{ marginBottom: '2.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <h1 style={{ fontSize: '2.2rem', fontWeight: 800 }}>My Account Dashboard</h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Manage your orders, delivery addresses, and account details.
            </p>
          </div>

          <Link to="/login" className="btn btn-outline btn-sm" style={{ color: 'var(--error)', borderColor: 'var(--error)' }}>
            <LogOut size={16} /> Sign Out
          </Link>
        </div>

        {/* Dashboard Grid Layout */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem', alignItems: 'flex-start' }}>
          {/* Navigation Sidebar */}
          <aside
            style={{
              backgroundColor: '#ffffff',
              borderRadius: 'var(--radius-lg)',
              border: '1px solid var(--border-color)',
              padding: '1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem'
            }}
          >
            <button
              onClick={() => setActiveTab('orders')}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'orders' ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: activeTab === 'orders' ? 'var(--primary-light)' : 'transparent'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Package size={18} /> My Orders
              </span>
              <span className="badge badge-primary" style={{ fontSize: '0.75rem' }}>
                {orders.length}
              </span>
            </button>

            <button
              onClick={() => setActiveTab('profile')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'profile' ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: activeTab === 'profile' ? 'var(--primary-light)' : 'transparent'
              }}
            >
              <User size={18} /> Profile Details
            </button>

            <button
              onClick={() => setActiveTab('addresses')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'addresses' ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: activeTab === 'addresses' ? 'var(--primary-light)' : 'transparent'
              }}
            >
              <MapPin size={18} /> Shipping Addresses
            </button>

            <Link
              to="/wishlist"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: 'var(--text-secondary)'
              }}
            >
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Heart size={18} color="var(--highlight)" /> Saved Wishlist
              </span>
              <span className="badge badge-sale" style={{ fontSize: '0.75rem' }}>
                {wishlist.length}
              </span>
            </Link>

            <button
              onClick={() => setActiveTab('settings')}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.6rem',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-md)',
                fontWeight: 700,
                fontSize: '0.9rem',
                color: activeTab === 'settings' ? 'var(--primary)' : 'var(--text-secondary)',
                backgroundColor: activeTab === 'settings' ? 'var(--primary-light)' : 'transparent'
              }}
            >
              <Settings size={18} /> Account Settings
            </button>
          </aside>

          {/* Tab Content Display */}
          <main style={{ flex: 1, minWidth: '300px' }}>
            {/* Orders Tab */}
            {activeTab === 'orders' && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Order History</h3>

                {orders.length === 0 ? (
                  <div
                    style={{
                      padding: '3rem',
                      textAlign: 'center',
                      backgroundColor: '#ffffff',
                      borderRadius: 'var(--radius-lg)',
                      border: '1px solid var(--border-color)'
                    }}
                  >
                    <Package size={40} color="var(--text-muted)" style={{ marginBottom: '0.5rem' }} />
                    <h4 style={{ fontSize: '1.1rem', fontWeight: 700 }}>No Orders Placed Yet</h4>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      When you place an order, it will appear here with real-time tracking updates.
                    </p>
                    <Link to="/shop" className="btn btn-primary btn-sm">
                      Start Shopping
                    </Link>
                  </div>
                ) : (
                  orders.map((order) => (
                    <div
                      key={order.id}
                      style={{
                        backgroundColor: '#ffffff',
                        borderRadius: 'var(--radius-lg)',
                        border: '1px solid var(--border-color)',
                        padding: '1.5rem',
                        boxShadow: 'var(--shadow-sm)'
                      }}
                    >
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          borderBottom: '1px solid var(--border-color)',
                          paddingBottom: '0.75rem',
                          marginBottom: '1rem',
                          flexWrap: 'wrap',
                          gap: '0.5rem'
                        }}
                      >
                        <div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
                            Order #{order.orderNumber}
                          </div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Placed on {new Date(order.createdAt).toLocaleDateString()}
                          </div>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                          <span className="badge badge-new" style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)' }}>
                            {order.status}
                          </span>
                          <Link to={`/track-order`} className="btn btn-outline btn-sm">
                            <Truck size={14} /> Track
                          </Link>
                        </div>
                      </div>

                      {/* Items */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                        {order.items.map((item, idx) => (
                          <div key={idx} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.875rem' }}>
                            <span>{item.name} × {item.quantity}</span>
                            <span style={{ fontWeight: 700 }}>${(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 800, fontSize: '1rem', borderTop: '1px dashed var(--border-color)', paddingTop: '0.75rem' }}>
                        <span>Total Paid:</span>
                        <span style={{ color: 'var(--primary)' }}>${order.total.toFixed(2)}</span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Personal Profile</h3>

                <form onSubmit={handleSaveProfile}>
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      value={profile.name}
                      onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      value={profile.email}
                      onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number</label>
                    <input
                      type="text"
                      value={profile.phone}
                      onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                      className="input-field"
                    />
                  </div>

                  <button type="submit" className="btn btn-primary btn-md" style={{ marginTop: '1rem' }}>
                    Save Changes
                  </button>
                </form>
              </div>
            )}

            {/* Addresses Tab */}
            {activeTab === 'addresses' && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Saved Shipping Addresses</h3>

                <div style={{ padding: '1.25rem', border: '1.5px solid var(--primary)', borderRadius: 'var(--radius-md)', backgroundColor: 'var(--primary-light)', marginBottom: '1rem' }}>
                  <div style={{ fontWeight: 800, fontSize: '0.95rem', color: 'var(--primary)', marginBottom: '0.25rem' }}>
                    Default Home Address
                  </div>
                  <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    Sarah Jenkins<br />
                    100 Commerce Boulevard, Suite 400<br />
                    New York, NY 10001<br />
                    Phone: +1 (555) 019-2834
                  </p>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === 'settings' && (
              <div style={{ backgroundColor: '#ffffff', borderRadius: 'var(--radius-lg)', border: '1px solid var(--border-color)', padding: '2rem' }}>
                <h3 style={{ fontSize: '1.3rem', fontWeight: 800, marginBottom: '1.5rem' }}>Account & Notification Settings</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                    Receive order status updates via SMS & Email
                  </label>

                  <label style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '0.9rem', fontWeight: 600 }}>
                    <input type="checkbox" defaultChecked style={{ width: '18px', height: '18px', accentColor: 'var(--primary)' }} />
                    Receive VIP flash sale voucher alerts
                  </label>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};
