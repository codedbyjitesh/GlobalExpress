import React from 'react';
import './Offers.css';

const deals = [
  {
    code: 'GLOBE20',
    discount: '20% OFF',
    title: 'Summer Escape Sale',
    description:
      'Book any Europe package and get 20% off resort activities.',
  },
  {
    code: 'FLIGHT50',
    discount: '$50 USD',
    title: 'First Booking Special',
    description:
      'Get flat discount on flight tickets for your first booking.',
  },
  {
    code: 'WINTER10',
    discount: '10% OFF',
    title: 'Ski Resort Getaways',
    description:
      'Save on select winter resorts in Saint Antönien and Japan Alps.',
  },
  {
    code: 'BEACH25',
    discount: '25% OFF',
    title: 'Beach Holiday Package',
    description:
      'Enjoy discounted stays at premium beach resorts worldwide.',
  },
  {
    code: 'ASIA15',
    discount: '15% OFF',
    title: 'Asian Adventure Deals',
    description:
      'Special savings on trips across Japan, Thailand, and Singapore.',
  },
  {
    code: 'FAMILY30',
    discount: '30% OFF',
    title: 'Family Vacation Offer',
    description:
      'Book family packages and save on accommodation and activities.',
  },
  {
    code: 'LUXURY40',
    discount: '40% OFF',
    title: 'Luxury Resort Week',
    description:
      'Exclusive discounts on premium resorts and spa packages.',
  },
  {
    code: 'CITYBREAK',
    discount: '$100 OFF',
    title: 'Weekend City Break',
    description:
      'Save on selected city tours and weekend getaway packages.',
  },
];

export default function Offers() {
  const copyCode = (code) => {
    navigator.clipboard.writeText(code);
    alert(`Copied: ${code}`);
  };

  return (
    <div className="offers-container">
      <h1 className="offers-title">PROMOTIONAL OFFERS</h1>

      <p className="offers-subtitle">
        Unlock special discounts, limited-time coupon codes, and bundle
        benefits for your upcoming adventures.
      </p>

      <div className="offers-grid">
        {deals.map((deal, index) => (
          <div key={index} className="offer-card">
            <div>
              <div className="offer-discount">{deal.discount}</div>

              <h3 className="offer-title">{deal.title}</h3>

              <p className="offer-description">
                {deal.description}
              </p>
            </div>

            <div className="offer-code-box">
              <span className="offer-code">{deal.code}</span>

              <button
                className="copy-btn"
                onClick={() => copyCode(deal.code)}
              >
                Copy
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}