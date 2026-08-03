import React from 'react';
import { Plane, Compass, Sparkles, ShieldCheck } from 'lucide-react';

export default function Header({ onOpenDestinationPreview }) {
  return (
    <header className="app-header">
      <a href="#" className="brand-logo">
        <div className="brand-icon-wrapper">
          <Plane className="w-6 h-6 text-white" />
        </div>
        <div>
          <span style={{ color: 'var(--text-main)' }}>Aero</span>
          <span style={{ color: 'var(--primary)' }}>Luxe</span>
        </div>
      </a>

      <div className="header-actions">
        <button 
          className="destination-btn" 
          onClick={onOpenDestinationPreview}
          title="Explore Tokyo Points of Interest"
        >
          <Compass className="w-4 h-4" />
          <span>Destination Preview</span>
          <Sparkles className="w-4 h-4" />
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
          <ShieldCheck className="w-4 h-4" style={{ color: 'var(--accent-green)' }} />
          <span>SQLite Verified</span>
        </div>
      </div>
    </header>
  );
}
