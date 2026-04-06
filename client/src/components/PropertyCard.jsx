import { useNavigate } from 'react-router-dom';
import { MapPin, BedDouble, Bath, Wifi, ArrowRight, Wind, Utensils, WashingMachine } from 'lucide-react';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=600&q=80';

const AMENITY_ICONS = {
  WiFi: <Wifi size={14} />,
  AC: <Wind size={14} />,
  Food: <Utensils size={14} />,
  Laundry: <WashingMachine size={14} />,
};

export default function PropertyCard({ property }) {
  const navigate = useNavigate();
  const imgSrc = property.images?.[0] || FALLBACK_IMAGE;

  return (
    <div 
      className="minimal-glass card-lift-3d" 
      onClick={() => navigate(`/housing/${property._id}`)} 
      style={{ cursor: 'pointer', overflow: 'hidden', height: '100%', display: 'flex', flexDirection: 'column' }}
    >
      {/* Image Container */}
      <div style={{ position: 'relative', height: 220, overflow: 'hidden', borderRadius: '16px 16px 0 0' }}>
        <img
          src={imgSrc}
          alt={property.title}
          style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }}
          loading="lazy"
        />
        {/* Top-Right Price Badge */}
        <div style={{ position: 'absolute', top: 16, right: 16, background: 'rgba(124, 58, 237, 0.9)', backdropFilter: 'blur(10px)', borderRadius: 12, padding: '8px 16px', color: '#fff', fontWeight: 800, fontSize: 15, boxShadow: '0 8px 20px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)' }}>
          ₹{Number(property.rent).toLocaleString('en-IN')}<span style={{ fontSize: 11, fontWeight: 400, opacity: 0.8 }}> / mo</span>
        </div>
      </div>

      {/* Content Section */}
      <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
          <div>
            <span style={{ fontSize: 11, fontWeight: 700, color: '#7C3AED', textTransform: 'uppercase', letterSpacing: 1, display: 'block', marginBottom: 4 }}>
              {property.propertyType || 'Apartment'} • near campus
            </span>
            <h3 style={{ fontSize: 18, fontWeight: 700, color: '#fff', lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
              {property.title}
            </h3>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 20, color: 'rgba(255,255,255,0.5)', fontSize: 13 }}>
          <MapPin size={14} style={{ color: '#7C3AED' }} />
          <span>{property.city}</span>
        </div>

        {/* Space Stats & Amenities */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.7)', fontSize: 13, fontWeight: 600 }}>
            <BedDouble size={16} /> {property.bedrooms}
          </div>
          <div style={{ height: 12, width: 1, background: 'rgba(255,255,255,0.1)' }}></div>
          <div style={{ display: 'flex', gap: 10 }}>
            {property.amenities?.slice(0, 3).map(a => (
              <span key={a} style={{ color: 'rgba(255,255,255,0.4)' }} title={a}>
                {AMENITY_ICONS[a] || '✅'}
              </span>
            ))}
          </div>
        </div>

        {/* Action Button */}
        <button 
          className="btn-primary" 
          style={{ width: '100%', marginTop: 'auto', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)', height: 48, borderRadius: 12, transition: 'all 0.3s' }}
          onMouseEnter={e => { e.currentTarget.style.background = '#7C3AED'; e.currentTarget.style.borderColor = '#7C3AED'; }}
          onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
        >
          <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, fontWeight: 700 }}>
            View Details <ArrowRight size={16} />
          </span>
        </button>
      </div>
    </div>
  );
}

function SpecBadge({ icon, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'rgba(255,255,255,0.6)', fontSize: 13, background: 'rgba(255,255,255,0.06)', padding: '4px 10px', borderRadius: 8 }}>
      <span style={{ color: '#a78bfa' }}>{icon}</span>
      {label}
    </div>
  );
}
