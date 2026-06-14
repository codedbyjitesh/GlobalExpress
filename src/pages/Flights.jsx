import React from 'react';
import './Flights.css';

const mockFlights = [
  {
    from: 'ZRH (Zurich)',
    to: 'NRT (Tokyo)',
    time: '12h 40m (Direct)',
    price: '$850',
    logo: '✈️'
  },
  {
    from: 'JFK (New York)',
    to: 'MAR (Marrakech)',
    time: '8h 15m (Direct)',
    price: '$620',
    logo: '✈️'
  },
  {
    from: 'MAD (Madrid)',
    to: 'IST (Istanbul)',
    time: '4h 10m (Direct)',
    price: '$210',
    logo: '✈️'
  },
  {
    from: 'LHR (London)',
    to: 'DXB (Dubai)',
    time: '6h 55m (Direct)',
    price: '$540',
    logo: '✈️'
  },
  {
    from: 'DEL (Delhi)',
    to: 'BKK (Bangkok)',
    time: '4h 25m (Direct)',
    price: '$180',
    logo: '✈️'
  },
  {
    from: 'SIN (Singapore)',
    to: 'SYD (Sydney)',
    time: '7h 45m (Direct)',
    price: '$720',
    logo: '✈️'
  },
  {
    from: 'CDG (Paris)',
    to: 'FCO (Rome)',
    time: '2h 05m (Direct)',
    price: '$120',
    logo: '✈️'
  },
  {
    from: 'LAX (Los Angeles)',
    to: 'HNL (Honolulu)',
    time: '5h 50m (Direct)',
    price: '$390',
    logo: '✈️'
  },
  {
    from: 'BOM (Mumbai)',
    to: 'GOI (Goa)',
    time: '1h 15m (Direct)',
    price: '$75',
    logo: '✈️'
  },
  {
    from: 'BER (Berlin)',
    to: 'AMS (Amsterdam)',
    time: '1h 20m (Direct)',
    price: '$95',
    logo: '✈️'
  },
  {
    from: 'YYZ (Toronto)',
    to: 'YVR (Vancouver)',
    time: '5h 10m (Direct)',
    price: '$280',
    logo: '✈️'
  },
  {
    from: 'ICN (Seoul)',
    to: 'HND (Tokyo)',
    time: '2h 20m (Direct)',
    price: '$140',
    logo: '✈️'
  },
  {
    from: 'MEX (Mexico City)',
    to: 'CUN (Cancún)',
    time: '2h 25m (Direct)',
    price: '$110',
    logo: '✈️'
  },
  {
    from: 'CAI (Cairo)',
    to: 'JED (Jeddah)',
    time: '2h 00m (Direct)',
    price: '$160',
    logo: '✈️'
  },
  {
    from: 'AKL (Auckland)',
    to: 'MEL (Melbourne)',
    time: '4h 05m (Direct)',
    price: '$260',
    logo: '✈️'
  }
];

export default function Flights() {
  return (
    <div className="flights-container">
      <h1 className="flights-title">BOOK FLIGHTS</h1>

      {/* Booking Form Card */}
      <div className="booking-card">
        <div className="form-grid">
          <div className="form-group">
            <label className="form-label">From</label>
            <input type="text" placeholder="Departing City" className="form-input" />
          </div>
          <div className="form-group">
            <label className="form-label">To</label>
            <input type="text" placeholder="Destination City" className="form-input" />
          </div>
          <div className="form-group">
            <label className="form-label">Date</label>
            <input type="date" className="form-input date-input" />
          </div>
        </div>
        <button className="search-btn">Search Flights</button>
      </div>

      <h2 className="routes-title">POPULAR ROUTES</h2>

      {/* Flights List */}
      <div className="flights-list">
        {mockFlights.map((flight, idx) => (
          <div key={idx} className="flight-card">
            <div className="flight-info-left">
              <span className="flight-logo">{flight.logo}</span>
              <div>
                <div className="flight-route">{flight.from} → {flight.to}</div>
                <div className="flight-time">{flight.time}</div>
              </div>
            </div>
            <div className="flight-info-right">
              <div className="flight-price">{flight.price}</div>
              <button className="select-btn">Select</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}