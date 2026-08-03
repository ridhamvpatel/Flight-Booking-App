import React, { useState } from 'react';
import { X, Calendar, User, Mail, Phone, Users, ShieldCheck, CreditCard, Plane } from 'lucide-react';

export default function BookingModal({
  isOpen,
  onClose,
  outboundFlight,
  returnFlight,
  tripType,
  departureDate,
  returnDate,
  passengers,
  onBookingSuccess
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen || !outboundFlight) return null;

  const outboundPrice = outboundFlight.price * passengers;
  const returnPrice = (returnFlight ? returnFlight.price : 0) * passengers;
  const totalPrice = outboundPrice + returnPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !email || !phone) {
      setErrorMsg('Please complete all passenger contact details.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          outbound_flight_id: outboundFlight.id,
          return_flight_id: returnFlight ? returnFlight.id : null,
          trip_type: tripType,
          departure_date: departureDate,
          return_date: tripType === 'round-trip' ? returnDate : null,
          passenger_name: name,
          passenger_email: email,
          passenger_phone: phone,
          passenger_count: passengers
        })
      });

      const data = await response.json();
      setIsSubmitting(false);

      if (data.success) {
        onBookingSuccess(data.booking);
      } else {
        setErrorMsg(data.error || 'Failed to complete flight booking.');
      }
    } catch (err) {
      console.error("Booking error:", err);
      setIsSubmitting(false);
      setErrorMsg('Network error connecting to booking server.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">
              <Plane className="w-5 h-5 text-sky-400" />
              Complete Flight Booking
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>
              Capture passenger information and confirm departure/arrival dates
            </p>
          </div>
          <button className="close-modal-btn" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorMsg && (
          <div style={{ background: 'rgba(244, 63, 94, 0.15)', border: '1px solid var(--accent-rose)', color: 'var(--accent-rose)', padding: '0.75rem 1rem', borderRadius: 'var(--radius-md)', marginBottom: '1rem', fontSize: '0.9rem' }}>
            {errorMsg}
          </div>
        )}

        {/* Selected Flight Summary */}
        <div className="summary-box">
          <div style={{ fontWeight: 700, fontSize: '0.85rem', color: 'var(--primary)', textTransform: 'uppercase', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <Calendar className="w-4 h-4" />
            Flight & Dates Summary ({tripType === 'round-trip' ? 'Round Trip' : 'One Way'})
          </div>

          <div className="summary-flight-line">
            <span><strong>Outbound:</strong> {outboundFlight.airline} ({outboundFlight.flight_number})</span>
            <span><strong>Date:</strong> {departureDate}</span>
          </div>
          <div className="summary-flight-line" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
            <span>{outboundFlight.origin_code} ({outboundFlight.departure_time}) → {outboundFlight.destination_code} ({outboundFlight.arrival_time})</span>
            <span>Duration: {outboundFlight.duration} ({outboundFlight.stops})</span>
          </div>

          {tripType === 'round-trip' && returnFlight && (
            <>
              <div style={{ borderTop: '1px dashed var(--border-color)', margin: '0.5rem 0' }}></div>
              <div className="summary-flight-line">
                <span><strong>Return:</strong> {returnFlight.airline} ({returnFlight.flight_number})</span>
                <span><strong>Date:</strong> {returnDate}</span>
              </div>
              <div className="summary-flight-line" style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                <span>{returnFlight.origin_code} ({returnFlight.departure_time}) → {returnFlight.destination_code} ({returnFlight.arrival_time})</span>
                <span>Duration: {returnFlight.duration} ({returnFlight.stops})</span>
              </div>
            </>
          )}

          <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '0.75rem', paddingTop: '0.75rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Passengers: <strong>{passengers} Adult(s)</strong></span>
            <span style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--accent-green)' }}>Total: ${totalPrice} USD</span>
          </div>
        </div>

        {/* Passenger Contact Info Form */}
        <form onSubmit={handleSubmit}>
          <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-main)' }}>
            Passenger & Contact Information
          </h3>

          <div className="form-group" style={{ marginBottom: '1rem' }}>
            <label className="form-label">
              <User className="w-3.5 h-3.5" />
              Full Name (As on Passport / Photo ID)
            </label>
            <div className="input-wrapper">
              <User className="w-4 h-4" />
              <input
                type="text"
                className="form-control"
                placeholder="e.g. Eleanor Vance"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label">
                <Mail className="w-3.5 h-3.5" />
                Email Address (For E-Ticket)
              </label>
              <div className="input-wrapper">
                <Mail className="w-4 h-4" />
                <input
                  type="email"
                  className="form-control"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                <Phone className="w-3.5 h-3.5" />
                Phone Number
              </label>
              <div className="input-wrapper">
                <Phone className="w-4 h-4" />
                <input
                  type="tel"
                  className="form-control"
                  placeholder="+1 (404) 555-0192"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required
                />
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem', color: 'var(--text-dim)', marginTop: '0.5rem' }}>
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Booking stored directly in local SQLite database with instant PNR confirmation code.</span>
          </div>

          <button
            type="submit"
            className="confirm-pay-btn"
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Confirming Booking with SQLite...' : `Confirm Booking ($${totalPrice} USD)`}
          </button>
        </form>
      </div>
    </div>
  );
}
