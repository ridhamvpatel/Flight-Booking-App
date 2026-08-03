import sqlite3
import os

DB_PATH = os.path.join(os.path.dirname(__file__), 'flight_booking.db')

def get_db():
    conn = sqlite3.connect(DB_PATH)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()

    # Create Flights Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS flights (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        flight_number TEXT NOT NULL,
        airline TEXT NOT NULL,
        airline_code TEXT NOT NULL,
        origin TEXT NOT NULL,
        origin_code TEXT NOT NULL,
        destination TEXT NOT NULL,
        destination_code TEXT NOT NULL,
        departure_time TEXT NOT NULL,
        arrival_time TEXT NOT NULL,
        duration TEXT NOT NULL,
        stops TEXT NOT NULL,
        layover_info TEXT,
        price INTEGER NOT NULL,
        cabin_class TEXT NOT NULL,
        baggage_allowance TEXT NOT NULL,
        amenities TEXT NOT NULL,
        rating REAL NOT NULL,
        seats_available INTEGER NOT NULL
    )
    ''')

    # Create Destination Points of Interest Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS destination_pois (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        city TEXT NOT NULL,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        description TEXT NOT NULL,
        rating REAL NOT NULL,
        image_url TEXT NOT NULL,
        recommended_visit_time TEXT NOT NULL,
        highlight_tag TEXT NOT NULL
    )
    ''')

    # Create Bookings Table
    cursor.execute('''
    CREATE TABLE IF NOT EXISTS bookings (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        booking_ref TEXT UNIQUE NOT NULL,
        trip_type TEXT NOT NULL,
        outbound_flight_id INTEGER NOT NULL,
        return_flight_id INTEGER,
        departure_date TEXT NOT NULL,
        return_date TEXT,
        passenger_name TEXT NOT NULL,
        passenger_email TEXT NOT NULL,
        passenger_phone TEXT NOT NULL,
        passenger_count INTEGER NOT NULL,
        total_price INTEGER NOT NULL,
        booking_status TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (outbound_flight_id) REFERENCES flights (id),
        FOREIGN KEY (return_flight_id) REFERENCES flights (id)
    )
    ''')

    conn.commit()

    # Seed Sample Flights if empty
    cursor.execute("SELECT COUNT(*) FROM flights")
    if cursor.fetchone()[0] == 0:
        sample_flights = [
            (
                "DL 295", "Delta Air Lines", "DL",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "09:45 AM", "01:45 PM +1", "14h 00m", "Non-stop", "Direct Flight",
                1420, "Economy / Comfort+", "2 Checked Bags Included",
                "Free Fast Wi-Fi, Seatback OLED Displays, Authentic Japanese Dining, Power Outlets",
                4.8, 12
            ),
            (
                "JL 7007", "Japan Airlines (JAL)", "JL",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Narita", "NRT",
                "11:20 AM", "03:35 PM +1", "14h 15m", "Non-stop", "Direct Flight",
                1580, "Economy / Executive", "2 Checked Bags (32kg each)",
                "JAL Sky Wider Seats, Japanese Sake Selection, Omotenashi Service, Noise-Canceling Audio",
                4.9, 8
            ),
            (
                "NH 7501", "All Nippon Airways (ANA)", "NH",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "07:15 AM", "03:55 PM +1", "16h 40m", "1 Stop", "2h 10m in ORD (Chicago)",
                1350, "Economy / Premium Economy", "2 Checked Bags Included",
                "Washoku Culinary Experience, Live TV Streams, Extra Legroom, High-Speed Wi-Fi",
                4.9, 15
            ),
            (
                "UA 881", "United Airlines", "UA",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "08:30 AM", "04:25 PM +1", "15h 55m", "1 Stop", "1h 45m in SFO (San Francisco)",
                1190, "Economy / United Premium Plus", "1 Free Checked Bag",
                "United Private Screening, In-seat USB-C & AC Power, Complimentary Beer & Wine",
                4.5, 22
            ),
            (
                "SQ 8012", "Singapore Airlines", "SQ",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Narita", "NRT",
                "01:10 PM", "05:20 PM +1", "14h 10m", "Non-stop", "Direct Ultra Long Range",
                1750, "World-Class Economy / Business", "2 Checked Bags Included",
                "KrisWorld 1,800+ Movies, Givenchy Amenities, Chef Crafted Menu, Ultra-quiet Cabin",
                5.0, 5
            ),
            (
                "KE 036", "Korean Air", "KE",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "06:45 AM", "05:55 PM +1", "17h 10m", "1 Stop", "2h 00m in ICN (Seoul Incheon)",
                1280, "Economy / Prestige Class", "2 Checked Bags Included",
                "Award-winning Bibimbap Cuisine, 121° Recline Seats, On-demand Movies",
                4.7, 18
            ),
            (
                "CX 831", "Cathay Pacific", "CX",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Narita", "NRT",
                "05:30 AM", "05:35 PM +1", "18h 05m", "1 Stop", "2h 30m in HKG (Hong Kong)",
                1240, "Economy / Business", "2 Checked Bags Included",
                "Artisanal Teas & Craft Beer, HD Touchscreen, Ergonomic Headrest, AC Outlets",
                4.6, 14
            ),
            (
                "AA 8405", "American Airlines", "AA",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "09:10 AM", "05:40 PM +1", "16h 30m", "1 Stop", "1h 50m in DFW (Dallas/Ft. Worth)",
                1150, "Main Cabin Extra", "1 Free Checked Bag",
                "Apple Music Integration, High Speed Wi-Fi, Personal Device Entertainment Streaming",
                4.4, 25
            ),
            (
                "HA 855", "Hawaiian Airlines", "HA",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Haneda", "HND",
                "08:00 AM", "06:45 PM +1", "17h 45m", "1 Stop", "2h 15m in HNL (Honolulu)",
                1210, "Economy / Extra Comfort", "2 Checked Bags Included",
                "Island-inspired Meals, Signature Tropical Cocktails, Hawaiian Hospitality & Ukulele Audio",
                4.6, 10
            ),
            (
                "QR 742", "Qatar Airways", "QR",
                "Atlanta (Hartsfield-Jackson)", "ATL",
                "Tokyo Narita", "NRT",
                "04:15 PM", "08:30 PM +1", "20h 15m", "1 Stop", "3h 10m in DOH (Doha)",
                1890, "Economy / Qsuite Business", "2 Checked Bags Included (30kg)",
                "Oryx One Entertainment (4000+ choices), Gourmet Dining, Luxury Amenity Kit, Mood Lighting",
                4.9, 7
            )
        ]

        cursor.executemany('''
        INSERT INTO flights (
            flight_number, airline, airline_code, origin, origin_code,
            destination, destination_code, departure_time, arrival_time,
            duration, stops, layover_info, price, cabin_class, baggage_allowance,
            amenities, rating, seats_available
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_flights)
        conn.commit()

    # Seed Points of Interest for Tokyo Destination Preview if empty
    cursor.execute("SELECT COUNT(*) FROM destination_pois")
    if cursor.fetchone()[0] == 0:
        sample_pois = [
            (
                "Tokyo", "Senso-ji Temple & Asakusa", "Historic & Cultural",
                "Tokyo's oldest and most iconic Buddhist temple, founded in 645 AD. Stroll down Nakamise Street for traditional snacks, incense, and stunning red Pagodas.",
                4.9,
                "https://images.unsplash.com/photo-1545569341-9eb8b30979d9?auto=format&fit=crop&w=800&q=80",
                "2 - 3 Hours", "Must-See Culture"
            ),
            (
                "Tokyo", "Shibuya Crossing & Hachiko Square", "Modern & Vibrant City",
                "Experience the world's busiest pedestrian intersection illuminated by giant neon screens. Enjoy sky views from Shibuya Sky observatory.",
                4.8,
                "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=800&q=80",
                "1 - 2 Hours", "Iconic Landmark"
            ),
            (
                "Tokyo", "Mount Fuji & Chureito Pagoda View", "Nature & Day Trips",
                "A breathtaking vista of Japan's sacred peak framed by the 5-story Chureito Pagoda and cherry blossoms. Located in nearby Fujiyoshida.",
                4.9,
                "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=800&q=80",
                "Full Day Trip", "Scenic Wonder"
            ),
            (
                "Tokyo", "Tokyo Skytree", "Architecture & Views",
                "The tallest structure in Japan standing at 634 meters. Offers panoramic 360-degree views of the entire Kanto region and Mount Fuji on clear days.",
                4.7,
                "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=800&q=80",
                "2 Hours", "360° Sky Views"
            ),
            (
                "Tokyo", "Tsukiji Outer Food Market", "Culinary Experience",
                "A food lover's paradise packed with vibrant stalls serving fresh sushi, tamagoyaki (sweet omelets), A5 Wagyu beef skewers, and grilled seafood.",
                4.8,
                "https://images.unsplash.com/photo-1578637387939-43c525550085?auto=format&fit=crop&w=800&q=80",
                "Morning (8 AM - 1 PM)", "Foodie Heaven"
            ),
            (
                "Tokyo", "teamLab Planets TOKYO", "Digital Art & Museum",
                "An immersive digital art museum where visitors walk through water, crystal halls, and infinite projection rooms for a mind-bending sensory experience.",
                4.9,
                "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&w=800&q=80",
                "2 Hours", "Interactive Art"
            )
        ]

        cursor.executemany('''
        INSERT INTO destination_pois (
            city, name, category, description, rating, image_url, recommended_visit_time, highlight_tag
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        ''', sample_pois)
        conn.commit()

    conn.close()

if __name__ == '__main__':
    init_db()
    print("Database initialized successfully with 10 ATL->TYO flights and Tokyo Points of Interest!")
