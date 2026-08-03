import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import { Columns, LayoutList, Sparkles, AlertCircle, Calendar, ArrowRightLeft } from 'lucide-react';

import Header from './components/Header';
import SearchBar from './components/SearchBar';
import AirlineComparisonGrid from './components/AirlineComparisonGrid';
import FlightCard from './components/FlightCard';
import DestinationPreview from './components/DestinationPreview';
import BookingModal from './components/BookingModal';
import BookingReceiptModal from './components/BookingReceiptModal';

export default function App() {
  const [tripType, setTripType] = useState('round-trip');
  const [departureDate, setDepartureDate] = useState('2026-09-15');
  const [returnDate, setReturnDate] = useState('2026-09-28');
  const [passengers, setPassengers] = useState(1);
  const [stopsFilter, setStopsFilter] = useState('all');
  const [sortBy, setSortBy] = useState('price_asc');
  
  // Default to Side-by-Side Airline Comparison View
  const [viewMode, setViewMode] = useState('comparison'); 

  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOutboundFlight, setSelectedOutboundFlight] = useState(null);
  const [selectedReturnFlight, setSelectedReturnFlight] = useState(null);
  const [activeLeg, setActiveLeg] = useState('outbound'); // 'outbound' | 'return'

  const [isDestinationPreviewOpen, setIsDestinationPreviewOpen] = useState(false);
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  // Fetch flights from SQLite backend API
  const fetchFlights = () => {
    setLoading(true);
    const queryParams = new URLSearchParams({
      origin: 'ATL',
      destination: 'TYO',
      stops: stopsFilter,
      sort: sortBy
    });

    fetch(`/api/flights?${queryParams.toString()}`)
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setFlights(data.flights);
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching flights:", err);
        setLoading(false);
      });
  };

  useEffect(() => {
    fetchFlights();
  }, [stopsFilter, sortBy]);

  const handleSearch = () => {
    fetchFlights();
  };

  const handleSelectFlight = (flight) => {
    if (tripType === 'one-way') {
      setSelectedOutboundFlight(flight);
      setIsBookingModalOpen(true);
    } else {
      // Round trip leg selection
      if (activeLeg === 'outbound') {
        setSelectedOutboundFlight(flight);
        setActiveLeg('return');
      } else {
        setSelectedReturnFlight(flight);
        setIsBookingModalOpen(true);
      }
    }
  };

  const handleBookingSuccess = (booking) => {
    setConfirmedBooking(booking);
    setIsBookingModalOpen(false);
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="app-container">
      <Header onOpenDestinationPreview={() => setIsDestinationPreviewOpen(true)} />

      {/* Hero Section */}
      <section className="hero-section">
        <div className="route-badge">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Atlanta (ATL) → Tokyo, Japan (TYO)</span>
        </div>
        <h1 className="hero-title">Compare 10 Top Airlines & Book Your Journey</h1>
        <p className="hero-subtitle">
          Side-by-side comparison matrix, destination preview highlights, and instant ticket reservation.
        </p>
      </section>

      {/* Search Bar */}
      <SearchBar
        tripType={tripType}
        setTripType={(mode) => {
          setTripType(mode);
          setActiveLeg('outbound');
          setSelectedReturnFlight(null);
        }}
        departureDate={departureDate}
        setDepartureDate={setDepartureDate}
        returnDate={returnDate}
        setReturnDate={setReturnDate}
        passengers={passengers}
        setPassengers={setPassengers}
        stopsFilter={stopsFilter}
        setStopsFilter={setStopsFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        onSearch={handleSearch}
      />

      {/* Selection Status Banner for Round Trips */}
      {tripType === 'round-trip' && (
        <div style={{ background: 'rgba(37, 99, 235, 0.06)', border: '1px solid var(--border-glow)', borderRadius: 'var(--radius-lg)', padding: '1rem 1.5rem', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>
              Round Trip Selection Step:
            </span>
            <div style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.2rem' }}>
              <span style={{ color: activeLeg === 'outbound' ? 'var(--primary)' : 'var(--accent-green)' }}>
                1. Outbound (ATL → TYO): {selectedOutboundFlight ? `${selectedOutboundFlight.airline} (${selectedOutboundFlight.flight_number})` : 'Select below'}
              </span>
              <span>•</span>
              <span style={{ color: activeLeg === 'return' ? 'var(--primary)' : (selectedReturnFlight ? 'var(--accent-green)' : 'var(--text-muted)') }}>
                2. Return (TYO → ATL): {selectedReturnFlight ? `${selectedReturnFlight.airline} (${selectedReturnFlight.flight_number})` : 'Select next'}
              </span>
            </div>
          </div>
          {selectedOutboundFlight && (
            <button
              onClick={() => {
                setActiveLeg('outbound');
                setSelectedOutboundFlight(null);
                setSelectedReturnFlight(null);
              }}
              style={{ fontSize: '0.8rem', background: '#E2E8F0', color: 'var(--text-main)', padding: '0.4rem 0.85rem', borderRadius: 'var(--radius-md)' }}
            >
              Reset Selection
            </button>
          )}
        </div>
      )}

      {/* View Mode Bar */}
      <div className="view-mode-bar">
        <div className="results-count">
          Showing <span>{flights.length} Airlines</span> for ATL → TYO
        </div>

        <div className="view-toggle">
          <button
            className={`toggle-mode-btn ${viewMode === 'comparison' ? 'active' : ''}`}
            onClick={() => setViewMode('comparison')}
            title="Side-by-side comparative grid"
          >
            <Columns className="w-4 h-4" />
            <span>Side-by-Side Matrix</span>
          </button>

          <button
            className={`toggle-mode-btn ${viewMode === 'cards' ? 'active' : ''}`}
            onClick={() => setViewMode('cards')}
            title="Standard card list view"
          >
            <LayoutList className="w-4 h-4" />
            <span>Card List</span>
          </button>
        </div>
      </div>

      {/* Flight Results View */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
          <Sparkles className="w-8 h-8 text-sky-400 animate-spin" style={{ margin: '0 auto 1rem auto' }} />
          Querying SQLite database for 10 ATL → Tokyo flights...
        </div>
      ) : viewMode === 'comparison' ? (
        <AirlineComparisonGrid
          flights={flights}
          onSelectFlight={handleSelectFlight}
          selectedFlightId={activeLeg === 'outbound' ? selectedOutboundFlight?.id : selectedReturnFlight?.id}
        />
      ) : (
        <div className="flight-cards-list">
          {flights.map((flight) => (
            <FlightCard
              key={flight.id}
              flight={flight}
              onSelectFlight={handleSelectFlight}
              isSelected={(activeLeg === 'outbound' ? selectedOutboundFlight?.id : selectedReturnFlight?.id) === flight.id}
            />
          ))}
        </div>
      )}

      {/* Destination Preview Modal */}
      <DestinationPreview
        isOpen={isDestinationPreviewOpen}
        onClose={() => setIsDestinationPreviewOpen(false)}
      />

      {/* Booking Form Modal */}
      <BookingModal
        isOpen={isBookingModalOpen}
        onClose={() => setIsBookingModalOpen(false)}
        outboundFlight={selectedOutboundFlight}
        returnFlight={selectedReturnFlight}
        tripType={tripType}
        departureDate={departureDate}
        returnDate={returnDate}
        passengers={passengers}
        onBookingSuccess={handleBookingSuccess}
      />

      {/* Confirmed Ticket Receipt Modal */}
      <BookingReceiptModal
        booking={confirmedBooking}
        onClose={() => setConfirmedBooking(null)}
      />
    </div>
  );
}
