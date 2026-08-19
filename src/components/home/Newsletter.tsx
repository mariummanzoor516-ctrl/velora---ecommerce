import React, { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';
import { useShop } from '../../context/ShopContext';

export const Newsletter: React.FC = () => {
  const { showToast } = useShop();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@') || !email.includes('.')) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setSubscribed(true);
    showToast('Thank you for subscribing! Your 15% discount code is VELORA15', 'success', 'Subscribed!');
  };

  return (
    <section
      style={{
        padding: '4rem 0',
        backgroundColor: 'var(--secondary)',
        color: '#ffffff',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div
        className="container"
        style={{
          maxWidth: '800px',
          textAlign: 'center',
          position: 'relative',
          zIndex: 2
        }}
      >
        <div
          style={{
            width: '60px',
            height: '60px',
            borderRadius: '50%',
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            margin: '0 auto 1.5rem auto'
          }}
        >
          <Mail size={28} color="var(--primary-light)" />
        </div>

        <h2
          style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.5rem)',
            fontWeight: 800,
            color: '#ffffff',
            marginBottom: '0.75rem'
          }}
        >
          Get 15% Off Your First Order
        </h2>

        <p
          style={{
            fontSize: '1rem',
            color: '#94a3b8',
            marginBottom: '2rem',
            lineHeight: 1.6
          }}
        >
          Subscribe to the VELORA VIP Newsletter to receive exclusive early access to flash sales, new product drops, and secret discount vouchers.
        </p>

        {subscribed ? (
          <div
            className="animate-slide-up"
            style={{
              padding: '1.25rem 2rem',
              backgroundColor: 'rgba(16, 185, 129, 0.15)',
              border: '1px solid var(--accent)',
              borderRadius: 'var(--radius-md)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: 'var(--accent)',
              fontWeight: 700
            }}
          >
            <CheckCircle2 size={24} /> You're subscribed! Use promo code <strong>VELORA15</strong> at checkout.
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '0.5rem',
              maxWidth: '520px',
              margin: '0 auto'
            }}
          >
            <div
              style={{
                width: '100%',
                display: 'flex',
                gap: '0.5rem',
                flexWrap: 'wrap'
              }}
            >
              <input
                type="email"
                placeholder="Enter your email address..."
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError('');
                }}
                className={`input-field ${error ? 'input-error' : ''}`}
                style={{
                  flex: 1,
                  minWidth: '240px',
                  backgroundColor: 'rgba(255, 255, 255, 0.08)',
                  borderColor: 'rgba(255, 255, 255, 0.2)',
                  color: '#ffffff'
                }}
              />
              <button type="submit" className="btn btn-primary btn-lg">
                Subscribe <Send size={18} />
              </button>
            </div>
            {error && <div className="error-text" style={{ color: 'var(--highlight)' }}>{error}</div>}
          </form>
        )}
      </div>
    </section>
  );
};
