import React from 'react';
import { useLocation, Link } from 'react-router-dom';

export const LegalPage: React.FC = () => {
  const location = useLocation();
  const path = location.pathname;

  let title = 'Privacy Policy';
  let content = (
    <div>
      <p style={{ marginBottom: '1rem' }}>
        At VELORA, accessible from velorastore.com, one of our main priorities is the privacy of our visitors. This Privacy Policy document contains types of information that is collected and recorded by VELORA and how we use it.
      </p>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>1. Information We Collect</h3>
      <p style={{ marginBottom: '1rem' }}>
        When you place an order, create an account, or subscribe to our newsletter, we collect personal information such as your name, email address, phone number, and delivery destination address.
      </p>
      <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>2. Data Protection & SSL</h3>
      <p style={{ marginBottom: '1rem' }}>
        All checkout transactions are processed through 256-bit SSL encrypted communication channels. We never sell, trade, or transfer your personal identification data to external third parties.
      </p>
    </div>
  );

  if (path.includes('terms')) {
    title = 'Terms of Service';
    content = (
      <div>
        <p style={{ marginBottom: '1rem' }}>
          Welcome to VELORA! These terms and conditions outline the rules and regulations for the use of VELORA Store Website and Services.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>1. E-Commerce Order Terms</h3>
        <p style={{ marginBottom: '1rem' }}>
          By placing an order on VELORA, you confirm that you are authorized to use the specified shipping address and payment method. Orders are subject to stock availability and validation.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>2. Cash on Delivery Policy</h3>
        <p style={{ marginBottom: '1rem' }}>
          Customers selecting Cash on Delivery agree to provide full payment to the delivery agent upon receiving the package.
        </p>
      </div>
    );
  } else if (path.includes('return-policy')) {
    title = 'Return & Exchange Policy';
    content = (
      <div>
        <p style={{ marginBottom: '1rem' }}>
          We want you to be 100% satisfied with your VELORA purchase. If you receive an item that is damaged, defective, or not as expected, you can request a return within 30 days of receipt.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>1. Return Eligibility</h3>
        <p style={{ marginBottom: '1rem' }}>
          Items must be unused, in original condition, and packed in original brand packaging with all tags intact.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>2. Refund Processing</h3>
        <p style={{ marginBottom: '1rem' }}>
          Once returned items are inspected by our warehouse quality team, refunds are issued within 2-3 business days.
        </p>
      </div>
    );
  } else if (path.includes('shipping-policy')) {
    title = 'Shipping & Delivery Policy';
    content = (
      <div>
        <p style={{ marginBottom: '1rem' }}>
          VELORA ships nationwide across all major metropolitan regions and standard address areas.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>1. Shipping Rates & Delivery Time</h3>
        <p style={{ marginBottom: '1rem' }}>
          Standard express shipping takes 2 to 4 business days. Free shipping applies automatically to all shopping carts over $50.
        </p>
        <h3 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '1.5rem 0 0.5rem 0' }}>2. Parcel Tracking</h3>
        <p style={{ marginBottom: '1rem' }}>
          Every order generates a unique Order Number (e.g. VEL-892410) that can be tracked in real-time on our Track Order page.
        </p>
      </div>
    );
  }

  return (
    <div style={{ padding: '3.5rem 0 6rem 0' }}>
      <div className="container" style={{ maxWidth: '750px' }}>
        <div className="card" style={{ padding: '3rem 2.5rem', backgroundColor: '#ffffff' }}>
          <h1 style={{ fontSize: '2.2rem', fontWeight: 800, marginBottom: '1.5rem' }}>{title}</h1>
          <div style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '0.95rem' }}>
            {content}
          </div>
          <div style={{ marginTop: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <Link to="/contact" style={{ color: 'var(--primary)', fontWeight: 700, fontSize: '0.9rem' }}>
              Have questions regarding our policies? Contact Support →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
