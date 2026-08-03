import React, { useEffect, useState } from 'react';
import { X, Star, MapPin, Clock, Camera, Compass, Sparkles } from 'lucide-react';

export default function DestinationPreview({ isOpen, onClose }) {
  const [pois, setPois] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      fetch('/api/destinations/preview?city=Tokyo')
        .then((res) => res.json())
        .then((data) => {
          if (data.success) {
            setPois(data.points_of_interest);
          }
          setLoading(false);
        })
        .catch((err) => {
          console.error("Error loading destination preview POIs:", err);
          setLoading(false);
        });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" style={{ maxWidth: '1000px' }} onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div>
            <h2 className="modal-title">
              <Compass className="w-6 h-6 text-amber-400" />
              Tokyo Destination Preview
            </h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
              Explore Tokyo's top points of interest and landmarks before you book your trip from Atlanta
            </p>
          </div>
          <button className="close-modal-btn" onClick={onClose}>
            <X className="w-5 h-5" />
          </button>
        </div>

        {loading ? (
          <div style={{ textAlign: 'center', padding: '4rem 0', color: 'var(--text-muted)' }}>
            <Sparkles className="w-8 h-8 text-sky-400 animate-spin" style={{ margin: '0 auto 1rem auto' }} />
            Loading Tokyo points of interest...
          </div>
        ) : (
          <div className="poi-grid">
            {pois.map((poi) => (
              <div key={poi.id} className="poi-card">
                <div className="poi-img-wrapper">
                  <img src={poi.image_url} alt={poi.name} className="poi-img" />
                  <span className="poi-badge">{poi.highlight_tag}</span>
                </div>
                <div className="poi-body">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.4rem' }}>
                    <h3 className="poi-title">{poi.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.2rem', color: 'var(--accent-gold)', fontSize: '0.85rem', fontWeight: 700 }}>
                      <Star className="w-3.5 h-3.5 fill-amber-400" />
                      {poi.rating}
                    </div>
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--primary)', fontWeight: 600, marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                    <MapPin className="w-3 h-3" />
                    {poi.category}
                  </div>
                  <p className="poi-desc">{poi.description}</p>
                  <div className="poi-footer">
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{poi.recommended_visit_time}</span>
                    </div>
                    <span style={{ color: 'var(--accent-green)', fontWeight: 600 }}>Top Recommendation</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
