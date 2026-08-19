import React from 'react';
import { Truck, Wallet, ShieldCheck, RotateCcw } from 'lucide-react';

export const WhyShopWithUs: React.FC = () => {
  const features = [
    {
      icon: <Truck size={32} color="var(--primary)" />,
      title: 'Fast Express Shipping',
      description: 'Quick dispatch within 24 hours. Free delivery on orders over $50.'
    },
    {
      icon: <Wallet size={32} color="var(--accent)" />,
      title: 'Cash on Delivery',
      description: 'Pay safely at your door after inspecting your order.'
    },
    {
      icon: <ShieldCheck size={32} color="var(--primary)" />,
      title: '100% Secure Checkout',
      description: 'Bank-grade SSL encryption ensuring complete privacy.'
    },
    {
      icon: <RotateCcw size={32} color="var(--highlight)" />,
      title: '30-Day Easy Returns',
      description: 'Hassle-free money-back guarantee if you are not satisfied.'
    }
  ];

  return (
    <section style={{ padding: '3.5rem 0', backgroundColor: 'var(--bg-surface)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
      <div className="container">
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '2rem'
          }}
        >
          {features.map((item, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '1rem',
                padding: '1.25rem',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-color)'
              }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-md)',
                  backgroundColor: '#ffffff',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  boxShadow: 'var(--shadow-sm)'
                }}
              >
                {item.icon}
              </div>

              <div>
                <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.25rem', color: 'var(--text-primary)' }}>
                  {item.title}
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
