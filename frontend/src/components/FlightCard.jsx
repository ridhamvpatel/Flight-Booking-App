import React from 'react';
import { Star, Clock, Luggage, CheckCircle, ArrowRight, ShieldCheck } from 'lucide-react';

export default function FlightCard({ flight, onSelectFlight, isSelected }) {
  return (
    <div className="flight-card" style={{ borderColor: isSelected ? 'var(--primary)' : undefined }}>
      {/* Airline Info */}
      <div className="airline-info">
        <div className="airline-icon">
          {flight.airline_code}
        </div>
        <div>
          <h4 style={{ fontSize: '1.05rem', fontWeight: 700, color: 'var(--text-main)' }}>{flight.airline}</h4>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
            <span>{flight.flight_number}</span>
            <span>•</span>
            <span className="rating-pill" style={{ fontSize: '0.75rem', padding: '0.15rem 0.4rem' }}>
              <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
              {flight.rating}
            </span>
          </div>
        </div>
      </div>

      {/* Route Schedule & Duration */}
      <div className="flight-route-summary">
        <div className="time-box">
          <div className="time-val">{flight.departure_time}</div>
          <div className="code-val">{flight.origin_code} (Atlanta)</div>
        </div>

        <div className="duration-connector">
          <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)', fontWeight: 600 }}>{flight.duration}</span>
          <div className="connector-line"></div>
          <span className={`stops-pill ${flight.stops === 'Non-stop' ? 'direct' : 'stop'}`}>
            {flight.stops}
          </span>
        </div>

        <div className="time-box">
          <div className="time-val">{flight.arrival_time}</div>
          <div className="code-val">{flight.destination_code} (Tokyo)</div>
        </div>
      </div>

      {/* Price & Action */}
      <div className="card-action-box">
        <div className="price-tag">${flight.price}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>USD / Passenger</div>
        <button
          className="select-flight-btn"
          onClick={() => onSelectFlight(flight)}
          style={{
            background: isSelected ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : undefined
          }}
        >
          {isSelected ? 'Flight Selected' : 'Select Flight'}
        </button>
      </div>
    </div>
  );
}
