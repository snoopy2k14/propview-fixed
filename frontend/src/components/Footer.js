import React from 'react';
import { Link } from 'react-router-dom';
import { Search, Mail, Phone, MapPin } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <div className="logo-icon"><Search size={16} strokeWidth={2.5} /></div>
            <span className="logo-text">PropView</span>
          </div>
          <p className="footer-desc">The UK's trusted property portal for buying, selling and renting homes.</p>
          <div className="footer-contact-info">
            <span><MapPin size={13} /> London, United Kingdom</span>
            <span><Phone size={13} /> 0800 000 0000</span>
            <span><Mail size={13} /> hello@propview.com</span>
          </div>
        </div>

        <div className="footer-col">
          <h4>Buy</h4>
          <Link to="/properties?listingType=FOR_SALE">Property for sale</Link>
          <Link to="/properties?listingType=FOR_SALE&newBuild=true">New homes</Link>
          <Link to="/properties?listingType=FOR_SALE&propertyType=LAND">Land for sale</Link>
          <Link to="/properties?listingType=FOR_SALE&sharedOwnership=true">Shared ownership</Link>
        </div>

        <div className="footer-col">
          <h4>Rent</h4>
          <Link to="/properties?listingType=TO_RENT">Property to rent</Link>
          <Link to="/properties?listingType=TO_RENT&studentFriendly=true">Student accommodation</Link>
          <Link to="/properties?listingType=TO_RENT&billsIncluded=true">Bills included</Link>
          <Link to="/properties?listingType=TO_RENT&petsAllowed=true">Pets allowed</Link>
        </div>

        <div className="footer-col">
          <h4>Tools</h4>
          <Link to="/agents">Find an agent</Link>
          <Link to="/saved">Saved properties</Link>
          <Link to="/contact">List your property</Link>
          <Link to="/about">About PropView</Link>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} PropView. All rights reserved.</span>
          <div className="footer-legal">
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms of Use</Link>
            <Link to="/cookies">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
