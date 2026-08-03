import React from 'react';
import { X, CheckCircle, Ticket, Calendar, Plane, User, Luggage, Printer } from 'lucide-react';

export default function BookingReceiptModal({ booking, onClose }) {
  if (!booking) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '650px' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(16, 185, 129, 0.12)', border: '2px solid var(--accent-green)', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-green)', marginBottom: '0.75rem' }}>
            <CheckCircle className="w-8 h-8" />
          </div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Flight Booking Confirmed!
          </h2>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
            Your flight reservation has been issued & stored in SQLite DB
          </p>

          <div className="pnr-display">
            {booking.booking_ref}
          </div>
        </div>

        <div className="ticket-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem', marginBottom: '1rem' }}>
            <div style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Passenger</div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-main)' }}>{booking.passenger_name}</div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{booking.passenger_email} • {booking.passenger_phone}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Trip Type</div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--primary)' }}>
                {booking.trip_type === 'round-trip' ? 'Round Trip' : 'One Way'}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{booking.passenger_count} Passenger(s)</div>
            </div>
          </div>

          {/* Outbound Flight */}
          {booking.outbound_flight && (
            <div style={{ textAlign: 'left', marginBottom: '1rem', background: '#F8FAFC', border: '1px solid var(--border-color)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.3rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>OUTBOUND FLIGHT • {booking.departure_date}</span>
                <span>{booking.outbound_flight.stops}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                {booking.outbound_flight.airline} ({booking.outbound_flight.flight_number})
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {booking.outbound_flight.origin_code} ({booking.outbound_flight.departure_time}) → {booking.outbound_flight.destination_code} ({booking.outbound_flight.arrival_time})
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Baggage: {booking.outbound_flight.baggage_allowance}
              </div>
            </div>
          )}

          {/* Return Flight if any */}
          {booking.return_flight && (
            <div style={{ textAlign: 'left', marginBottom: '1rem', background: '#F8FAFC', border: '1px solid var(--border-color)', padding: '0.85rem', borderRadius: 'var(--radius-md)' }}>
              <div style={{ fontSize: '0.75rem', color: 'var(--accent-gold)', fontWeight: 700, textTransform: 'uppercase', marginBottom: '0.3rem', display: 'flex', justifyContent: 'space-between' }}>
                <span>RETURN FLIGHT • {booking.return_date}</span>
                <span>{booking.return_flight.stops}</span>
              </div>
              <div style={{ fontWeight: 700, fontSize: '1rem', color: 'var(--text-main)' }}>
                {booking.return_flight.airline} ({booking.return_flight.flight_number})
              </div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                {booking.return_flight.origin_code} ({booking.return_flight.departure_time}) → {booking.return_flight.destination_code} ({booking.return_flight.arrival_time})
              </div>
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Status: <strong style={{ color: 'var(--accent-green)' }}>CONFIRMED</strong></span>
            <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--accent-green)' }}>Paid: ${booking.total_price} USD</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '1rem', marginTop: '1.5rem' }}>
          <button
            onClick={handlePrint}
            style={{ flex: 1, padding: '0.85rem', borderRadius: 'var(--radius-md)', background: '#F1F5F9', border: '1px solid var(--border-color)', color: 'var(--text-main)', fontWeight: 700, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem' }}
          >
            <Printer className="w-4 h-4" />
            Print Receipt
          </button>
          <button
            onClick={onClose}
            style={{ flex: 1, padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'var(--primary)', color: '#FFFFFF', fontWeight: 700 }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
