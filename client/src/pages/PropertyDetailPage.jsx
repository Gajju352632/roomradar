import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { MapPin, BedDouble, Bath, Calendar, Phone, Mail, ArrowLeft, ChevronLeft, ChevronRight, User, X, Trash2 } from 'lucide-react';
import MapDisplay from '../components/MapDisplay';

const AMENITY_ICONS = { WiFi: '📶', AC: '❄️', Furnished: '🛋️', Parking: '🅿️', Gym: '🏋️', Laundry: '🧺', Security: '🔒', Water: '💧', Power: '⚡', 'Gas Stove': '🔥', Refrigerator: '🧊', TV: '📺' };
const FALLBACK = 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80';

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [imgIndex, setImgIndex] = useState(0);
  const [showContact, setShowContact] = useState(false);

  useEffect(() => {
    axios.get(`/api/v1/properties/${id}`)
      .then(r => setProperty(r.data))
      .catch(() => navigate('/housing'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div style={{ display: 'flex', justifyContent: 'center', padding: '100px 0' }}>
      <div className="spinner" style={{ width: 56, height: 56 }} />
    </div>
  );
  if (!property) return null;

  const images = property.images?.length ? property.images : [FALLBACK];
  const prev = () => setImgIndex(i => (i - 1 + images.length) % images.length);
  const next = () => setImgIndex(i => (i + 1) % images.length);

  const formattedDate = property.availableFrom
    ? new Date(property.availableFrom).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
    : 'Available Now';

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this property view? This action cannot be undone.")) {
      try {
        await axios.delete(`/api/v1/properties/${id}`);
        toast.success("Property deleted successfully");
        navigate('/housing');
      } catch (err) {
        toast.error("Failed to delete property");
      }
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '32px 24px', maxWidth: 1100, margin: '0 auto' }}>
      {/* Back */}
      <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '10px 18px', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', marginBottom: 28, fontSize: 14, fontWeight: 500 }}>
        <ArrowLeft size={16} /> Back to Listings
      </button>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: 32, alignItems: 'start' }} className="detail-grid">
        {/* Left */}
        <div>
          {/* Image Carousel */}
          <div style={{ position: 'relative', borderRadius: 20, overflow: 'hidden', marginBottom: 28, height: 420, background: '#1a0938' }}>
            <img src={images[imgIndex]} alt={property.title}
              style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'opacity 0.3s' }}
              onError={e => { e.currentTarget.src = FALLBACK; }} />
            {images.length > 1 && (
              <>
                <button onClick={prev} style={arrowBtn('left')}><ChevronLeft size={22} /></button>
                <button onClick={next} style={arrowBtn('right')}><ChevronRight size={22} /></button>
                <div style={{ position: 'absolute', bottom: 16, left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: 6 }}>
                  {images.map((_, i) => (
                    <div key={i} onClick={() => setImgIndex(i)} style={{ width: i === imgIndex ? 24 : 8, height: 8, borderRadius: 4, background: i === imgIndex ? '#fff' : 'rgba(255,255,255,0.4)', cursor: 'pointer', transition: 'all 0.3s' }} />
                  ))}
                </div>
              </>
            )}
            <div style={{ position: 'absolute', top: 16, left: 16, background: 'linear-gradient(135deg,#7C3AED,#3B82F6)', borderRadius: 8, padding: '5px 12px', fontSize: 12, fontWeight: 700, color: '#fff' }}>
              {property.propertyType?.toUpperCase()}
            </div>
          </div>

          {/* Thumbnail strip */}
          {images.length > 1 && (
            <div style={{ display: 'flex', gap: 10, marginBottom: 28, overflowX: 'auto', paddingBottom: 4 }}>
              {images.map((img, i) => (
                <img key={i} src={img} alt="" onClick={() => setImgIndex(i)}
                  style={{ width: 80, height: 60, objectFit: 'cover', borderRadius: 10, cursor: 'pointer', border: i === imgIndex ? '2px solid #7C3AED' : '2px solid transparent', transition: 'all 0.2s', opacity: i === imgIndex ? 1 : 0.6, flexShrink: 0 }}
                  onError={e => { e.currentTarget.src = FALLBACK; }} />
              ))}
            </div>
          )}

          {/* Title & Location */}
          <h1 style={{ fontSize: 28, fontWeight: 800, color: '#fff', marginBottom: 10, lineHeight: 1.2 }}>{property.title}</h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', columnGap: 16, rowGap: 8, color: '#a78bfa', fontSize: 15, marginBottom: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={16} />
              {property.buildingName && <span>{property.buildingName}, </span>}
              {property.roomNumber && <span style={{ fontWeight: 600 }}>{property.roomNumber}, </span>}
              {property.address ? `${property.address}, ` : ''}{property.city}
            </div>
          </div>

          {/* Specs Row */}
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginBottom: 28 }}>
            <SpecChip icon={<BedDouble size={16} />} label={`${property.bedrooms} Bedroom${property.bedrooms > 1 ? 's' : ''}`} />
            <SpecChip icon={<Bath size={16} />} label={`${property.bathrooms} Bathroom${property.bathrooms > 1 ? 's' : ''}`} />
            <SpecChip icon={<Calendar size={16} />} label={formattedDate} />
          </div>

          {/* Description */}
          <div className="glass-card" style={{ padding: 28, marginBottom: 24 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 14 }}>About this property</h2>
            <p style={{ color: 'rgba(255,255,255,0.65)', lineHeight: 1.8, fontSize: 15, whiteSpace: 'pre-wrap' }}>{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities?.length > 0 && (
            <div className="glass-card" style={{ padding: 28, marginBottom: 24 }}>
              <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 18 }}>Amenities</h2>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                {property.amenities.map(a => (
                  <span key={a} className="amenity-tag" style={{ fontSize: 14, padding: '8px 16px' }}>
                    {AMENITY_ICONS[a] || '✅'} {a}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Map Location */}
          <div className="glass-card" style={{ padding: 28 }}>
            <h2 style={{ fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 18 }}>Location</h2>
            <MapDisplay position={property.location} title={property.title} />
          </div>
        </div>

        {/* Right Sidebar */}
        <div style={{ position: 'sticky', top: 80 }}>
          <div className="glass-card" style={{ padding: 28, marginBottom: 16 }}>
            <div style={{ marginBottom: 20 }}>
              <span style={{ fontSize: 34, fontWeight: 900, color: '#fff' }}>₹{Number(property.rent).toLocaleString('en-IN')}</span>
              <span style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14 }}> / month</span>
            </div>

            <div style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 20, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
                <div style={{ width: 44, height: 44, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, fontWeight: 800 }}>
                  {property.owner?.name?.charAt(0) || <User size={18} />}
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: '#fff' }}>{property.owner?.name}</p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)' }}>{property.owner?.college || 'Property Owner'}</p>
                </div>
              </div>
            </div>

            <button className="btn-primary" style={{ width: '100%', marginBottom: 12 }} onClick={() => { if (!user) { navigate('/auth'); return; } setShowContact(true); }}>
              <span>Contact Owner</span>
            </button>
            {user && user._id === property.owner?._id && (
              <button 
                onClick={handleDelete} 
                style={{ width: '100%', background: 'rgba(239, 68, 68, 0.1)', border: '1px solid rgba(239, 68, 68, 0.3)', color: '#ef4444', borderRadius: 12, padding: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, cursor: 'pointer', fontWeight: 600, transition: 'all 0.2s', marginBottom: 12 }}
                onMouseEnter={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.2)' }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'rgba(239, 68, 68, 0.1)' }}
              >
                <Trash2 size={16} /> Delete Property
              </button>
            )}
            {!user && <p style={{ textAlign: 'center', fontSize: 12, color: 'rgba(255,255,255,0.35)', marginTop: 8 }}>Login to see contact details</p>}
          </div>

          {/* Quick Info */}
          <div className="glass-card" style={{ padding: 20 }}>
            <h3 style={{ fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.6)', marginBottom: 14, textTransform: 'uppercase', letterSpacing: 1 }}>Quick Info</h3>
            <InfoRow label="Type" value={property.propertyType?.charAt(0).toUpperCase() + property.propertyType?.slice(1)} />
            <InfoRow label="Bedrooms" value={property.bedrooms} />
            <InfoRow label="Bathrooms" value={property.bathrooms} />
            {property.roommatesNeeded > 0 && <InfoRow label="Roommates Needed" value={property.roommatesNeeded} />}
            <InfoRow label="Available" value={formattedDate} />
            <InfoRow label="City" value={property.city} last />
          </div>
        </div>
      </div>

      {/* Contact Modal */}
      {showContact && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(8px)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 500, padding: 24 }} onClick={() => setShowContact(false)}>
          <div className="glass-card" style={{ maxWidth: 420, width: '100%', padding: 32 }} onClick={e => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>Owner Contact</h3>
              <button onClick={() => setShowContact(false)} style={{ background: 'rgba(255,255,255,0.08)', border: 'none', borderRadius: 8, padding: 8, cursor: 'pointer', color: '#fff' }}><X size={18} /></button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 24 }}>
              <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#7C3AED,#3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, fontWeight: 800 }}>
                {property.owner?.name?.charAt(0)}
              </div>
              <div>
                <p style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{property.owner?.name}</p>
                {property.owner?.college && <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>🎓 {property.owner.college}</p>}
              </div>
            </div>
            <ContactDetail icon={<Mail size={16} />} label="Email" value={property.owner?.email} />
            {property.owner?.phone && <ContactDetail icon={<Phone size={16} />} label="Phone" value={property.owner?.phone} />}
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .detail-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}

const arrowBtn = (side) => ({
  position: 'absolute', [side]: 14, top: '50%', transform: 'translateY(-50%)',
  background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(8px)', border: 'none',
  borderRadius: '50%', width: 44, height: 44, display: 'flex', alignItems: 'center', justifyContent: 'center',
  color: '#fff', cursor: 'pointer', zIndex: 10,
});

function SpecChip({ icon, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.3)', borderRadius: 10, padding: '8px 16px', color: '#c4b5fd', fontSize: 14 }}>
      {icon} {label}
    </div>
  );
}

function InfoRow({ label, value, last }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: last ? 'none' : '1px solid rgba(255,255,255,0.06)' }}>
      <span style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>{label}</span>
      <span style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{value}</span>
    </div>
  );
}

function ContactDetail({ icon, label, value }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12, background: 'rgba(255,255,255,0.05)', borderRadius: 12, padding: '14px 16px', marginBottom: 10 }}>
      <span style={{ color: '#a78bfa' }}>{icon}</span>
      <div>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.4)', marginBottom: 2 }}>{label}</p>
        <p style={{ fontSize: 15, color: '#fff', fontWeight: 600 }}>{value}</p>
      </div>
    </div>
  );
}
