import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Bed, Bath, Maximize2, Heart, MapPin, Tag, CheckCircle } from 'lucide-react';
import { formatPrice, formatRent, timeAgo, bedroomLabel, propTypeLabel } from '../utils/format';
import { savedApi } from '../utils/api';
import { getSessionId } from '../utils/session';
import './PropertyCard.css';

const STATUS_BADGE = {
  UNDER_OFFER: { label: 'Under Offer', cls: 'badge-amber' },
  SOLD:        { label: 'Sold STC',    cls: 'badge-red'   },
  LET:         { label: 'Let Agreed',  cls: 'badge-red'   },
  ACTIVE:      null,
};

export default function PropertyCard({ property, savedIds = [], onSaveToggle }) {
  const isSaved = savedIds.includes(property.id);
  const [saving, setSaving] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (saving) return;
    setSaving(true);
    try {
      await savedApi.toggle(getSessionId(), property.id);
      if (onSaveToggle) onSaveToggle(property.id);
    } catch (_) {}
    setSaving(false);
  };

  const isRent   = property.listingType === 'TO_RENT';
  const price    = isRent ? formatRent(property.rentPcm, property.rentPpw) : formatPrice(property.price, property.priceQualifier);
  const status   = STATUS_BADGE[property.status];
  const bedLabel = bedroomLabel(property.bedrooms, null, property.propertyType);
  const slug     = property.slug || property.id;

  return (
    <Link to={`/properties/${slug}`} className="prop-card card">
      {/* Image */}
      <div className="prop-card-image">
        <div className="prop-img-bg" style={{ backgroundImage: `url(${property.thumbnailUrl || '/assets/placeholder-property.jpg'})` }} />
        <div className="prop-img-overlay" />
        <div className="prop-card-top">
          <div className="prop-badges">
            {property.newBuild && <span className="badge badge-blue">New home</span>}
            {property.featured && <span className="badge badge-green">Featured</span>}
            {property.premiumListing && <span className="badge badge-amber">Premium</span>}
            {status && <span className={`badge ${status.cls}`}>{status.label}</span>}
          </div>
          <button className={`save-btn ${isSaved ? 'saved' : ''} ${saving ? 'saving' : ''}`} onClick={handleSave} aria-label="Save property">
            <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>
        {property.hasVirtualTour && (
          <div className="virtual-tour-badge">
            <CheckCircle size={12} /> 3D Tour
          </div>
        )}
        <div className="prop-listing-type">
          <span className={`badge ${isRent ? 'badge-outline' : 'badge-green'}`}>
            {isRent ? 'To Rent' : 'For Sale'}
          </span>
        </div>
      </div>

      {/* Body */}
      <div className="prop-card-body">
        <div className="prop-price">{price}</div>
        {property.billsIncluded && <span className="bills-tag"><Tag size={11} /> Bills included</span>}

        <h3 className="prop-card-title">
          {bedLabel && `${bedLabel} `}{propTypeLabel(property.propertyType)}
        </h3>

        <div className="prop-address">
          <MapPin size={13} />
          <span>{property.displayAddress || `${property.town}, ${property.postcode}`}</span>
        </div>

        <div className="prop-specs">
          {property.bedrooms != null && property.propertyType !== 'STUDIO' && (
            <span><Bed size={14} /> {property.bedrooms} bed{property.bedrooms !== 1 ? 's' : ''}</span>
          )}
          {property.bathrooms != null && (
            <span><Bath size={14} /> {property.bathrooms} bath{property.bathrooms !== 1 ? 's' : ''}</span>
          )}
          {property.floorAreaSqFt && (
            <span><Maximize2 size={14} /> {property.floorAreaSqFt.toLocaleString()} sq ft</span>
          )}
        </div>

        {property.keyFeatures && (
          <p className="prop-card-feature">{property.keyFeatures.split('\n')[0]}</p>
        )}

        <div className="prop-card-footer">
          <span className="prop-agent">{property.agentName}</span>
          <span className="prop-listed">{timeAgo(property.listedAt)}</span>
        </div>
      </div>
    </Link>
  );
}
