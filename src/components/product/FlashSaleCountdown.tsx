import React, { useState, useEffect } from 'react';
import { Flame, Clock } from 'lucide-react';

interface FlashSaleCountdownProps {
  initialHours?: number;
}

export const FlashSaleCountdown: React.FC<FlashSaleCountdownProps> = ({ initialHours = 18 }) => {
  const [timeLeft, setTimeLeft] = useState<{ hours: number; minutes: number; seconds: number }>({
    hours: initialHours,
    minutes: 42,
    seconds: 15
  });

  const [isExpired, setIsExpired] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          setIsExpired(true);
          clearInterval(timer);
          return { hours: 0, minutes: 0, seconds: 0 };
        }
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  if (isExpired) {
    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '0.5rem',
          padding: '0.5rem 1rem',
          borderRadius: 'var(--radius-full)',
          backgroundColor: 'var(--bg-subtle)',
          color: 'var(--text-muted)',
          fontSize: '0.85rem',
          fontWeight: 700
        }}
      >
        <Clock size={16} /> Flash Sale Expired
      </div>
    );
  }

  const formatNum = (n: number) => n.toString().padStart(2, '0');

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        flexWrap: 'wrap'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.35rem',
          color: 'var(--highlight)',
          fontWeight: 800,
          fontSize: '0.9rem'
        }}
      >
        <Flame size={18} fill="var(--highlight)" /> ENDS IN:
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
        {/* Hours */}
        <div
          style={{
            backgroundColor: 'var(--secondary)',
            color: '#ffffff',
            padding: '0.35rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 800,
            fontSize: '0.9rem',
            fontFamily: 'monospace'
          }}
        >
          {formatNum(timeLeft.hours)}
        </div>
        <span style={{ fontWeight: 800, color: 'var(--secondary)' }}>:</span>

        {/* Minutes */}
        <div
          style={{
            backgroundColor: 'var(--secondary)',
            color: '#ffffff',
            padding: '0.35rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 800,
            fontSize: '0.9rem',
            fontFamily: 'monospace'
          }}
        >
          {formatNum(timeLeft.minutes)}
        </div>
        <span style={{ fontWeight: 800, color: 'var(--secondary)' }}>:</span>

        {/* Seconds */}
        <div
          style={{
            backgroundColor: 'var(--highlight)',
            color: '#ffffff',
            padding: '0.35rem 0.65rem',
            borderRadius: 'var(--radius-sm)',
            fontWeight: 800,
            fontSize: '0.9rem',
            fontFamily: 'monospace'
          }}
        >
          {formatNum(timeLeft.seconds)}
        </div>
      </div>
    </div>
  );
};
