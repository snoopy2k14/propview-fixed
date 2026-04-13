import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Heart, Search } from 'lucide-react';
import './Navbar.css';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        {/* Logo */}
        <Link to="/" className="navbar-logo">
          <div className="logo-icon">
            <Search size={18} strokeWidth={2.5} />
          </div>
          <span className="logo-text">PropView</span>
        </Link>

        {/* Desktop links */}
        <ul className="navbar-links">
          <li className="nav-dropdown">
            <button className="nav-btn">Buy</button>
            <div className="dropdown-menu">
              <Link to="/properties?listingType=FOR_SALE">Property for sale</Link>
              <Link to="/properties?listingType=FOR_SALE&newBuild=true">New homes</Link>
              <Link to="/properties?listingType=FOR_SALE&propertyType=LAND">Land for sale</Link>
            </div>
          </li>
          <li className="nav-dropdown">
            <button className="nav-btn">Rent</button>
            <div className="dropdown-menu">
              <Link to="/properties?listingType=TO_RENT">Property to rent</Link>
              <Link to="/properties?listingType=TO_RENT&studentFriendly=true">Student accommodation</Link>
            </div>
          </li>
          <li><NavLink to="/agents" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Find Agent</NavLink></li>
          <li><NavLink to="/about" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About</NavLink></li>
          <li><NavLink to="/contact" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Contact</NavLink></li>
        </ul>

        {/* Actions */}
        <div className="navbar-actions">
          <Link to="/saved" className="btn btn-ghost btn-sm saved-btn">
            <Heart size={16} /> Saved
          </Link>
          <Link to="/contact" className="btn btn-green btn-sm">List your property</Link>
          <button className="burger" onClick={() => setOpen(!open)}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile */}
      <div className={`mobile-menu ${open ? 'open' : ''}`}>
        <Link to="/properties?listingType=FOR_SALE" className="mobile-link">Property for sale</Link>
        <Link to="/properties?listingType=TO_RENT" className="mobile-link">Property to rent</Link>
        <Link to="/properties?listingType=FOR_SALE&newBuild=true" className="mobile-link">New homes</Link>
        <Link to="/agents" className="mobile-link">Find agent</Link>
        <Link to="/saved" className="mobile-link">Saved properties</Link>
        <Link to="/about" className="mobile-link">About</Link>
        <Link to="/contact" className="mobile-link">Contact</Link>
      </div>
    </nav>
  );
}
