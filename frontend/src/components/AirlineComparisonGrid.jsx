import React from 'react';
import { Star, CheckCircle, Clock, Luggage, Sparkles, Plane, ArrowRight } from 'lucide-react';

export default function AirlineComparisonGrid({ flights, onSelectFlight, selectedFlightId }) {
  if (!flights || flights.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
        No flight records available for comparison.
      </div>
    );
  }

  return (
    <div className="comparison-container">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Sparkles className="w-4 h-4 text-amber-500" />
            Side-by-Side Airline Comparison Matrix
          </h3>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
            Comparing {flights.length} airlines from Atlanta (ATL) to Tokyo (TYO) side by side
          </p>
        </div>
        <div style={{ fontSize: '0.8rem', color: 'var(--primary)', background: 'rgba(37, 99, 235, 0.08)', padding: '0.3rem 0.8rem', borderRadius: '999px', border: '1px solid var(--border-glow)' }}>
          ← Scroll horizontally to compare all 10 airlines →
        </div>
      </div>

      <table className="comparison-table">
        <thead>
          <tr>
            <th className="row-header">Airline / Details</th>
            {flights.map((flight) => (
              <th key={flight.id} style={{ borderColor: selectedFlightId === flight.id ? 'var(--primary)' : 'var(--border-color)' }}>
                <div className="airline-badge-col">
                  <div className="airline-icon">
                    {flight.airline_code}
                  </div>
                  <div className="airline-name">{flight.airline}</div>
                  <div className="flight-num">{flight.flight_number}</div>
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {/* Price Row */}
          <tr>
            <td className="row-header">Price per Passenger</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <div className="price-tag">${flight.price}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>USD / One-way</div>
              </td>
            ))}
          </tr>

          {/* Rating Row */}
          <tr>
            <td className="row-header">Customer Rating</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <div className="rating-pill">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  <span>{flight.rating} / 5.0</span>
                </div>
              </td>
            ))}
          </tr>

          {/* Times & Route Row */}
          <tr>
            <td className="row-header">Flight Schedule</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <div style={{ fontWeight: 700, color: 'var(--text-main)', fontSize: '0.95rem' }}>
                  {flight.departure_time}
                </div>
                <div style={{ fontSize: '0.75rem', color: 'var(--primary)', margin: '0.2rem 0' }}>
                  ATL → {flight.destination_code}
                </div>
                <div style={{ fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.85rem' }}>
                  {flight.arrival_time}
                </div>
              </td>
            ))}
          </tr>

          {/* Duration Row */}
          <tr>
            <td className="row-header">Total Duration</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.3rem', fontWeight: 600 }}>
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  <span>{flight.duration}</span>
                </div>
              </td>
            ))}
          </tr>

          {/* Stops / Layover Row */}
          <tr>
            <td className="row-header">Stops / Layovers</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <span className={`stops-pill ${flight.stops === 'Non-stop' ? 'direct' : 'stop'}`}>
                  {flight.stops}
                </span>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-dim)', marginTop: '0.25rem' }}>
                  {flight.layover_info}
                </div>
              </td>
            ))}
          </tr>

          {/* Baggage Allowance Row */}
          <tr>
            <td className="row-header">Baggage Allowance</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.35rem', fontSize: '0.82rem', color: 'var(--text-main)' }}>
                  <Luggage className="w-3.5 h-3.5 text-amber-400" />
                  <span>{flight.baggage_allowance}</span>
                </div>
              </td>
            ))}
          </tr>

          {/* In-Flight Amenities Row */}
          <tr>
            <td className="row-header">In-Flight Amenities</td>
            {flights.map((flight) => (
              <td key={flight.id} style={{ textAlign: 'left', fontSize: '0.78rem', color: 'var(--text-muted)', lineHeight: '1.4' }}>
                <ul style={{ listStyle: 'none', padding: 0 }}>
                  {flight.amenities.split(', ').map((amenity, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', marginBottom: '0.2rem' }}>
                      <CheckCircle className="w-3 h-3 text-sky-400 flex-shrink-0" />
                      <span>{amenity}</span>
                    </li>
                  ))}
                </ul>
              </td>
            ))}
          </tr>

          {/* Select Button Row */}
          <tr>
            <td className="row-header">Action</td>
            {flights.map((flight) => (
              <td key={flight.id}>
                <button
                  className="select-flight-btn"
                  onClick={() => onSelectFlight(flight)}
                  style={{
                    background: selectedFlightId === flight.id ? 'linear-gradient(135deg, #10b981 0%, #059669 100%)' : undefined
                  }}
                >
                  {selectedFlightId === flight.id ? 'Selected' : 'Select Flight'}
                </button>
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
