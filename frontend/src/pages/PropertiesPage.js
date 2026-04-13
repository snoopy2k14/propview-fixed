import React, { useState, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, X } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import { useProperties, useDocumentTitle } from '../hooks/useQueries';
import './PropertiesPage.css';

const PROP_TYPES  = ['DETACHED','SEMI_DETACHED','TERRACED','FLAT','BUNGALOW','STUDIO','COTTAGE','MAISONETTE'];
const PROP_LABELS = {
  DETACHED:'Detached', SEMI_DETACHED:'Semi-detached', TERRACED:'Terraced',
  FLAT:'Flat / Apartment', BUNGALOW:'Bungalow', STUDIO:'Studio',
  COTTAGE:'Cottage', MAISONETTE:'Maisonette'
};
const BED_OPTS   = [1,2,3,4,5];
const SALE_PRICES = [100000,200000,300000,400000,500000,600000,750000,1000000,1500000,2000000];
const RENT_PRICES = [500,750,1000,1250,1500,2000,2500,3000,4000,5000];

function priceLabel(n) { return n >= 1000000 ? `£${n/1000000}m` : `£${(n/1000).toFixed(0)}k`; }
function rentLabel(n)  { return `£${n.toLocaleString()} pcm`; }

export default function PropertiesPage() {
  const [searchParams] = useSearchParams();

  const [filters, setFilters] = useState({
    listingType:  searchParams.get('listingType')  || 'FOR_SALE',
    location:     searchParams.get('location')     || '',
    propertyType: searchParams.get('propertyType') || '',
    minBedrooms:  '',
    maxBedrooms:  '',
    minPrice:     '',
    maxPrice:     '',
    minRent:      '',
    maxRent:      '',
    garden:       false,
    parking:      false,
    petsAllowed:  false,
    newBuild:     searchParams.get('newBuild') === 'true',
    page:         0,
    size:         24,
    sortBy:       'listedAt',
    sortDir:      'desc',
  });

  const [showFilters, setShowFilters] = useState(false);
  const isRent = filters.listingType === 'TO_RENT';

  useDocumentTitle(isRent ? 'Properties to Rent' : 'Properties for Sale');

  const setFilter = useCallback((k, v) => setFilters(prev => ({ ...prev, [k]: v, page: 0 })), []);

  const clearAll = () => setFilters(f => ({
    ...f, propertyType:'', minBedrooms:'', maxBedrooms:'',
    minPrice:'', maxPrice:'', minRent:'', maxRent:'',
    garden:false, parking:false, petsAllowed:false, newBuild:false, page:0
  }));

  const queryParams = {
    listingType:  filters.listingType,
    location:     filters.location     || undefined,
    propertyType: filters.propertyType || undefined,
    minBedrooms:  filters.minBedrooms  || undefined,
    maxBedrooms:  filters.maxBedrooms  || undefined,
    minPrice:     filters.minPrice     || undefined,
    maxPrice:     filters.maxPrice     || undefined,
    minRent:      filters.minRent      || undefined,
    maxRent:      filters.maxRent      || undefined,
    garden:       filters.garden       || undefined,
    parking:      filters.parking      || undefined,
    petsAllowed:  filters.petsAllowed  || undefined,
    newBuild:     filters.newBuild     || undefined,
    page:         filters.page,
    size:         filters.size,
    sortBy:       filters.sortBy,
    sortDir:      filters.sortDir,
  };

  const { data: result, isLoading } = useProperties(queryParams);
  const properties = result?.content || [];
  const totalPages = result?.totalPages || 0;
  const total      = result?.totalElements || 0;

  const hasActiveFilters = filters.propertyType || filters.minBedrooms || filters.maxBedrooms ||
    filters.minPrice || filters.maxPrice || filters.minRent || filters.maxRent ||
    filters.garden || filters.parking || filters.petsAllowed || filters.newBuild;

  return (
    <div className="properties-page">
      {/* Search bar strip */}
      <div className="props-search-strip">
        <div className="container">
          <div className="props-type-tabs">
            <button className={`props-type-tab ${!isRent ? 'active' : ''}`} onClick={() => setFilter('listingType','FOR_SALE')}>For sale</button>
            <button className={`props-type-tab ${isRent ? 'active' : ''}`}  onClick={() => setFilter('listingType','TO_RENT')}>To rent</button>
          </div>
          <div className="props-search-row">
            <input
              className="form-input props-location-input"
              placeholder="Town, city or postcode…"
              value={filters.location}
              onChange={e => setFilter('location', e.target.value)}
            />
            <button className={`btn btn-outline btn-sm ${showFilters ? 'active' : ''}`} onClick={() => setShowFilters(!showFilters)}>
              <SlidersHorizontal size={15} />
              Filters {hasActiveFilters && <span className="filter-dot">●</span>}
            </button>
            {hasActiveFilters && (
              <button className="btn btn-ghost btn-sm" onClick={clearAll}><X size={14} /> Clear</button>
            )}
          </div>
        </div>
      </div>

      {/* Expanded filters */}
      {showFilters && (
        <div className="filters-panel">
          <div className="container filters-grid">
            {!isRent ? (
              <>
                <div className="form-group">
                  <label className="form-label">Min price</label>
                  <select className="form-select" value={filters.minPrice} onChange={e => setFilter('minPrice', e.target.value)}>
                    <option value="">No min</option>
                    {SALE_PRICES.map(p => <option key={p} value={p}>{priceLabel(p)}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Max price</label>
                  <select className="form-select" value={filters.maxPrice} onChange={e => setFilter('maxPrice', e.target.value)}>
                    <option value="">No max</option>
                    {SALE_PRICES.map(p => <option key={p} value={p}>{priceLabel(p)}</option>)}
                  </select>
                </div>
              </>
            ) : (
              <>
                <div className="form-group">
                  <label className="form-label">Min rent</label>
                  <select className="form-select" value={filters.minRent} onChange={e => setFilter('minRent', e.target.value)}>
                    <option value="">No min</option>
                    {RENT_PRICES.map(p => <option key={p} value={p}>{rentLabel(p)}</option>)}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Max rent</label>
                  <select className="form-select" value={filters.maxRent} onChange={e => setFilter('maxRent', e.target.value)}>
                    <option value="">No max</option>
                    {RENT_PRICES.map(p => <option key={p} value={p}>{rentLabel(p)}</option>)}
                  </select>
                </div>
              </>
            )}

            <div className="form-group">
              <label className="form-label">Min beds</label>
              <select className="form-select" value={filters.minBedrooms} onChange={e => setFilter('minBedrooms', e.target.value)}>
                <option value="">Studio+</option>
                {BED_OPTS.map(b => <option key={b} value={b}>{b}+ beds</option>)}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Property type</label>
              <select className="form-select" value={filters.propertyType} onChange={e => setFilter('propertyType', e.target.value)}>
                <option value="">Any type</option>
                {PROP_TYPES.map(t => <option key={t} value={t}>{PROP_LABELS[t]}</option>)}
              </select>
            </div>

            <div className="form-group filter-checks">
              <label className="form-label">Features</label>
              <div className="check-group">
                <label className="check-item">
                  <input type="checkbox" checked={filters.garden} onChange={e => setFilter('garden', e.target.checked)} />
                  Garden
                </label>
                <label className="check-item">
                  <input type="checkbox" checked={filters.parking} onChange={e => setFilter('parking', e.target.checked)} />
                  Parking
                </label>
                {isRent && (
                  <label className="check-item">
                    <input type="checkbox" checked={filters.petsAllowed} onChange={e => setFilter('petsAllowed', e.target.checked)} />
                    Pets allowed
                  </label>
                )}
                <label className="check-item">
                  <input type="checkbox" checked={filters.newBuild} onChange={e => setFilter('newBuild', e.target.checked)} />
                  New build
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Sort by</label>
              <select className="form-select" value={`${filters.sortBy}-${filters.sortDir}`}
                onChange={e => {
                  const [sortBy, sortDir] = e.target.value.split('-');
                  setFilters(prev => ({ ...prev, sortBy, sortDir, page: 0 }));
                }}>
                <option value="listedAt-desc">Newest listed</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
                <option value="viewCount-desc">Most viewed</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Results */}
      <div className="container props-results">
        <div className="results-meta">
          <p className="results-count">
            {isLoading ? 'Searching…' : `${total.toLocaleString()} ${isRent ? 'properties to rent' : 'properties for sale'}${filters.location ? ` in ${filters.location}` : ''}`}
          </p>
        </div>

        {isLoading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : properties.length === 0 ? (
          <div className="no-results">
            <p>No properties found matching your search. Try adjusting your filters.</p>
            <button className="btn btn-outline" onClick={clearAll} style={{ marginTop: '1rem' }}>Clear filters</button>
          </div>
        ) : (
          <div className="prop-grid">
            {properties.map(p => <PropertyCard key={p.id} property={p} />)}
          </div>
        )}

        {totalPages > 1 && (
          <div className="pagination">
            <button className="btn btn-outline btn-sm" disabled={filters.page === 0}
              onClick={() => setFilters(f => ({ ...f, page: f.page - 1 }))}>
              ← Previous
            </button>
            <span className="page-info">Page {filters.page + 1} of {totalPages}</span>
            <button className="btn btn-outline btn-sm" disabled={filters.page >= totalPages - 1}
              onClick={() => setFilters(f => ({ ...f, page: f.page + 1 }))}>
              Next →
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
