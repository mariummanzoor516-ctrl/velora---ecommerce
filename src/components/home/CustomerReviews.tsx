import React from 'react';
import { Star, CheckCircle, Quote } from 'lucide-react';

export const CustomerReviews: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      name: 'Sarah Jenkins',
      role: 'Verified Buyer',
      rating: 5,
      comment: 'Ordered the Aura SoundPro Headphones and they arrived in 2 days! Sound clarity is unmatched and the noise cancellation is incredible for work.',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=120&q=80',
      product: 'Aura SoundPro Headphones'
    },
    {
      id: 2,
      name: 'David Miller',
      role: 'Verified Buyer',
      rating: 5,
      comment: 'Cash on delivery was super smooth. The BaristaTouch Espresso machine works flawlessly every single morning.',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      product: 'BaristaTouch Espresso Maker'
    },
    {
      id: 3,
      name: 'Elena Rostova',
      role: 'Verified Buyer',
      rating: 5,
      comment: 'VELORA is my go-to store now. Premium packaging, fast customer service response, and genuine products!',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      product: 'Nordic Ceramic Vase Set'
    }
  ];

  return (
    <section style={{ padding: '4rem 0', backgroundColor: 'var(--bg-main)' }}>
      <div className="container">
        {/* Section Title */}
        <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          <span
            style={{
              fontSize: '0.8rem',
              fontWeight: 700,
              color: 'var(--primary)',
              textTransform: 'uppercase',
              letterSpacing: '0.05em'
            }}
          >
            Real Customer Reviews
          </span>
          <h2 style={{ fontSize: '2.2rem', fontWeight: 800, marginTop: '0.2rem' }}>
            Loved by 10,000+ Shoppers
          </h2>
          <p style={{ fontSize: '0.95rem', color: 'var(--text-secondary)', marginTop: '0.5rem' }}>
            Read real feedback from verified customers who shop with VELORA.
          </p>
        </div>

        {/* Reviews Cards */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem'
          }}
        >
          {testimonials.map((review) => (
            <div
              key={review.id}
              className="card"
              style={{
                padding: '1.75rem',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                backgroundColor: '#ffffff'
              }}
            >
              <div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: '1rem'
                  }}
                >
                  <div style={{ display: 'flex', color: '#f59e0b', gap: '2px' }}>
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} size={16} fill="#f59e0b" />
                    ))}
                  </div>
                  <Quote size={24} color="var(--primary-light)" />
                </div>

                <p
                  style={{
                    fontSize: '0.925rem',
                    color: 'var(--text-primary)',
                    lineHeight: 1.6,
                    fontStyle: 'italic',
                    marginBottom: '1.5rem'
                  }}
                >
                  "{review.comment}"
                </p>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
                <img
                  src={review.avatar}
                  alt={review.name}
                  style={{
                    width: '46px',
                    height: '46px',
                    borderRadius: '50%',
                    objectFit: 'cover'
                  }}
                />
                <div>
                  <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    {review.name}
                  </h4>
                  <div style={{ fontSize: '0.75rem', color: 'var(--accent)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <CheckCircle size={12} /> {review.role} • {review.product}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
