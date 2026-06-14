import React, { useState } from 'react';
import './Destinations.css';

const destinationsList = [
  { name: 'Yosemite Valley', region: 'North America', image: 'https://assets.codepen.io/3685267/timed-cards-4.jpg' },
  { name: 'Nagano Prefecture', region: 'Asia', image: 'https://assets.codepen.io/3685267/timed-cards-2.jpg' },
  { name: 'Los Lances', region: 'Europe', image: 'https://assets.codepen.io/3685267/timed-cards-5.jpg' },
  { name: 'Göreme Valley', region: 'Middle East', image: 'https://assets.codepen.io/3685267/timed-cards-6.jpg' },
  { name: 'Sahara Desert', region: 'Africa', image: 'https://assets.codepen.io/3685267/timed-cards-3.jpg' },
  { name: 'Saint Antönien', region: 'Europe', image: 'https://assets.codepen.io/3685267/timed-cards-1.jpg' }
];

export default function Destinations() {
  const [filter, setFilter] = useState('All');

  const filtered =
    filter === 'All'
      ? destinationsList
      : destinationsList.filter((d) => d.region === filter);

  return (
    <div className="destinations-page">
      <h1 className="destinations-title">EXPLORE DESTINATIONS</h1>

      <div className="filter-container">
        {['All', 'Europe', 'Asia', 'North America', 'Africa', 'Middle East'].map((reg) => (
          <button
            key={reg}
            onClick={() => setFilter(reg)}
            className={`filter-btn ${filter === reg ? 'active' : ''}`}
          >
            {reg}
          </button>
        ))}
      </div>

      <div className="destinations-grid">
        {filtered.map((dest, idx) => (
          <div
            key={idx}
            className="destination-card"
            style={{
              backgroundImage: `linear-gradient(
                to top,
                rgba(0,0,0,0.8) 0%,
                rgba(0,0,0,0) 60%
              ), url(${dest.image})`,
            }}
          >
            <div className="destination-region">{dest.region}</div>
            <h3 className="destination-name">{dest.name}</h3>
          </div>
        ))}
      </div>
    </div>
  );
}