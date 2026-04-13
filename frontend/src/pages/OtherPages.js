import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { Heart, MapPin, Phone, Mail, Clock } from 'lucide-react';
import { toast } from 'react-toastify';
import { savedApi, propertyApi, enquiryApi } from '../utils/api';
import { getSessionId } from '../utils/session';
import PropertyCard from '../components/PropertyCard';

// ─────────────────────────────────────────────────────────────────────────────
// SavedPage
// ─────────────────────────────────────────────────────────────────────────────
export function SavedPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const items = await savedApi.getAll(getSessionId());
        const props = await Promise.all(
          items.map(i => propertyApi.getById(i.propertyId).catch(() => null))
        );
        setProperties(props.filter(Boolean));
      } catch (e) {
        console.error(e);
      }
      setLoading(false);
    })();
  }, []);

  const handleRemove = async (propertyId) => {
    await savedApi.toggle(getSessionId(), propertyId);
    setProperties(prev => prev.filter(p => p.id !== propertyId));
  };

  return (
    <div style={{ paddingTop: 'var(--nav-h)', minHeight: '70vh' }}>
      <div style={{ background: 'var(--green)', color: 'white', padding: '2.5rem 0' }}>
        <div className="container">
          <h1 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <Heart size={28} /> Saved properties
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', marginTop: '0.5rem' }}>
            {properties.length} saved {properties.length === 1 ? 'property' : 'properties'}
          </p>
        </div>
      </div>
      <div className="container section">
        {loading ? (
          <div className="loading-wrap"><div className="spinner" /></div>
        ) : properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--grey-600)' }}>
            <Heart size={48} style={{ margin: '0 auto 1rem', opacity: 0.3 }} />
            <h3>No saved properties yet</h3>
            <p style={{ marginTop: '0.5rem' }}>Click the heart icon on any property to save it here.</p>
            <Link to="/properties" className="btn btn-green" style={{ marginTop: '1.5rem', display: 'inline-flex' }}>
              Browse properties
            </Link>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px,1fr))', gap: '1.5rem' }}>
            {properties.map(p => (
              <PropertyCard
                key={p.id}
                property={p}
                onSaveToggle={() => handleRemove(p.id)}
                savedIds={[p.id]}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// ContactPage
// ─────────────────────────────────────────────────────────────────────────────
export function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await enquiryApi.submit({ ...data, type: 'GENERAL', source: 'contact_page' });
      setDone(true);
      toast.success('Message sent!');
    } catch {
      toast.error('Failed to send. Please try again.');
    }
    setLoading(false);
  };

  const contacts = [
    { icon: <MapPin size={18} />, label: 'Address', val: '1 PropView House, London, EC1A 1BB' },
    { icon: <Phone size={18} />,  label: 'Phone',   val: '0800 000 0000', href: 'tel:08000000000' },
    { icon: <Mail size={18} />,   label: 'Email',   val: 'hello@propview.com', href: 'mailto:hello@propview.com' },
    { icon: <Clock size={18} />,  label: 'Hours',   val: 'Mon–Fri 9am–6pm, Sat 10am–4pm' },
  ];

  return (
    <div style={{ paddingTop: 'var(--nav-h)' }}>
      <div style={{ background: 'var(--green)', color: 'white', padding: '3rem 0' }}>
        <div className="container">
          <p className="label-text" style={{ color: 'rgba(255,255,255,0.7)' }}>Get in touch</p>
          <h1 style={{ color: 'white', marginTop: '0.4rem' }}>Contact PropView</h1>
        </div>
      </div>

      <div className="container section">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '4rem', alignItems: 'start' }}>
          <div>
            <h2 style={{ marginBottom: '1.5rem' }}>Our details</h2>
            {contacts.map((item, i) => (
              <div key={i} style={{ display:'flex', gap:'1rem', alignItems:'flex-start', marginBottom:'1.25rem' }}>
                <div style={{ width:42, height:42, background:'var(--green-light)', borderRadius:8, display:'flex', alignItems:'center', justifyContent:'center', color:'var(--green)', flexShrink:0 }}>
                  {item.icon}
                </div>
                <div>
                  <p style={{ fontSize:'0.7rem', fontWeight:700, textTransform:'uppercase', letterSpacing:'0.1em', color:'var(--grey-400)', marginBottom:'0.25rem' }}>{item.label}</p>
                  {item.href
                    ? <a href={item.href} style={{ color:'var(--green)', fontWeight:500, fontSize:'0.9rem' }}>{item.val}</a>
                    : <p style={{ fontSize:'0.9rem', color:'var(--grey-800)' }}>{item.val}</p>
                  }
                </div>
              </div>
            ))}
          </div>

          <div className="card" style={{ padding:'2rem' }}>
            <h3 style={{ marginBottom:'1.5rem' }}>Send us a message</h3>
            {done ? (
              <div style={{ textAlign:'center', padding:'2rem', color:'var(--green)' }}>
                <p style={{ fontSize:'1.1rem', fontWeight:600 }}>✓ Message received</p>
                <p style={{ color:'var(--grey-600)', marginTop:'0.5rem', fontSize:'0.9rem' }}>
                  We'll get back to you within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} style={{ display:'flex', flexDirection:'column', gap:'1rem' }}>
                <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:'1rem' }}>
                  <div className="form-group">
                    <label className="form-label">First name *</label>
                    <input className="form-input" {...register('firstName', { required: true })} />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Last name *</label>
                    <input className="form-input" {...register('lastName', { required: true })} />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Email *</label>
                  <input className="form-input" type="email" {...register('email', { required: true })} />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input className="form-input" {...register('phone')} />
                </div>
                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea className="form-textarea" rows={5} {...register('message')} />
                </div>
                <button type="submit" className="btn btn-green btn-lg" disabled={loading} style={{ justifyContent:'center' }}>
                  {loading ? 'Sending…' : 'Send message'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────────────────────
// NotFoundPage
// ─────────────────────────────────────────────────────────────────────────────
export function NotFoundPage() {
  return (
    <div style={{ paddingTop:'var(--nav-h)', minHeight:'70vh', display:'flex', alignItems:'center', justifyContent:'center', textAlign:'center' }}>
      <div>
        <p style={{ fontSize:'7rem', fontWeight:800, color:'var(--grey-200)', lineHeight:1 }}>404</p>
        <h2 style={{ marginTop:'1rem' }}>Page not found</h2>
        <p style={{ color:'var(--grey-600)', marginTop:'0.5rem', marginBottom:'1.5rem' }}>
          The page you're looking for doesn't exist.
        </p>
        <div style={{ display:'flex', gap:'1rem', justifyContent:'center' }}>
          <Link to="/" className="btn btn-green">Go home</Link>
          <Link to="/properties" className="btn btn-outline">Browse properties</Link>
        </div>
      </div>
    </div>
  );
}
