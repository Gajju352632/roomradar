import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { ArrowRight } from 'lucide-react';

const CITIES = ['Delhi','Mumbai','Bangalore','Hyderabad','Chennai','Pune','Kolkata','Jaipur','Ahmedabad','Chandigarh','Lucknow','Surat','Indore','Bhopal'];
const LIFESTYLE_OPTIONS = ['early-riser','night-owl','non-smoker','pet-friendly','gym-goer','bookworm','music-lover','social'];

export default function PostRoommatePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const [form, setForm] = useState({
    title: '', description: '', city: '', budget: '',
    genderPreference: 'any', foodHabits: 'any',
    lifestyle: [], college: '', contactPhone: '',
  });

  const set = (k, v) => setForm(p => ({ ...p, [k]: typeof v === 'function' ? v(p[k]) : v }));
  const toggleLifestyle = (tag) => set('lifestyle', form.lifestyle.includes(tag) ? form.lifestyle.filter(t => t !== tag) : [...form.lifestyle, tag]);

  if (!user) {
    return (
      <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, padding:24 }}>
        <div style={{ fontSize:56 }}>🔒</div>
        <h2 style={{ fontSize:22, fontWeight:700, color:'#fff' }}>Login Required</h2>
        <p style={{ color:'rgba(255,255,255,0.4)', fontSize:14 }}>Please login to post your roommate profile.</p>
        <button className="btn-primary" onClick={() => navigate('/auth')}><span>Login / Sign Up</span></button>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.city || !form.budget || !form.description) {
      toast.error('Please fill all required fields'); return;
    }
    setLoading(true);
    try {
      await axios.post('/api/v1/roommates', form);
      toast.success('Roommate profile posted! 🎉');
      navigate('/roommates');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to post profile');
    } finally { setLoading(false); }
  };

  return (
    <div style={{ minHeight:'100vh', padding:'40px 24px', maxWidth:680, margin:'0 auto' }}>
      <div style={{ textAlign:'center', marginBottom:36 }}>
        <h1 className="section-title" style={{ marginBottom:8 }}>Post Your Profile</h1>
        <p style={{ color:'rgba(255,255,255,0.45)', fontSize:15 }}>Tell others what you're looking for in a roommate</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="glass-card" style={{ padding:32, display:'flex', flexDirection:'column', gap:20 }}>

          <FormGroup label="Post Title *">
            <input className="form-input" placeholder="e.g. Looking for roommate near IIT Bombay" value={form.title} onChange={e => set('title', e.target.value)} />
          </FormGroup>

          <FormGroup label="About You / Description *">
            <textarea className="form-input" rows={4} placeholder="Describe yourself, your schedule, what you're looking for..." value={form.description} onChange={e => set('description', e.target.value)} style={{ resize:'vertical' }} />
          </FormGroup>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <FormGroup label="City *">
              <select className="form-input" value={form.city} onChange={e => set('city', e.target.value)}>
                <option value="">Select City</option>
                {CITIES.map(c => <option key={c}>{c}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Monthly Budget (₹) *">
              <div style={{ position:'relative' }}>
                <span style={{ position:'absolute', left:14, top:'50%', transform:'translateY(-50%)', color:'#a78bfa', fontWeight:700, fontSize:16 }}>₹</span>
                <input className="form-input" type="number" placeholder="e.g. 8000" value={form.budget} onChange={e => set('budget', e.target.value)} style={{ paddingLeft:34 }} />
              </div>
            </FormGroup>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:16 }}>
            <FormGroup label="Gender Preference">
              <select className="form-input" value={form.genderPreference} onChange={e => set('genderPreference', e.target.value)}>
                <option value="any">Any Gender</option>
                <option value="male">Male Only</option>
                <option value="female">Female Only</option>
              </select>
            </FormGroup>
            <FormGroup label="Food Habits">
              <select className="form-input" value={form.foodHabits} onChange={e => set('foodHabits', e.target.value)}>
                <option value="any">Any</option>
                <option value="vegetarian">Vegetarian</option>
                <option value="non-vegetarian">Non-Vegetarian</option>
                <option value="vegan">Vegan</option>
              </select>
            </FormGroup>
          </div>

          <FormGroup label="College / University">
            <input className="form-input" placeholder="e.g. IIT Delhi, Delhi University" value={form.college} onChange={e => set('college', e.target.value)} />
          </FormGroup>

          <FormGroup label="Contact Phone">
            <input className="form-input" type="tel" placeholder="Your phone number (optional)" value={form.contactPhone} onChange={e => set('contactPhone', e.target.value)} />
          </FormGroup>

          <FormGroup label="Lifestyle Tags">
            <div style={{ display:'flex', flexWrap:'wrap', gap:8, marginTop:4 }}>
              {LIFESTYLE_OPTIONS.map(tag => {
                const selected = form.lifestyle.includes(tag);
                return (
                  <button key={tag} type="button" onClick={() => toggleLifestyle(tag)}
                    style={{ padding:'8px 14px', borderRadius:10, border:`1.5px solid ${selected?'#7C3AED':'rgba(255,255,255,0.12)'}`,
                      background: selected?'rgba(124,58,237,0.2)':'rgba(255,255,255,0.04)',
                      color: selected?'#c4b5fd':'rgba(255,255,255,0.55)', cursor:'pointer', fontSize:13, fontWeight:500, transition:'all 0.2s' }}>
                    {{'early-riser':'🌅','night-owl':'🦉','non-smoker':'🚭','pet-friendly':'🐾','gym-goer':'🏋️','bookworm':'📚','music-lover':'🎵','social':'🎉'}[tag]} {tag.replace('-',' ')}
                  </button>
                );
              })}
            </div>
          </FormGroup>

          <button type="submit" className="btn-primary" disabled={loading} style={{ marginTop:8, display:'flex', alignItems:'center', justifyContent:'center', gap:10, opacity:loading?0.7:1 }}>
            {loading ? (
              <><span className="spinner" style={{ width:16, height:16, borderWidth:2 }} /><span>Posting...</span></>
            ) : (
              <><span>Post Roommate Profile</span><ArrowRight size={16} style={{ position:'relative', zIndex:1 }} /></>
            )}
          </button>
        </div>
      </form>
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
