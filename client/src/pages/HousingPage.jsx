import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import axios from 'axios';
import PropertyCard from '../components/PropertyCard';
import { Search, SlidersHorizontal, X, Building2 } from 'lucide-react';

const CITIES = ['All', 'Delhi', 'Mumbai', 'Bangalore', 'Hyderabad', 'Chennai', 'Pune', 'Kolkata', 'Jaipur', 'Ahmedabad', 'Chandigarh', 'Lucknow', 'Surat', 'Indore', 'Bhopal'];
const PROPERTY_TYPES = ['Any', 'apartment', 'pg', 'hostel', 'house', 'studio'];
const BEDROOM_OPTIONS = ['Any', '1', '2', '3', '4+'];

// Skeleton Component for Loading State
const SkeletonCard = () => (
  <div className="minimal-glass" style={{ height: 380, overflow: 'hidden' }}>
    <div className="shimmer-pulse" style={{ height: 220, width: '100%' }} />
    <div style={{ padding: '24px' }}>
      <div className="shimmer-pulse" style={{ height: 12, width: '40%', marginBottom: 12, borderRadius: 4 }} />
      <div className="shimmer-pulse" style={{ height: 20, width: '80%', marginBottom: 16, borderRadius: 4 }} />
      <div className="shimmer-pulse" style={{ height: 12, width: '60%', marginBottom: 24, borderRadius: 4 }} />
      <div className="shimmer-pulse" style={{ height: 48, width: '100%', borderRadius: 12 }} />
    </div>
  </div>
);

export default function HousingPage() {
  const [params, setParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const [filters, setFilters] = useState({
    city: params.get('city') || '',
    propertyType: '',
    bedrooms: '',
    maxRent: '',
  });
  const [searchInput, setSearchInput] = useState(params.get('city') || '');

  const fetchProperties = async (f = filters) => {
    setLoading(true);
    // Artificial delay to show skeletons (can be removed for production)
    await new Promise(r => setTimeout(r, 800));
    try {
      const q = new URLSearchParams();
      if (f.city) q.set('city', f.city);
      if (f.propertyType && f.propertyType !== 'Any') q.set('propertyType', f.propertyType);
      if (f.bedrooms && f.bedrooms !== 'Any' && f.bedrooms !== '4+') q.set('bedrooms', f.bedrooms);
      if (f.maxRent) q.set('maxRent', f.maxRent);
      const res = await axios.get(`/api/v1/properties?${q.toString()}`);
      setProperties(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProperties(); }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    const newFilters = { ...filters, city: searchInput };
    setFilters(newFilters);
    fetchProperties(newFilters);
  };

  const applyFilter = (key, val) => {
    const newFilters = { ...filters, [key]: val };
    setFilters(newFilters);
    fetchProperties(newFilters);
  };

  const clearFilters = () => {
    const reset = { city: '', propertyType: '', bedrooms: '', maxRent: '' };
    setFilters(reset);
    setSearchInput('');
    fetchProperties(reset);
  };

  const activeFiltersCount = Object.values(filters).filter(v => v && v !== 'Any').length;

  return (
    <div style={{ minHeight: '100vh', background: '#0a0a0b', color: '#fff' }}>
      
      {/* Search Header Section */}
      <div style={{ padding: '100px 24px 60px', textAlign: 'center', background: 'radial-gradient(circle at 50% 0%, rgba(124, 58, 237, 0.08), transparent)' }}>
        <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)', fontWeight: 800, marginBottom: 16, letterSpacing: -1 }}>
          Explore Student Living
        </h1>
        <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 18, marginBottom: 48 }}>
          Find the perfect room near your campus.
        </p>

        {/* Modern Centered Search Bar */}
        <div style={{ maxWidth: 800, margin: '0 auto' }}>
          <form onSubmit={handleSearch} style={{ display: 'flex', gap: 12, marginBottom: 40 }}>
            <div className="minimal-glass" style={{ flex: 1, display: 'flex', alignItems: 'center', padding: '0 20px', height: 64, boxShadow: '0 20px 50px rgba(0,0,0,0.3)' }}>
              <Search size={22} style={{ color: 'rgba(255,255,255,0.3)', marginRight: 16 }} />
              <input 
                value={searchInput} 
                onChange={e => setSearchInput(e.target.value)}
                placeholder="Search city, area or university..." 
                style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', color: '#fff', fontSize: 16, fontWeight: 500 }}
              />
            </div>
            <button type="submit" className="btn-primary" style={{ height: 64, padding: '0 40px', borderRadius: 16, fontSize: 16, fontWeight: 700 }}>
              Search
            </button>
          </form>

          {/* Quick Filter Controls */}
          <div style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button 
              onClick={() => setShowFilters(!showFilters)}
              style={{ display: 'flex', alignItems: 'center', gap: 10, background: showFilters ? 'rgba(124,58,237,0.1)' : 'rgba(255,255,255,0.05)', border: '1px solid ' + (showFilters ? '#7C3AED' : 'rgba(255,255,255,0.1)'), borderRadius: 12, padding: '12px 24px', color: '#fff', cursor: 'pointer', transition: 'all 0.3s' }}
            >
              <SlidersHorizontal size={18} />
              <span style={{ fontWeight: 600 }}>Adjust Filters</span>
              {activeFiltersCount > 0 && <span style={{ background: '#7C3AED', borderRadius: 8, padding: '2px 8px', fontSize: 12 }}>{activeFiltersCount}</span>}
            </button>
            {activeFiltersCount > 0 && (
              <button onClick={clearFilters} style={{ background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer', fontSize: 14 }}>
               Clear all
              </button>
            )}
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 100px' }}>
        
        {/* Expanded Filters Panel */}
        {showFilters && (
          <div className="minimal-glass" style={{ padding: 32, marginBottom: 48, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 24, animation: 'fadeInUp 0.4s ease' }}>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>Room Type</label>
              <select className="form-input" style={{ background: 'rgba(0,0,0,0.2)', height: 48 }} value={filters.propertyType || 'Any'} onChange={e => applyFilter('propertyType', e.target.value === 'Any' ? '' : e.target.value)}>
                {PROPERTY_TYPES.map(t => <option key={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>Capacity</label>
              <select className="form-input" style={{ background: 'rgba(0,0,0,0.2)', height: 48 }} value={filters.bedrooms || 'Any'} onChange={e => applyFilter('bedrooms', e.target.value === 'Any' ? '' : e.target.value)}>
                {BEDROOM_OPTIONS.map(b => <option key={b}>{b}</option>)}
              </select>
            </div>
            <div>
              <label style={{ fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', marginBottom: 12, display: 'block' }}>Max Budget (₹)</label>
              <input type="number" className="form-input" style={{ background: 'rgba(0,0,0,0.2)', height: 48 }} placeholder="No limit" value={filters.maxRent} onChange={e => applyFilter('maxRent', e.target.value)} />
            </div>
          </div>
        )}

        {/* Results Grid */}
        {loading ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
            {[1, 2, 3, 4, 5, 6].map(i => <SkeletonCard key={i} />)}
          </div>
        ) : properties.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <div style={{ fontSize: 64, marginBottom: 24 }}>🏮</div>
            <h3 style={{ fontSize: 24, fontWeight: 800 }}>No results found</h3>
            <p style={{ color: 'rgba(255,255,255,0.4)', marginTop: 8 }}>Try adjusting your search criteria or the filters.</p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 32 }}>
            {properties.map(p => (
              <PropertyCard key={p._id} property={p} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
