import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MapPin, Bed, Bath, Maximize2, Calendar, CheckCircle, Heart, Share2, Printer, Phone, Tag, Zap } from 'lucide-react';
import { useProperty, useDocumentTitle } from '../hooks/useQueries';
import { savedApi } from '../utils/api';
import { getSessionId } from '../utils/session';
import EnquiryForm from '../components/EnquiryForm';
import { formatPrice, formatRent, formatArea, timeAgo, propTypeLabel, listingLabel } from '../utils/format';
import './PropertyDetailPage.css';

const EPC_COLOURS = { A:'#007A36', B:'#3AAA35', C:'#8DC63F', D:'#FFCC00', E:'#FFA500', F:'#EF8023', G:'#D0021B' };

export default function PropertyDetailPage() {
  const { slug } = useParams();
  const { data: property, isLoading } = useProperty(slug);
  useDocumentTitle(property?.displayAddress || 'Property details');

  const [activeImg, setActiveImg] = useState(0);
  const [saved, setSaved]         = useState(false);
  const [showAllFeatures, setShowAllFeatures] = useState(false);

  if (isLoading) return <div className="loading-wrap" style={{ marginTop:'var(--nav-h)', minHeight:'60vh' }}><div className="spinner" /></div>;
  if (!property) return <div style={{ marginTop:'var(--nav-h)', padding:'4rem', textAlign:'center' }}><h2>Property not found</h2><Link to="/properties" className="btn btn-green" style={{ marginTop:'1rem' }}>Back to search</Link></div>;

  const isRent   = property.listingType === 'TO_RENT';
  const price    = isRent ? formatRent(property.rentPcm, property.rentPpw) : formatPrice(property.price, property.priceQualifier);
  const images   = property.imageUrls?.length ? property.imageUrls : [property.thumbnailUrl].filter(Boolean);
  const features = property.keyFeatures ? property.keyFeatures.split('\n').filter(Boolean) : [];
  const area     = formatArea(property.floorAreaSqFt, property.floorAreaSqM);

  const handleSave = async () => {
    await savedApi.toggle(getSessionId(), property.id);
    setSaved(!saved);
  };

  return (
    <div className="prop-detail-page">
      {/* Back link */}
      <div className="prop-detail-topbar">
        <div className="container topbar-inner">
          <Link to="/properties" className="btn btn-ghost btn-sm back-link">
            <ArrowLeft size={16} /> Back to search
          </Link>
          <div className="topbar-actions">
            <button className={`btn btn-ghost btn-sm ${saved ? 'saved-active' : ''}`} onClick={handleSave}>
              <Heart size={16} fill={saved ? 'currentColor' : 'none'} />
              {saved ? 'Saved' : 'Save'}
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => navigator.share?.({ title: property.title, url: window.location.href }) || navigator.clipboard?.writeText(window.location.href)}>
              <Share2 size={16} /> Share
            </button>
            <button className="btn btn-ghost btn-sm" onClick={() => window.print()}>
              <Printer size={16} /> Print
            </button>
          </div>
        </div>
      </div>

      {/* Image gallery */}
      <div className="prop-gallery">
        <div className="main-img-wrap">
          <div className="main-img" style={{ backgroundImage: `url(${images[activeImg] || '/assets/placeholder-property.jpg'})` }} />
          {property.status !== 'ACTIVE' && (
            <div className="status-ribbon">
              {property.status === 'UNDER_OFFER' && 'Under Offer'}
              {property.status === 'SOLD'  && 'Sold STC'}
              {property.status === 'LET'   && 'Let Agreed'}
            </div>
          )}
        </div>
        {images.length > 1 && (
          <div className="thumb-strip">
            {images.map((img, i) => (
              <button key={i} className={`thumb ${i === activeImg ? 'active' : ''}`}
                style={{ backgroundImage: `url(${img})` }}
                onClick={() => setActiveImg(i)} />
            ))}
          </div>
        )}
      </div>

      {/* Body */}
      <div className="container prop-detail-body">
        {/* Main */}
        <div className="prop-main">
          {/* Header */}
          <div className="prop-header">
            <div className="prop-type-row">
              <span className={`badge ${isRent ? 'badge-outline' : 'badge-green'}`}>{listingLabel(property.listingType)}</span>
              {property.newBuild && <span className="badge badge-blue">New build</span>}
              {property.premiumListing && <span className="badge badge-amber">Premium listing</span>}
            </div>
            <h1 className="prop-detail-title">
              {property.bedrooms > 0 ? `${property.bedrooms} bedroom ` : ''}{propTypeLabel(property.propertyType)}
            </h1>
            <div className="prop-detail-address">
              <MapPin size={16} />
              <span>{property.displayAddress || `${property.addressLine1}, ${property.town}, ${property.postcode}`}</span>
            </div>
            <div className="prop-detail-price">{price}</div>
            {property.billsIncluded && (
              <div className="bills-badge"><Tag size={13} /> Bills included</div>
            )}
          </div>

          {/* Key specs */}
          <div className="prop-spec-bar">
            {property.bedrooms != null && (
              <div className="spec-item">
                <Bed size={20} />
                <div><strong>{property.bedrooms === 0 ? 'Studio' : property.bedrooms}</strong><span>Bedroom{property.bedrooms !== 1 ? 's' : ''}</span></div>
              </div>
            )}
            {property.bathrooms != null && (
              <div className="spec-item">
                <Bath size={20} />
                <div><strong>{property.bathrooms}</strong><span>Bathroom{property.bathrooms !== 1 ? 's' : ''}</span></div>
              </div>
            )}
            {area && (
              <div className="spec-item">
                <Maximize2 size={20} />
                <div><strong>{property.floorAreaSqFt?.toLocaleString()}</strong><span>sq ft</span></div>
              </div>
            )}
            {property.epcRating && (
              <div className="spec-item">
                <Zap size={20} />
                <div>
                  <strong style={{ color: EPC_COLOURS[property.epcRating] }}>{property.epcRating}</strong>
                  <span>EPC rating</span>
                </div>
              </div>
            )}
            {property.councilTaxBand && (
              <div className="spec-item">
                <div><strong>Band {property.councilTaxBand}</strong><span>Council tax</span></div>
              </div>
            )}
          </div>

          {/* Key features */}
          {features.length > 0 && (
            <div className="prop-section">
              <h3>Key features</h3>
              <ul className={`key-features ${showAllFeatures ? 'show-all' : ''}`}>
                {features.map((f, i) => (
                  <li key={i}><CheckCircle size={15} /> {f}</li>
                ))}
              </ul>
              {features.length > 6 && (
                <button className="btn btn-ghost btn-sm show-more" onClick={() => setShowAllFeatures(!showAllFeatures)}>
                  {showAllFeatures ? 'Show less' : `Show all ${features.length} features`}
                </button>
              )}
            </div>
          )}

          {/* Description */}
          {property.fullDescription && (
            <div className="prop-section">
              <h3>Property description</h3>
              <div className="prop-description">
                {property.fullDescription.split('\n').map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>
            </div>
          )}

          {/* Details grid */}
          <div className="prop-section">
            <h3>Property details</h3>
            <div className="details-grid">
              {property.propertyType     && <><dt>Property type</dt><dd>{propTypeLabel(property.propertyType)}</dd></>}
              {property.bedrooms != null && <><dt>Bedrooms</dt><dd>{property.bedrooms === 0 ? 'Studio' : property.bedrooms}</dd></>}
              {property.bathrooms != null && <><dt>Bathrooms</dt><dd>{property.bathrooms}</dd></>}
              {area                      && <><dt>Floor area</dt><dd>{area}</dd></>}
              {property.yearBuilt        && <><dt>Year built</dt><dd>{property.yearBuilt}</dd></>}
              {property.epcRating        && <><dt>EPC rating</dt><dd style={{ color: EPC_COLOURS[property.epcRating], fontWeight:'700' }}>{property.epcRating}</dd></>}
              {property.councilTaxBand   && <><dt>Council tax band</dt><dd>{property.councilTaxBand}</dd></>}
              {property.furnishing       && <><dt>Furnishing</dt><dd>{property.furnishing}</dd></>}
              {property.minimumTenancy   && <><dt>Min. tenancy</dt><dd>{property.minimumTenancy}</dd></>}
              {property.availableFrom    && <><dt>Available from</dt><dd>{new Date(property.availableFrom).toLocaleDateString('en-GB', { day:'numeric', month:'long', year:'numeric' })}</dd></>}
              {property.newBuild         && <><dt>New build</dt><dd>Yes</dd></>}
              {property.garden != null   && <><dt>Garden</dt><dd>{property.garden ? 'Yes' : 'No'}</dd></>}
              {property.parking != null  && <><dt>Parking</dt><dd>{property.parking ? 'Yes' : 'No'}</dd></>}
              {property.petsAllowed != null && <><dt>Pets</dt><dd>{property.petsAllowed ? 'Allowed' : 'Not allowed'}</dd></>}
            </div>
          </div>

          {/* Listed info */}
          <div className="prop-listed-info">
            <Calendar size={14} />
            Listed {timeAgo(property.listedAt)} · Property ID: {property.id?.slice(-8).toUpperCase()}
          </div>
        </div>

        {/* Sidebar */}
        <aside className="prop-sidebar">
          {/* Agent card */}
          <div className="agent-card card">
            <div className="agent-card-header">
              <div className="agent-logo-wrap">
                <span className="agent-initial-big">{(property.agentName || 'A').charAt(0)}</span>
              </div>
              <div>
                <strong className="agent-card-name">{property.agentName}</strong>
                {property.agentBranch && <span className="agent-branch">{property.agentBranch}</span>}
              </div>
            </div>
            {property.agentPhone && (
              <a href={`tel:${property.agentPhone}`} className="btn btn-green btn-lg agent-call-btn">
                <Phone size={16} /> {property.agentPhone}
              </a>
            )}
          </div>

          {/* Enquiry form */}
          <div className="enquiry-card card">
            <h4 className="enquiry-card-title">Contact agent</h4>
            <EnquiryForm
              propertyId={property.id}
              propertyTitle={`${property.bedrooms > 0 ? property.bedrooms + ' bed ' : ''}${propTypeLabel(property.propertyType)}`}
              propertyAddress={property.displayAddress}
              agentId={property.agentId}
              agentName={property.agentName}
              source="property_detail"
              showViewing={true}
            />
          </div>

          {/* Floorplan / brochure links */}
          {(property.floorplanUrl || property.brochureUrl) && (
            <div className="prop-docs card">
              <h4>Documents</h4>
              {property.floorplanUrl && <a href={property.floorplanUrl} target="_blank" rel="noreferrer" className="btn btn-outline">View floorplan</a>}
              {property.brochureUrl  && <a href={property.brochureUrl}  target="_blank" rel="noreferrer" className="btn btn-outline">Download brochure</a>}
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
