import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, TrendingUp, Shield, Award, Users } from 'lucide-react';
import SearchBar from '../components/SearchBar';
import PropertyCard from '../components/PropertyCard';
import { useFeaturedProperties, useStats, useFeaturedAgents } from '../hooks/useQueries';
import './HomePage.css';

const WHY_ITEMS = [
  { icon: <TrendingUp size={22}/>, title: 'Largest UK portal', desc: 'More properties listed than any other UK portal.' },
  { icon: <Shield size={22}/>,     title: 'Trusted & secure',  desc: 'Every agent is vetted and verified before listing.' },
  { icon: <Award size={22}/>,      title: 'Award-winning',     desc: 'Voted best property portal 5 years running.' },
  { icon: <Users size={22}/>,      title: '50M+ monthly visits',desc: 'The UK\'s most visited property website.' },
];

const POPULAR_AREAS = [
  { name: 'London',     img: '/assets/areas/london.jpg',     query: 'London' },
  { name: 'Manchester', img: '/assets/areas/manchester.jpg', query: 'Manchester' },
  { name: 'Birmingham', img: '/assets/areas/birmingham.jpg', query: 'Birmingham' },
  { name: 'Edinburgh',  img: '/assets/areas/edinburgh.jpg',  query: 'Edinburgh' },
  { name: 'Bristol',    img: '/assets/areas/bristol.jpg',    query: 'Bristol' },
  { name: 'Leeds',      img: '/assets/areas/leeds.jpg',      query: 'Leeds' },
];

export default function HomePage() {
  const { data: featured = [],  isLoading: propsLoading } = useFeaturedProperties();
  const { data: stats }                                   = useStats();
  const { data: agents = [] }                             = useFeaturedAgents();

  return (
    <div className="home-page">

      {/* ─── Hero ────────────────────────────────────────────────── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-overlay" />
        <div className="container hero-content">
          <h1 className="hero-heading">
            Find your <span className="hero-highlight">perfect home</span>
          </h1>
          <p className="hero-sub">
            Search thousands of properties for sale and to rent across the UK
          </p>
          <div className="hero-search">
            <SearchBar />
          </div>

          {stats && (
            <div className="hero-stats">
              <div className="hero-stat">
                <strong>{Number(stats.totalForSale).toLocaleString()}+</strong>
                <span>homes for sale</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>{Number(stats.totalToRent).toLocaleString()}+</strong>
                <span>homes to rent</span>
              </div>
              <div className="hero-stat-divider" />
              <div className="hero-stat">
                <strong>{Number(stats.totalAgents).toLocaleString()}+</strong>
                <span>local agents</span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ─── Quick links ─────────────────────────────────────────── */}
      <section className="quick-links-strip">
        <div className="container quick-links-inner">
          <Link to="/properties?listingType=FOR_SALE" className="quick-link">
            <span className="quick-link-icon">🏡</span>
            <div><strong>Buy a home</strong><p>Browse properties for sale</p></div>
            <ArrowRight size={18} />
          </Link>
          <Link to="/properties?listingType=TO_RENT" className="quick-link">
            <span className="quick-link-icon">🔑</span>
            <div><strong>Rent a home</strong><p>Find your next rental</p></div>
            <ArrowRight size={18} />
          </Link>
          <Link to="/properties?listingType=FOR_SALE&newBuild=true" className="quick-link">
            <span className="quick-link-icon">🏗️</span>
            <div><strong>New homes</strong><p>Brand new developments</p></div>
            <ArrowRight size={18} />
          </Link>
          <Link to="/agents" className="quick-link">
            <span className="quick-link-icon">👥</span>
            <div><strong>Find an agent</strong><p>Local estate agents near you</p></div>
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      {/* ─── Featured for sale ───────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label-text">Handpicked</p>
              <h2>Featured properties for sale</h2>
            </div>
            <Link to="/properties?listingType=FOR_SALE" className="btn btn-outline">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {propsLoading ? (
            <div className="loading-wrap"><div className="spinner" /></div>
          ) : (
            <div className="prop-grid">
              {featured.filter(p => p.listingType === 'FOR_SALE').slice(0, 3).map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Featured to rent ────────────────────────────────────── */}
      <section className="section section-alt">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label-text">Latest rentals</p>
              <h2>Featured properties to rent</h2>
            </div>
            <Link to="/properties?listingType=TO_RENT" className="btn btn-outline">
              View all <ArrowRight size={15} />
            </Link>
          </div>
          {propsLoading ? (
            <div className="loading-wrap"><div className="spinner" /></div>
          ) : (
            <div className="prop-grid">
              {featured.filter(p => p.listingType === 'TO_RENT').slice(0, 3).map(p => (
                <PropertyCard key={p.id} property={p} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ─── Popular areas ───────────────────────────────────────── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <div>
              <p className="label-text">Explore</p>
              <h2>Popular areas</h2>
            </div>
          </div>
          <div className="areas-grid">
            {POPULAR_AREAS.map(area => (
              <Link key={area.name} to={`/properties?location=${area.query}`} className="area-card">
                <div className="area-img" style={{ backgroundImage: `url(${area.img})` }} />
                <div className="area-overlay" />
                <span className="area-name">{area.name}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Why PropView ────────────────────────────────────────── */}
      <section className="section section-green">
        <div className="container">
          <div className="section-header centered">
            <p className="label-text" style={{ color: 'rgba(255,255,255,0.7)' }}>Why choose us</p>
            <h2 style={{ color: 'white' }}>The UK's most trusted property portal</h2>
          </div>
          <div className="why-grid">
            {WHY_ITEMS.map((item, i) => (
              <div key={i} className="why-card">
                <div className="why-icon">{item.icon}</div>
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Featured agents ─────────────────────────────────────── */}
      {agents.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-header">
              <div>
                <p className="label-text">Trusted professionals</p>
                <h2>Featured estate agents</h2>
              </div>
              <Link to="/agents" className="btn btn-outline">See all agents <ArrowRight size={15} /></Link>
            </div>
            <div className="agents-strip">
              {agents.map(agent => (
                <Link key={agent.id} to={`/agents/${agent.slug}`} className="agent-chip card">
                  <div className="agent-chip-logo">
                    {agent.logoUrl
                      ? <img src={agent.logoUrl} alt={agent.name} />
                      : <span className="agent-initials">{agent.name.slice(0,2)}</span>
                    }
                  </div>
                  <div className="agent-chip-info">
                    <strong>{agent.name}</strong>
                    <span>{agent.town}</span>
                  </div>
                  {agent.averageRating && (
                    <div className="agent-chip-rating">
                      ⭐ {agent.averageRating}
                    </div>
                  )}
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ─── CTA Banner ──────────────────────────────────────────── */}
      <section className="cta-banner">
        <div className="container cta-inner">
          <div>
            <h2>Selling or letting your property?</h2>
            <p>Connect with top-rated local agents and get your property seen by millions.</p>
          </div>
          <div className="cta-actions">
            <Link to="/contact" className="btn btn-green btn-lg">List your property</Link>
            <Link to="/agents" className="btn btn-white btn-lg">Find an agent</Link>
          </div>
        </div>
      </section>

    </div>
  );
}
