from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
import random
import string
import os
from db import get_db, init_db

app = Flask(__name__)
CORS(app)

# Ensure DB is initialized
init_db()

def generate_pnr():
    chars = string.ascii_uppercase + string.digits
    return "SKYW-" + "".join(random.choices(chars, k=6))

@app.route('/api/health', methods=['GET'])
def health_check():
    return jsonify({"status": "ok", "message": "SkyWings API is operational"}), 200

@app.route('/api/flights', methods=['GET'])
def get_flights():
    origin = request.args.get('origin', 'ATL')
    destination = request.args.get('destination', 'TYO')
    stops_filter = request.args.get('stops', None)
    sort_by = request.args.get('sort', 'price_asc')

    conn = get_db()
    cursor = conn.cursor()

    query = "SELECT * FROM flights WHERE 1=1"
    params = []

    if origin:
        query += " AND (origin_code = ? OR origin LIKE ?)"
        params.extend([origin, f"%{origin}%"])

    if destination and destination != 'TYO':
        query += " AND (destination_code = ? OR destination LIKE ?)"
        params.extend([destination, f"%{destination}%"])

    if stops_filter and stops_filter != 'all':
        if stops_filter == 'direct':
            query += " AND stops = 'Non-stop'"
        elif stops_filter == '1stop':
            query += " AND stops = '1 Stop'"

    if sort_by == 'price_asc':
        query += " ORDER BY price ASC"
    elif sort_by == 'price_desc':
        query += " ORDER BY price DESC"
    elif sort_by == 'duration_asc':
        query += " ORDER BY duration ASC"
    elif sort_by == 'rating_desc':
        query += " ORDER BY rating DESC"

    cursor.execute(query, params)
    rows = cursor.fetchall()
    conn.close()

    flights = [dict(row) for row in rows]
    return jsonify({
        "success": True,
        "count": len(flights),
        "flights": flights
    }), 200

@app.route('/api/destinations/preview', methods=['GET'])
def get_destination_preview():
    city = request.args.get('city', 'Tokyo')
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM destination_pois WHERE city LIKE ?", (f"%{city}%",))
    rows = cursor.fetchall()
    conn.close()

    pois = [dict(row) for row in rows]
    return jsonify({
        "success": True,
        "destination": city,
        "points_of_interest": pois
    }), 200

@app.route('/api/bookings', methods=['POST'])
def create_booking():
    data = request.json or {}

    outbound_flight_id = data.get('outbound_flight_id')
    return_flight_id = data.get('return_flight_id')
    trip_type = data.get('trip_type', 'one-way')
    departure_date = data.get('departure_date')
    return_date = data.get('return_date')
    passenger_name = data.get('passenger_name')
    passenger_email = data.get('passenger_email')
    passenger_phone = data.get('passenger_phone')
    passenger_count = int(data.get('passenger_count', 1))

    if not outbound_flight_id or not departure_date or not passenger_name or not passenger_email:
        return jsonify({"success": False, "error": "Missing required booking details (flight, date, passenger name & email)"}), 400

    conn = get_db()
    cursor = conn.cursor()

    # Get Outbound Flight Price
    cursor.execute("SELECT * FROM flights WHERE id = ?", (outbound_flight_id,))
    outbound_flight = cursor.fetchone()
    if not outbound_flight:
        conn.close()
        return jsonify({"success": False, "error": "Selected outbound flight not found"}), 404

    total_price = outbound_flight['price'] * passenger_count

    # Get Return Flight Price if Round Trip
    return_flight = None
    if trip_type == 'round-trip' and return_flight_id:
        cursor.execute("SELECT * FROM flights WHERE id = ?", (return_flight_id,))
        return_flight = cursor.fetchone()
        if return_flight:
            total_price += return_flight['price'] * passenger_count

    pnr = generate_pnr()

    cursor.execute('''
    INSERT INTO bookings (
        booking_ref, trip_type, outbound_flight_id, return_flight_id,
        departure_date, return_date, passenger_name, passenger_email,
        passenger_phone, passenger_count, total_price, booking_status
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        pnr, trip_type, outbound_flight_id, return_flight_id,
        departure_date, return_date, passenger_name, passenger_email,
        passenger_phone, passenger_count, total_price, "CONFIRMED"
    ))

    booking_id = cursor.lastrowid
    conn.commit()
    conn.close()

    return jsonify({
        "success": True,
        "message": "Flight booked successfully!",
        "booking": {
            "id": booking_id,
            "booking_ref": pnr,
            "trip_type": trip_type,
            "departure_date": departure_date,
            "return_date": return_date,
            "passenger_name": passenger_name,
            "passenger_email": passenger_email,
            "passenger_phone": passenger_phone,
            "passenger_count": passenger_count,
            "total_price": total_price,
            "outbound_flight": dict(outbound_flight),
            "return_flight": dict(return_flight) if return_flight else None,
            "booking_status": "CONFIRMED"
        }
    }), 201

@app.route('/api/bookings/<booking_ref>', methods=['GET'])
def get_booking(booking_ref):
    conn = get_db()
    cursor = conn.cursor()

    cursor.execute("SELECT * FROM bookings WHERE booking_ref = ?", (booking_ref,))
    booking_row = cursor.fetchone()

    if not booking_row:
        conn.close()
        return jsonify({"success": False, "error": "Booking reference not found"}), 404

    booking = dict(booking_row)

    # Fetch Outbound Flight
    cursor.execute("SELECT * FROM flights WHERE id = ?", (booking['outbound_flight_id'],))
    outbound = cursor.fetchone()
    booking['outbound_flight'] = dict(outbound) if outbound else None

    # Fetch Return Flight
    if booking['return_flight_id']:
        cursor.execute("SELECT * FROM flights WHERE id = ?", (booking['return_flight_id'],))
        ret = cursor.fetchone()
        booking['return_flight'] = dict(ret) if ret else None
    else:
        booking['return_flight'] = None

    conn.close()
    return jsonify({"success": True, "booking": booking}), 200

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    print(f"Starting SkyWings Backend Flask API on port {port}...")
    app.run(host='0.0.0.0', port=port, debug=True)
