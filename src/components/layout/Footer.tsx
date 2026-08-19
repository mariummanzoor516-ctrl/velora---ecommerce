import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, ShieldCheck, Truck, RefreshCw, CreditCard, Share2, Globe, MessageCircle, Video } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer
      style={{
        backgroundColor: 'var(--secondary)',
        color: '#94a3b8',
        fontSize: '0.9rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.1)',
        marginTop: '4rem'
      }}
    >
      {/* Top Value Proposition Strip */}
      <div
        style={{
          borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '2rem 0'
        }}
      >
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
            gap: '1.5rem'
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <Truck size={28} color="var(--primary-light)" />
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700 }}>Free Express Delivery</h4>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>On all orders over $50</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <RefreshCw size={28} color="var(--primary-light)" />
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700 }}>30-Day Easy Returns</h4>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Hassle-free refund policy</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <ShieldCheck size={28} color="var(--primary-light)" />
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700 }}>100% Authentic Products</h4>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Official manufacturer warranty</p>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <CreditCard size={28} color="var(--primary-light)" />
            <div>
              <h4 style={{ color: '#ffffff', fontSize: '0.95rem', fontWeight: 700 }}>Cash on Delivery</h4>
              <p style={{ fontSize: '0.8rem', color: '#94a3b8' }}>Pay securely at your doorstep</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div style={{ padding: '3.5rem 0' }}>
        <div
          className="container"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2.5rem'
          }}
        >
          {/* Brand Info */}
          <div style={{ gridColumn: 'span 1' }}>
            <Link to="/" style={{ display: 'inline-block', marginBottom: '1rem' }}>
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.8rem',
                  fontWeight: 800,
                  letterSpacing: '-0.03em',
                  color: '#ffffff'
                }}
              >
                VELORA<span style={{ color: 'var(--primary)' }}>.</span>
              </span>
            </Link>
            <p style={{ lineHeight: 1.6, fontSize: '0.85rem', marginBottom: '1.25rem', color: '#94a3b8' }}>
              VELORA is your destination for premium lifestyle products, home essentials, modern electronics, and viral gadgets crafted for quality living.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem' }}>
              <a href="#" style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.5rem', borderRadius: '50%' }} aria-label="Share">
                <Share2 size={18} />
              </a>
              <a href="#" style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.5rem', borderRadius: '50%' }} aria-label="Globe">
                <Globe size={18} />
              </a>
              <a href="#" style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.5rem', borderRadius: '50%' }} aria-label="Community">
                <MessageCircle size={18} />
              </a>
              <a href="#" style={{ color: '#ffffff', backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.5rem', borderRadius: '50%' }} aria-label="Videos">
                <Video size={18} />
              </a>
            </div>
          </div>

          {/* Shop Column */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
              Shop Store
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li><Link to="/shop" style={{ color: '#94a3b8' }}>All Products</Link></li>
              <li><Link to="/shop?sort=newest" style={{ color: '#94a3b8' }}>New Arrivals</Link></li>
              <li><Link to="/shop?sort=rating" style={{ color: '#94a3b8' }}>Best Sellers</Link></li>
              <li><Link to="/shop?sale=true" style={{ color: '#94a3b8' }}>Flash Sale Deals</Link></li>
              <li><Link to="/category/home-living" style={{ color: '#94a3b8' }}>Home & Living</Link></li>
              <li><Link to="/category/electronics-tech" style={{ color: '#94a3b8' }}>Electronics & Tech</Link></li>
            </ul>
          </div>

          {/* Customer Care */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
              Customer Support
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li><Link to="/track-order" style={{ color: '#94a3b8' }}>Track My Order</Link></li>
              <li><Link to="/contact" style={{ color: '#94a3b8' }}>Contact Support</Link></li>
              <li><Link to="/faq" style={{ color: '#94a3b8' }}>Help & FAQs</Link></li>
              <li><Link to="/shipping-policy" style={{ color: '#94a3b8' }}>Shipping Policy</Link></li>
              <li><Link to="/return-policy" style={{ color: '#94a3b8' }}>Return & Exchange</Link></li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
              Company
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              <li><Link to="/about" style={{ color: '#94a3b8' }}>About VELORA</Link></li>
              <li><Link to="/privacy-policy" style={{ color: '#94a3b8' }}>Privacy Policy</Link></li>
              <li><Link to="/terms" style={{ color: '#94a3b8' }}>Terms of Service</Link></li>
              <li><Link to="/account" style={{ color: '#94a3b8' }}>My Account</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ color: '#ffffff', fontSize: '1rem', fontWeight: 700, marginBottom: '1.2rem' }}>
              Get In Touch
            </h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Phone size={16} color="var(--primary)" />
                <span>+1 (800) 555-VELORA</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <Mail size={16} color="var(--primary)" />
                <span>support@velorastore.com</span>
              </li>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: '0.6rem' }}>
                <MapPin size={16} color="var(--primary)" style={{ marginTop: '3px' }} />
                <span>100 Commerce Boulevard, Suite 400, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div
        style={{
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          padding: '1.5rem 0',
          fontSize: '0.8rem'
        }}
      >
        <div
          className="container"
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem'
          }}
        >
          <div>
            © {new Date().getFullYear()} VELORA Store Inc. All rights reserved. Designed for excellence.
          </div>
          <div style={{ display: 'flex', gap: '1.5rem', color: '#94a3b8' }}>
            <Link to="/privacy-policy" style={{ color: '#94a3b8' }}>Privacy</Link>
            <Link to="/terms" style={{ color: '#94a3b8' }}>Terms</Link>
            <Link to="/return-policy" style={{ color: '#94a3b8' }}>Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
