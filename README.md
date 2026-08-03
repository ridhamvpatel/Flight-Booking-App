# AeroLuxe - Flight Search & Booking Web Application ✈️

A modern flight booking web application built with **React (Vite)**, **Python (Flask)**, and **SQLite3**. Features side-by-side airline comparison, one-way/round-trip support, passenger information capture, and an interactive Tokyo "Destination Preview".

---

## 🌟 Key Features

1. **Side-by-Side Airline Comparison Matrix**:
   - Compares 10 sample flights from Atlanta (ATL) to Tokyo (TYO) side by side across pricing, schedule, duration, layovers, baggage allowance, perks, and ratings.
   - Includes 10 major airlines: *Delta Air Lines, Japan Airlines (JAL), ANA, United Airlines, Singapore Airlines, Korean Air, Cathay Pacific, American Airlines, Hawaiian Airlines, Qatar Airways*.

2. **One-Way & Round-Trip Search Modes**:
   - Departure Date and Arrival/Return Date controls with multi-leg selection indicators.

3. **Interactive Destination Preview**:
   - Visual showcase of top points of interest in Tokyo (Senso-ji Temple, Shibuya Crossing, Mount Fuji Views, Tokyo Skytree, Tsukiji Outer Market, teamLab Planets) with high-res photos, ratings, stay recommendations, and tags.

4. **Flight Booking & Passenger Detail Capture**:
   - Form capturing passenger contact details (Full Name, Email, Phone, Passenger Count).
   - Generates unique PNR booking confirmation codes (e.g., `SKYW-NXN03X`) stored directly in SQLite database.

5. **Sleek Light UI Theme**:
   - Primary: `#2563EB` (Royal Blue)
   - Background: `#F8FAFC` (Light Gray)
   - Cards: `#FFFFFF` (Pure White)
   - Text: `#1F2937` (Dark Gray)
   - Accent: `#10B981` (Emerald Green)

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+) & npm
- Python (v3.10+)

### 1. Backend Setup (Python + SQLite)
```bash
cd backend

# Install dependencies
pip install -r requirements.txt

# Initialize & seed SQLite database
python3 db.py

# Start Flask API server (runs on http://localhost:5001)
python3 app.py
```

### 2. Frontend Setup (React + Vite)
```bash
cd frontend

# Install npm dependencies
npm install

# Start Vite dev server (runs on http://localhost:5173)
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser!

---

## 🛠️ Project Structure

```
Flight Booking Project/
├── backend/
│   ├── app.py              # Flask API server & endpoints
│   ├── db.py               # SQLite schema & seed script (10 ATL->TYO flights + POIs)
│   ├── requirements.txt    # Python dependencies (flask, flask-cors)
│   └── flight_booking.db   # SQLite DB file
├── frontend/
│   ├── index.html          # HTML entry point
│   ├── vite.config.js      # Vite configuration & API proxy
│   ├── package.json        # Frontend React dependencies
│   └── src/
│       ├── main.jsx        # React root mount
│       ├── App.jsx         # App orchestration & state
│       ├── index.css       # Design tokens & CSS styling
│       └── components/
│           ├── Header.jsx                # Brand navbar & preview trigger
│           ├── SearchBar.jsx             # Trip type toggle & date pickers
│           ├── AirlineComparisonGrid.jsx # Side-by-side comparative matrix
│           ├── FlightCard.jsx            # Card view alternative
│           ├── DestinationPreview.jsx    # Tokyo POI photo gallery modal
│           ├── BookingModal.jsx          # Passenger info & date capture
│           └── BookingReceiptModal.jsx   # Ticket confirmation & PNR receipt
└── prompt_log.txt          # Conversation & architecture log
```

---

## 📜 License
MIT License
