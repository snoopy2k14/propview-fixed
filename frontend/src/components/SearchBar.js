import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import './SearchBar.css';

const TABS = [
  { key: 'FOR_SALE', label: 'Buy' },
  { key: 'TO_RENT',  label: 'Rent' },
  { key: 'SOLD',     label: 'Sold prices' },
];

export default function SearchBar({ defaultTab = 'FOR_SALE', compact = false }) {
  const [tab, setTab]         = useState(defaultTab);
  const [location, setLocation] = useState('');
  const [radius, setRadius]   = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    params.set('listingType', tab);
    if (location) params.set('location', location);
    if (radius)   params.set('radius', radius);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className={`search-bar-wrap ${compact ? 'compact' : ''}`}>
      {/* Tabs */}
      <div className="search-tabs">
        {TABS.map(t => (
          <button key={t.key} className={`search-tab ${tab === t.key ? 'active' : ''}`} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </div>

      {/* Form */}
      <form className="search-form" onSubmit={handleSearch}>
        <div className="search-location-wrap">
          <Search size={18} className="search-location-icon" />
          <input
            className="search-location-input"
            placeholder="Town, city or postcode…"
            value={location}
            onChange={e => setLocation(e.target.value)}
          />
        </div>

        {!compact && (
          <select className="search-radius" value={radius} onChange={e => setRadius(e.target.value)}>
            <option value="">This area only</option>
            <option value="0.25">Within ¼ mile</option>
            <option value="0.5">Within ½ mile</option>
            <option value="1">Within 1 mile</option>
            <option value="3">Within 3 miles</option>
            <option value="5">Within 5 miles</option>
            <option value="10">Within 10 miles</option>
            <option value="15">Within 15 miles</option>
            <option value="20">Within 20 miles</option>
          </select>
        )}

        <button type="submit" className="btn btn-green search-submit">
          <Search size={16} /> Search
        </button>
      </form>
    </div>
  );
}
