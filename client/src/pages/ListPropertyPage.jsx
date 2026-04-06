import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Upload, X, CheckCircle, ArrowRight, ArrowLeft, Home, MapPin } from 'lucide-react';
import MapPicker from '../components/MapPicker';

const CITIES = ['Delhi','Mumbai','Bangalore','Hyderabad','Chennai','Pune','Kolkata','Jaipur','Ahmedabad','Chandigarh','Lucknow','Surat','Indore','Bhopal','Nagpur','Visakhapatnam','Vadodara','Coimbatore','Patna','Bhubaneswar'];
const AMENITIES_LIST = ['WiFi','AC','Furnished','Burner','Gym','Laundry','Security','Water','Power','Gas Stove','Refrigerator','TV'];
const PROPERTY_TYPES = ['apartment','pg','hostel','house','studio'];

export default function ListPropertyPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef();
  const TOTAL_STEPS = 5;

  const [form, setForm] = useState({
    title: '', description: '', city: '', address: '', rent: '',
    bedrooms: 1, bathrooms: 1, roommatesNeeded: 0, availableFrom: '', propertyType: 'apartment',
    amenities: [], images: [],
    location: { lat: 28.6139, lng: 77.2090 }, // Default Delhi
  });

  if (!user) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 16, padding: 24 }}>
        <div style={{ fontSize: 56 }}>🔒</div>
        <h2 style={{ fontSize: 22, fontWeight: 700, color: '#fff' }}>Login Required</h2>
        <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 14 }}>Please login to list a property.</p>
        <button className="btn-primary" onClick={() => navigate('/auth')}><span>Login / Sign Up</span></button>
      </div>
    );
  }

  const set = (k, v) => setForm(p => ({ ...p, [k]: typeof v === 'function' ? v(p[k]) : v }));

  const toggleAmenity = (a) => {
    set('amenities', form.amenities.includes(a)
      ? form.amenities.filter(x => x !== a)
      : [...form.amenities, a]);
  };

  const handleImages = (files) => {
    const arr = Array.from(files);
    arr.slice(0, 10 - form.images.length).forEach(file => {
      const reader = new FileReader();
      reader.onload = e => set('images', prev => [...prev, { preview: e.target.result, file }]);
      reader.readAsDataURL(file);
    });
  };

  const removeImage = (idx) => set('images', form.images.filter((_, i) => i !== idx));

  const handleDrop = (e) => {
    e.preventDefault();
    handleImages(e.dataTransfer.files);
  };

  const validateStep = () => {
    if (step === 1 && (!form.title || !form.city || !form.rent || !form.description)) {
      toast.error('Please fill all required fields'); return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!form.title || !form.city || !form.rent) { toast.error('Please complete all required fields'); return; }
    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'images') {
          v.forEach(img => fd.append('images', img.file));
        } else if (k === 'amenities' || k === 'location') {
          fd.append(k, JSON.stringify(v));
        } else {
          fd.append(k, v);
        }
      });
      await axios.post('/api/v1/properties', fd, { headers: { 'Content-Type': 'multipart/form-data' } });
      toast.success('Property listed successfully! 🎉');
      navigate('/housing');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to list property');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '40px 24px', maxWidth: 720, margin: '0 auto' }}>
      {/* Header */}
      <div style={{ marginBottom: 36, textAlign: 'center' }}>
        <h1 className="section-title" style={{ marginBottom: 8 }}>List Your Property</h1>
        <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>Reach thousands of students looking for housing</p>
      </div>

      {/* Step Indicator */}
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 12, marginBottom: 40 }}>
        {Array.from({ length: TOTAL_STEPS }, (_, i) => (
          <div key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {i > 0 && <div style={{ height: 1, width: 20, background: step > i ? '#7C3AED' : 'rgba(255,255,255,0.1)', transition: 'background 0.3s', marginRight: 8 }} />}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <div style={{ width: 32, height: 32, borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 12, transition: 'all 0.3s',
                background: step > i + 1 ? '#7C3AED' : step === i + 1 ? 'linear-gradient(135deg,#7C3AED,#3B82F6)' : 'rgba(255,255,255,0.08)',
                color: step >= i + 1 ? '#fff' : 'rgba(255,255,255,0.3)',
                border: step === i + 1 ? '2px solid rgba(124,58,237,0.5)' : '2px solid transparent',
                boxShadow: step === i + 1 ? '0 0 15px rgba(124,58,237,0.4)' : 'none' }}>
                {step > i + 1 ? <CheckCircle size={14} /> : i + 1}
              </div>
              <span style={{ fontSize: 11, color: step === i + 1 ? '#c4b5fd' : 'rgba(255,255,255,0.3)', fontWeight: step === i + 1 ? 600 : 400 }}>
                {['Basics', 'Details', 'Amenities', 'Photos', 'Location'][i]}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Form Card */}
      <div className="glass-card" style={{ padding: '36px' }}>
        {/* Step 1: Basics */}
        {step === 1 && (
          <StepSection title="Basic Information" icon="🏠">
            <FormGroup label="Property Title *">
              <input className="form-input" placeholder="e.g. Cozy 2BHK near IIT Delhi" value={form.title} onChange={e => set('title', e.target.value)} />
            </FormGroup>
            <FormGroup label="Description *">
              <textarea className="form-input" rows={4} placeholder="Describe your property, neighbourhood, nearby facilities..." value={form.description} onChange={e => set('description', e.target.value)} style={{ resize: 'vertical' }} />
            </FormGroup>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormGroup label="City *">
                <select className="form-input" value={form.city} onChange={e => set('city', e.target.value)}>
                  <option value="">Select City</option>
                  {CITIES.map(c => <option key={c}>{c}</option>)}
                </select>
              </FormGroup>
              <FormGroup label="Property Type">
                <select className="form-input" value={form.propertyType} onChange={e => set('propertyType', e.target.value)}>
                  {PROPERTY_TYPES.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
                </select>
              </FormGroup>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormGroup label="Building Name">
                <input className="form-input" placeholder="e.g. Silver Heights" value={form.buildingName || ''} onChange={e => set('buildingName', e.target.value)} />
              </FormGroup>
              <FormGroup label="Room / Flat No.">
                <input className="form-input" placeholder="e.g. B-402" value={form.roomNumber || ''} onChange={e => set('roomNumber', e.target.value)} />
              </FormGroup>
            </div>
            <FormGroup label="Full Address">
              <input className="form-input" placeholder="e.g. Hauz Khas Village, South Delhi" value={form.address} onChange={e => set('address', e.target.value)} />
            </FormGroup>
            <FormGroup label="Monthly Rent (₹) *">
              <div style={{ position: 'relative' }}>
                <span style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', color: '#a78bfa', fontWeight: 700, fontSize: 16 }}>₹</span>
                <input className="form-input" type="number" placeholder="e.g. 12000" value={form.rent} onChange={e => set('rent', e.target.value)} style={{ paddingLeft: 36 }} />
              </div>
            </FormGroup>
          </StepSection>
        )}

        {/* Step 2: Details */}
        {step === 2 && (
          <StepSection title="Property Details" icon="📋">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormGroup label="Bedrooms">
                <NumberStepper value={form.bedrooms} min={1} max={10} onChange={v => set('bedrooms', v)} />
              </FormGroup>
              <FormGroup label="Bathrooms">
                <NumberStepper value={form.bathrooms} min={1} max={6} onChange={v => set('bathrooms', v)} />
              </FormGroup>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <FormGroup label="Roommates Needed">
                <NumberStepper value={form.roommatesNeeded} min={0} max={10} onChange={v => set('roommatesNeeded', v)} />
              </FormGroup>
              <FormGroup label="Available From">
                <input className="form-input" type="date" value={form.availableFrom} onChange={e => set('availableFrom', e.target.value)}
                  min={new Date().toISOString().split('T')[0]} />
              </FormGroup>
            </div>
            <div style={{ background: 'rgba(124,58,237,0.1)', border: '1px solid rgba(124,58,237,0.25)', borderRadius: 14, padding: '18px 20px' }}>
              <p style={{ color: '#c4b5fd', fontSize: 13, lineHeight: 1.7 }}>
                💡 <strong>Tip:</strong> Properties with detailed descriptions and photos get 3x more enquiries. Add good photos in the next step!
              </p>
            </div>
          </StepSection>
        )}

        {/* Step 3: Amenities */}
        {step === 3 && (
          <StepSection title="Amenities" icon="✨">
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 20 }}>Select all amenities available at your property</p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 10 }}>
              {AMENITIES_LIST.map(a => {
                const selected = form.amenities.includes(a);
                return (
                  <button key={a} type="button" onClick={() => toggleAmenity(a)}
                    style={{ padding: '12px 16px', borderRadius: 12, border: `1.5px solid ${selected ? '#7C3AED' : 'rgba(255,255,255,0.12)'}`,
                      background: selected ? 'rgba(124,58,237,0.2)' : 'rgba(255,255,255,0.04)',
                      color: selected ? '#c4b5fd' : 'rgba(255,255,255,0.55)', cursor: 'pointer', fontSize: 14, fontWeight: 500, transition: 'all 0.2s', textAlign: 'center' }}>
                    <div style={{ fontSize: 20, marginBottom: 4 }}>
                      {{'WiFi':'📶','AC':'❄️','Furnished':'🛋️','Burner':'🔥','Gym':'🏋️','Laundry':'🧺','Security':'🔒','Water':'💧','Power':'⚡','Gas Stove':'🔥','Refrigerator':'🧊','TV':'📺'}[a]}
                    </div>
                    {a}
                  </button>
                );
              })}
            </div>
            {form.amenities.length > 0 && (
              <div style={{ marginTop: 20, padding: '12px 16px', background: 'rgba(124,58,237,0.1)', borderRadius: 10, fontSize: 13, color: '#a78bfa' }}>
                ✅ {form.amenities.length} amenit{form.amenities.length === 1 ? 'y' : 'ies'} selected
              </div>
            )}
          </StepSection>
        )}

        {/* Step 4: Photos */}
        {step === 4 && (
          <StepSection title="Property Photos" icon="📸">
            <div className="dropzone" onDrop={handleDrop} onDragOver={e => e.preventDefault()} onClick={() => fileInputRef.current.click()} style={{ marginBottom: 20 }}>
              <Upload size={32} color="#7C3AED" style={{ marginBottom: 12 }} />
              <p style={{ color: '#c4b5fd', fontWeight: 600, marginBottom: 6 }}>Drop photos here or click to upload</p>
              <p style={{ color: 'rgba(255,255,255,0.35)', fontSize: 13 }}>Up to 10 images · JPG, PNG, WebP · Max 5MB each</p>
              <input ref={fileInputRef} type="file" multiple accept="image/*" style={{ display: 'none' }} onChange={e => handleImages(e.target.files)} />
            </div>

            {form.images.length > 0 && (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(130px, 1fr))', gap: 12 }}>
                {form.images.map((img, i) => (
                  <div key={i} style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', aspectRatio: '4/3', border: i === 0 ? '2px solid #7C3AED' : '1px solid rgba(255,255,255,0.1)' }}>
                    <img src={img.preview} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    {i === 0 && <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'rgba(124,58,237,0.8)', fontSize: 10, textAlign: 'center', padding: '3px 0', color: '#fff', fontWeight: 600 }}>COVER</div>}
                    <button onClick={e => { e.stopPropagation(); removeImage(i); }}
                      style={{ position: 'absolute', top: 6, right: 6, background: 'rgba(0,0,0,0.6)', border: 'none', borderRadius: '50%', width: 24, height: 24, display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#fff' }}>
                      <X size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </StepSection>
        )}

        {/* Step 5: Location */}
        {step === 5 && (
          <StepSection title="Set Exact Location" icon="📍">
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 20 }}>
              Pin your building on the map so students can find it easily.
            </p>
            <MapPicker 
              selectedCity={form.city} 
              position={form.location} 
              setPosition={(pos) => set('location', { lat: pos.lat, lng: pos.lng })} 
            />
            <div style={{ marginTop: 20, display: 'flex', gap: 16 }}>
              <div className="glass-card" style={{ padding: '12px 16px', flex: 1, border: '1px solid rgba(124,58,237,0.2)' }}>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Latitude</div>
                <div style={{ fontSize: 13, color: '#c4b5fd', fontWeight: 600 }}>{form.location.lat.toFixed(6)}</div>
              </div>
              <div className="glass-card" style={{ padding: '12px 16px', flex: 1, border: '1px solid rgba(124,58,237,0.2)' }}>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', marginBottom: 4 }}>Longitude</div>
                <div style={{ fontSize: 13, color: '#c4b5fd', fontWeight: 600 }}>{form.location.lng.toFixed(6)}</div>
              </div>
            </div>
          </StepSection>
        )}

        {/* Navigation Buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 32, paddingTop: 24, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
          <button onClick={() => setStep(s => Math.max(1, s - 1))} disabled={step === 1}
            style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 12, padding: '12px 20px', color: step === 1 ? 'rgba(255,255,255,0.2)' : '#fff', cursor: step === 1 ? 'not-allowed' : 'pointer', fontSize: 14, fontWeight: 500 }}>
            <ArrowLeft size={16} /> Previous
          </button>

          {step < TOTAL_STEPS ? (
            <button className="btn-primary" onClick={() => { if (validateStep()) setStep(s => s + 1); }} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span>Next Step</span>
              <ArrowRight size={16} style={{ position: 'relative', zIndex: 1 }} />
            </button>
          ) : (
            <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ display: 'flex', alignItems: 'center', gap: 8, opacity: loading ? 0.7 : 1 }}>
              {loading ? (
                <><span className="spinner" style={{ width: 16, height: 16, borderWidth: 2 }} /><span>Publishing...</span></>
              ) : (
                <><span>Publish Property</span><Home size={16} style={{ position: 'relative', zIndex: 1 }} /></>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function StepSection({ title, icon, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 28 }}>
        <span style={{ fontSize: 24 }}>{icon}</span>
        <h2 style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>{title}</h2>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>{children}</div>
    </div>
  );
}

function FormGroup({ label, children }) {
  return (
    <div>
      <label className="form-label">{label}</label>
      {children}
    </div>
  );
}

function NumberStepper({ value, min, max, onChange }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 0, background: 'rgba(255,255,255,0.07)', border: '1.5px solid rgba(255,255,255,0.15)', borderRadius: 12, overflow: 'hidden' }}>
      <button type="button" onClick={() => onChange(Math.max(min, value - 1))}
        style={{ width: 48, height: 48, background: 'transparent', border: 'none', color: value === min ? 'rgba(255,255,255,0.2)' : '#c4b5fd', cursor: value === min ? 'not-allowed' : 'pointer', fontSize: 20, fontWeight: 700 }}>−</button>
      <span style={{ flex: 1, textAlign: 'center', fontWeight: 700, fontSize: 18, color: '#fff' }}>{value}</span>
      <button type="button" onClick={() => onChange(Math.min(max, value + 1))}
        style={{ width: 48, height: 48, background: 'transparent', border: 'none', color: value === max ? 'rgba(255,255,255,0.2)' : '#c4b5fd', cursor: value === max ? 'not-allowed' : 'pointer', fontSize: 20, fontWeight: 700 }}>+</button>
    </div>
  );
}
