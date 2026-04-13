export function formatPrice(price, qualifier) {
  if (!price) return 'POA';
  const formatted = new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(price);
  const labels = {
    OFFERS_OVER: 'Offers over', GUIDE_PRICE: 'Guide price', FIXED_PRICE: '',
    FROM: 'From', POA: 'POA', OFFERS_IN_EXCESS_OF: 'OIEO'
  };
  const prefix = qualifier && labels[qualifier] ? labels[qualifier] + ' ' : '';
  return prefix + formatted;
}

export function formatRent(pcm, ppw) {
  const m = pcm ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(pcm) : null;
  const w = ppw ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: 'GBP', maximumFractionDigits: 0 }).format(ppw) : null;
  if (m && w) return `${m} pcm (${w} pw)`;
  if (m) return `${m} pcm`;
  return 'POA';
}

export function formatArea(sqFt, sqM) {
  if (sqFt && sqM) return `${sqFt.toLocaleString()} sq ft / ${sqM.toLocaleString()} sq m`;
  if (sqFt) return `${sqFt.toLocaleString()} sq ft`;
  if (sqM) return `${sqM.toLocaleString()} sq m`;
  return null;
}

export function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}

export function timeAgo(dateStr) {
  if (!dateStr) return '';
  const diff = Date.now() - new Date(dateStr).getTime();
  const days = Math.floor(diff / 86400000);
  if (days === 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} week${Math.floor(days / 7) > 1 ? 's' : ''} ago`;
  return `${Math.floor(days / 30)} month${Math.floor(days / 30) > 1 ? 's' : ''} ago`;
}

export function bedroomLabel(min, max, type) {
  if (type === 'STUDIO') return 'Studio';
  if (!min && min !== 0) return '';
  if (min === 0) return 'Studio';
  if (max && max !== min) return `${min}–${max} bed`;
  return `${min} bed`;
}

export function propTypeLabel(type) {
  const map = {
    DETACHED:'Detached house', SEMI_DETACHED:'Semi-detached house', TERRACED:'Terraced house',
    FLAT:'Flat', BUNGALOW:'Bungalow', STUDIO:'Studio flat', COTTAGE:'Cottage',
    MAISONETTE:'Maisonette', LAND:'Land', COMMERCIAL:'Commercial', FARM:'Farm', PARK_HOME:'Park home'
  };
  return map[type] || type;
}

export function listingLabel(type) {
  return type === 'TO_RENT' ? 'To Rent' : 'For Sale';
}
