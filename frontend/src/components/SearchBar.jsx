import React from 'react';
import { PlaneTakeoff, PlaneLanding, Calendar, Users, Search, ArrowRightLeft } from 'lucide-react';

export default function SearchBar({
  tripType,
  setTripType,
  departureDate,
  setDepartureDate,
  returnDate,
  setReturnDate,
  passengers,
  setPassengers,
  stopsFilter,
  setStopsFilter,
  sortBy,
  setSortBy,
  onSearch
}) {
  return (
    <div className="search-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
        {/* Trip Type Switcher */}
        <div className="trip-type-switcher">
          <button
            className={`trip-btn ${tripType === 'round-trip' ? 'active' : ''}`}
            onClick={() => setTripType('round-trip')}
          >
            Round Trip
          </button>
          <button
            className={`trip-btn ${tripType === 'one-way' ? 'active' : ''}`}
            onClick={() => setTripType('one-way')}
          >
            One Way
          </button>
        </div>

        {/* Filters & Sorting */}
        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Stops:</span>
            <select
              value={stopsFilter}
              onChange={(e) => setStopsFilter(e.target.value)}
              className="form-control no-icon"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
            >
              <option value="all">All Flights</option>
              <option value="direct">Direct / Non-stop Only</option>
              <option value="1stop">1 Stop Only</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600 }}>Sort By:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-control no-icon"
              style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}
            >
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="duration_asc">Shortest Flight Duration</option>
              <option value="rating_desc">Highest Rated Airline</option>
            </select>
          </div>
        </div>
      </div>

      <div className="search-grid">
        {/* Origin */}
        <div className="form-group">
          <label className="form-label">
            <PlaneTakeoff className="w-3.5 h-3.5" />
            From (Origin)
          </label>
          <div className="input-wrapper">
            <PlaneTakeoff className="w-4 h-4" />
            <input
              type="text"
              className="form-control"
              value="ATL - Atlanta Hartsfield"
              readOnly
            />
          </div>
        </div>

        {/* Destination */}
        <div className="form-group">
          <label className="form-label">
            <PlaneLanding className="w-3.5 h-3.5" />
            To (Destination)
          </label>
          <div className="input-wrapper">
            <PlaneLanding className="w-4 h-4" />
            <input
              type="text"
              className="form-control"
              value="TYO - Tokyo, Japan"
              readOnly
            />
          </div>
        </div>

        {/* Departure Date */}
        <div className="form-group">
          <label className="form-label">
            <Calendar className="w-3.5 h-3.5" />
            Departure Date
          </label>
          <div className="input-wrapper">
            <Calendar className="w-4 h-4" />
            <input
              type="date"
              className="form-control"
              value={departureDate}
              onChange={(e) => setDepartureDate(e.target.value)}
              required
            />
          </div>
        </div>

        {/* Return Date (Round Trip Only) */}
        {tripType === 'round-trip' ? (
          <div className="form-group">
            <label className="form-label">
              <Calendar className="w-3.5 h-3.5" />
              Return Date
            </label>
            <div className="input-wrapper">
              <Calendar className="w-4 h-4" />
              <input
                type="date"
                className="form-control"
                value={returnDate}
                min={departureDate}
                onChange={(e) => setReturnDate(e.target.value)}
                required
              />
            </div>
          </div>
        ) : (
          <div className="form-group" style={{ opacity: 0.45 }}>
            <label className="form-label">Return Date</label>
            <input
              type="text"
              className="form-control no-icon"
              value="One Way Trip Selected"
              disabled
            />
          </div>
        )}

        {/* Passengers */}
        <div className="form-group">
          <label className="form-label">
            <Users className="w-3.5 h-3.5" />
            Passengers
          </label>
          <div className="input-wrapper">
            <Users className="w-4 h-4" />
            <select
              className="form-control"
              value={passengers}
              onChange={(e) => setPassengers(Number(e.target.value))}
            >
              <option value={1}>1 Adult (Economy)</option>
              <option value={2}>2 Adults</option>
              <option value={3}>3 Passengers</option>
              <option value={4}>4 Passengers</option>
            </select>
          </div>
        </div>

        {/* Search Submit */}
        <div className="form-group">
          <button className="search-submit-btn" onClick={onSearch}>
            <Search className="w-4 h-4" />
            Search Flights
          </button>
        </div>
      </div>
    </div>
  );
}
