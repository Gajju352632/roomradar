import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Home, MapPin, ArrowRight } from 'lucide-react';

const CITIES = ['Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune'];
const STATS = [
  { label: 'Verified Listings', value: '15k+' },
  { label: 'Active Students', value: '25k+' },
  { label: 'Partner Colleges', value: '120+' },
  { label: 'Cities Covered', value: '12+' },
];

export default function HomePage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const handleMouseMove = (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 10;
    const y = (e.clientY / window.innerHeight - 0.5) * 10;
    setMousePos({ x, y });
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) navigate(`/housing?city=${encodeURIComponent(searchQuery.trim())}`);
    else navigate('/housing');
  };

  return (
    <div onMouseMove={handleMouseMove} className="hero-realism-bg" style={{ minHeight: '100vh' }}>
      {/* Cinematic Mist & Bokeh Layers */}
      <div className="bokeh-blur" style={{ top: '10%', left: '10%', transform: `translate(${mousePos.x * 3}px, ${mousePos.y * 3}px)` }}></div>
      <div className="bokeh-blur" style={{ bottom: '10%', right: '10%', transform: `translate(${-mousePos.x * 2}px, ${-mousePos.y * 2}px)`, width: 400, height: 400, background: 'radial-gradient(circle, #3B82F6, transparent)' }}></div>
      
      <div className="fog-mist" style={{ top: '-50%', left: '-50%', transform: `translate(${mousePos.x * 2}px, ${mousePos.y * 2}px)` }}></div>
      <div className="fog-mist" style={{ bottom: '-50%', right: '-50%', transform: `translate(${-mousePos.x * 2}px, ${-mousePos.y * 2}px)`, opacity: 0.5 }}></div>

      {/* Main Hero Container */}
      <section style={{ position: 'relative', height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden', padding: '0 24px' }}>
        
        {/* Floating Realism Assets (The "Real-Life" 3D) */}
        <div style={{ position: 'absolute', width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1, transform: `translate(${mousePos.x}px, ${mousePos.y}px)` }}>
          <img 
            src="/hero_3d_realism_assets_1775398579657.png" 
            alt="3D Reality Assets" 
            className="floating-realism"
            style={{ width: '100%', height: '100%', objectFit: 'contain', opacity: 0.9 }} 
          />
          {/* Micro-Glow Field (Orbiting Particles) */}
          <div className="particle" style={{ top: '35%', left: '45%', animation: 'orbit 8s linear infinite' }}></div>
          <div className="particle" style={{ top: '45%', left: '55%', animation: 'orbit 12s linear infinite reverse', width: 6, height: 6, opacity: 0.5 }}></div>
          <div className="particle" style={{ top: '60%', left: '40%', animation: 'orbit 10s linear infinite', width: 3, height: 3 }}></div>
        </div>

        {/* Hero Content (Replicating Image Typography) */}
        <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', maxWidth: 1000 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 10, background: 'rgba(124, 58, 237, 0.15)', border: '1px solid rgba(124, 58, 237, 0.3)', borderRadius: 100, padding: '8px 24px', marginBottom: 28, fontSize: 13, color: '#fff', fontWeight: 600 }}>
             <span style={{ width: 8, height: 8, background: '#7C3AED', borderRadius: '50%', boxShadow: '0 0 15px #7C3AED' }} />
             India's #1 Student Housing Platform
          </div>

          <h1 className="shadow-text-realism" style={{ fontSize: 'clamp(48px, 9vw, 92px)', fontWeight: 900, color: '#fff', lineHeight: 0.9, letterSpacing: '-0.04em', marginBottom: 24 }}>
            Find Your <span style={{ background: 'linear-gradient(to right, #c4b5fd, #fff)', WebkitBackgroundClip: 'text', WebkitTextStroke: '1px transparent', color: 'transparent', display: 'inline-block' }}>Perfect</span> <br />
            <span style={{ color: '#c4b5fd' }}>College</span> Home <br />
            in India
          </h1>

          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: 'clamp(16px, 2.5vw, 20px)', marginBottom: 56, maxWidth: 650, margin: '0 auto 56px', lineHeight: 1.5 }}>
            Discover verified PGs, apartments, and roommates near your college. <br />
            Trusted by 25,000+ students across India.
          </p>

          {/* Luxury Search Dashboard */}
          <div style={{ maxWidth: 840, margin: '0 auto', transform: 'translateZ(50px)' }}>
            <form onSubmit={handleSearch} style={{ display: 'flex', gap: 0, padding: 8, background: 'rgba(255,255,255,0.04)', backdropFilter: 'blur(30px)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 24, boxShadow: 'var(--shadow-soft-depth)' }}>
              <div style={{ display: 'flex', alignItems: 'center', padding: '0 24px', color: 'rgba(255,255,255,0.4)' }}>
                <MapPin size={24} />
              </div>
              <input 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search by city or university (e.g. Bangalore, IIT Delhi)..." 
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 17, padding: '20px 0', fontWeight: 500 }}
              />
              <button type="submit" className="btn-primary" style={{ padding: '0 40px', borderRadius: 16, margin: 4, display: 'flex', alignItems: 'center', gap: 10, fontSize: 16, fontWeight: 700 }}>
                <Search size={20} />
                <span>Search</span>
              </button>
            </form>

            {/* City Pills */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12, flexWrap: 'wrap', marginTop: 32 }}>
              {CITIES.map(city => (
                <button key={city} onClick={() => navigate(`/housing?city=${city}`)} className="glass-pill">
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Real-Life Dashboard Stats */}
      <section style={{ padding: '100px 24px', position: 'relative', zIndex: 10 }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 32 }}>
          {STATS.map(s => (
            <div key={s.label} className="minimal-glass" style={{ padding: '40px', textAlign: 'center', border: '1px solid rgba(255,255,255,0.05)', background: 'rgba(255,255,255,0.02)' }}>
              <div style={{ fontSize: 48, fontWeight: 900, color: '#fff', marginBottom: 8, letterSpacing: -2 }}>{s.value}</div>
              <div style={{ color: 'rgba(255,255,255,0.4)', fontSize: 12, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 3 }}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '140px 24px', textAlign: 'center' }}>
        <div className="minimal-glass shimmer-glass" style={{ maxWidth: 900, margin: '0 auto', padding: '100px 48px', borderRadius: 56, border: '1px solid rgba(124, 58, 237, 0.2)' }}>
          <Home size={64} style={{ color: '#c4b5fd', marginBottom: 32 }} />
          <h2 style={{ fontSize: 48, fontWeight: 900, color: '#fff', marginBottom: 24, letterSpacing: -2 }}>Become a Provider</h2>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 19, marginBottom: 56, maxWidth: 560, margin: '0 auto 56px' }}>
            List your luxury student apartment or PG on India's most advanced 3D platform.
          </p>
          <button onClick={() => navigate('/list-property')} className="btn-primary" style={{ padding: '22px 72px', fontSize: 18, fontWeight: 800, borderRadius: 24 }}>
            <span>Initialize Property</span>
          </button>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ title, desc, emoji, onClick }) {
  return (
    <div 
      onClick={onClick}
      className="soft-glass-luxe shimmer-glass property-card-3d"
      style={{ padding: '56px 48px', cursor: 'pointer', textAlign: 'left', minHeight: 260, borderRadius: 40, border: '1px solid rgba(255,255,255,0.05)' }}
    >
      <div className="float-3d" style={{ fontSize: 64, marginBottom: 32 }}>{emoji}</div>
      <h3 className="float-3d" style={{ fontSize: 28, fontWeight: 900, color: '#fff', marginBottom: 14, letterSpacing: -1 }}>{title}</h3>
      <p className="float-3d" style={{ color: 'rgba(255,255,255,0.35)', fontSize: 17, lineHeight: 1.6, fontWeight: 500 }}>{desc}</p>
    </div>
  );
}
