import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Star, ArrowRight } from 'lucide-react';
import { useAgents, useDocumentTitle } from '../hooks/useQueries';

export default function AgentsPage() {
  useDocumentTitle('Find Estate Agents');
  const { data: agents = [], isLoading } = useAgents();
  const [search, setSearch] = useState('');

  const filtered = agents.filter(a =>
    !search ||
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.town?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <div className="page-hero-sm">
        <div className="container">
          <p className="label-text" style={{ color: 'rgba(255,255,255,0.7)' }}>Directory</p>
          <h1>Find an estate agent</h1>
          <p className="hero-sub-sm">Compare local agents and find the right partner for buying, selling or renting.</p>
          <input
            className="form-input agent-search-input"
            placeholder="Search by agent name or town…"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="container section">
        {isLoading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : (
          <div className="agents-grid">
            {filtered.map(agent => (
              <Link key={agent.id} to={`/agents/${agent.slug}`} className="agent-card-full card">
                <div className="agent-card-logo-area">
                  {agent.logoUrl
                    ? <img src={agent.logoUrl} alt={agent.name} />
                    : <span className="agent-lg-initial">{agent.name.slice(0, 2)}</span>
                  }
                </div>
                <div className="agent-card-body">
                  <div className="agent-card-meta">
                    {agent.featured && <span className="badge badge-green">Featured</span>}
                    <span className="badge badge-grey">{agent.type?.replace('_', ' ')}</span>
                  </div>
                  <h3 className="agent-name">{agent.name}</h3>
                  <p className="agent-location"><MapPin size={13} /> {agent.town}</p>
                  {agent.averageRating && (
                    <div className="agent-rating">
                      <Star size={14} fill="currentColor" /> {agent.averageRating}
                      <span>({agent.totalReviews?.toLocaleString()} reviews)</span>
                    </div>
                  )}
                  {agent.description && (
                    <p className="agent-desc">{agent.description.slice(0, 100)}…</p>
                  )}
                  <div className="agent-areas">
                    {agent.areasCovered?.slice(0, 3).map(a => (
                      <span key={a} className="area-pill">{a}</span>
                    ))}
                  </div>
                </div>
                <div className="agent-card-cta">
                  <span>View agent</span><ArrowRight size={16} />
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>

      <style>{`
        .page-hero-sm { background: var(--green); color: white; padding: 3rem 0; }
        .page-hero-sm h1 { color: white; margin: 0.5rem 0; }
        .hero-sub-sm { color: rgba(255,255,255,0.8); margin: 0.5rem 0 1.5rem; font-size:0.95rem; }
        .agent-search-input { max-width: 480px; background: white; }
        .agents-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(340px, 1fr)); gap: 1.5rem; }
        .agent-card-full { display: flex; flex-direction: column; text-decoration: none; color: var(--grey-800); padding: 0; }
        .agent-card-logo-area { height: 100px; background: var(--grey-100); display: flex; align-items: center; justify-content: center; border-bottom: 1px solid var(--grey-200); padding: 1rem; }
        .agent-card-logo-area img { max-height: 60px; max-width: 160px; object-fit: contain; }
        .agent-lg-initial { font-size: 2rem; font-weight: 700; color: var(--green); }
        .agent-card-body { padding: 1.25rem; flex: 1; display: flex; flex-direction: column; gap: 0.5rem; }
        .agent-card-meta { display: flex; gap: 0.4rem; }
        .agent-name { font-size: 1.1rem; font-weight: 700; }
        .agent-location { display: flex; align-items: center; gap: 0.3rem; font-size: 0.82rem; color: var(--grey-600); }
        .agent-rating { display: flex; align-items: center; gap: 0.35rem; font-size: 0.82rem; color: #F5A623; font-weight: 600; }
        .agent-rating span { color: var(--grey-400); font-weight: 400; }
        .agent-desc { font-size: 0.82rem; color: var(--grey-600); line-height: 1.5; }
        .agent-areas { display: flex; flex-wrap: wrap; gap: 0.4rem; margin-top: auto; }
        .area-pill { padding: 0.2rem 0.6rem; background: var(--green-light); color: var(--green); font-size: 0.7rem; border-radius: 20px; }
        .agent-card-cta { display: flex; align-items: center; justify-content: space-between; padding: 0.85rem 1.25rem; border-top: 1px solid var(--grey-200); font-size: 0.8rem; font-weight: 600; color: var(--green); }
      `}</style>
    </div>
  );
}
