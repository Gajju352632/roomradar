import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import RoommateCard from '../components/RoommateCard';
import { useAuth } from '../context/AuthContext';
import { Search, SlidersHorizontal, X, UserPlus, Phone, Mail } from 'lucide-react';
import toast from 'react-hot-toast';

const CITIES = ['All','Delhi','Mumbai','Bangalore','Hyderabad','Chennai','Pune','Kolkata','Jaipur','Ahmedabad','Chandigarh'];
const GENDERS = ['Any','male','female'];
const FOOD_OPTIONS = ['Any','vegetarian','non-vegetarian','vegan'];

export default function RoommatesPage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [contactPost, setContactPost] = useState(null);
  const { user } = useAuth();
  const navigate = useNavigate();
  const [filters, setFilters] = useState({ city: '', genderPreference: '', foodHabits: '', maxBudget: '' });
  const [searchInput, setSearchInput] = useState('');

  const fetchPosts = async (f = filters) => {
    setLoading(true);
    try {
      const q = new URLSearchParams();
      if (f.city && f.city !== 'All') q.set('city', f.city);
      if (f.genderPreference && f.genderPreference !== 'Any') q.set('genderPreference', f.genderPreference);
      if (f.foodHabits && f.foodHabits !== 'Any') q.set('foodHabits', f.foodHabits);
      if (f.maxBudget) q.set('maxBudget', f.maxBudget);
      const res = await axios.get(`/api/v1/roommates?${q.toString()}`);
      setPosts(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  useEffect(() => { fetchPosts(); }, []);

  const applyFilter = (key, val) => { const f = { ...filters, [key]: val }; setFilters(f); fetchPosts(f); };
  const clearFilters = () => { const r = { city:'',genderPreference:'',foodHabits:'',maxBudget:'' }; setFilters(r); setSearchInput(''); fetchPosts(r); };
  const handleSearch = (e) => { e.preventDefault(); const f = { ...filters, city: searchInput }; setFilters(f); fetchPosts(f); };
  const handleConnect = (post) => {
    if (!user) { toast.error('Please login to connect'); navigate('/auth'); return; }
    setContactPost(post);
  };
  const activeCount = Object.values(filters).filter(v => v && v !== 'Any').length;

  return (
    <div style={{ minHeight: '100vh', padding: '40px 24px', maxWidth: 1200, margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 32, flexWrap: 'wrap', gap: 16 }}>
        <div>
          <h1 className="section-title" style={{ marginBottom: 8 }}>Find Roommates</h1>
          <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 15 }}>{loading ? 'Loading...' : `${posts.length} student${posts.length !== 1 ? 's' : ''} looking for roommates`}</p>
        </div>
        <button className="btn-primary" onClick={() => user ? navigate('/post-roommate') : navigate('/auth')} style={{ display:'flex', alignItems:'center', gap:8, flexShrink:0 }}>
          <UserPlus size={16} style={{ position:'relative', zIndex:1 }} /><span>Post Your Profile</span>
        </button>
      </div>

      <div style={{ display:'flex', gap:12, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
        <form onSubmit={handleSearch} style={{ flex:1, minWidth:260 }}>
          <div className="search-bar">
            <Search size={18} style={{ marginLeft:16, color:'rgba(255,255,255,0.4)', flexShrink:0 }} />
            <input value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="Search by city..." />
            <button type="submit" className="btn-primary" style={{ margin:6, padding:'8px 20px', borderRadius:10, fontSize:14 }}><span>Search</span></button>
          </div>
        </form>
        <button onClick={() => setShowFilters(!showFilters)} style={{ display:'flex', alignItems:'center', gap:8, background: showFilters?'rgba(124,58,237,0.2)':'rgba(255,255,255,0.07)', border:`1.5px solid ${showFilters?'rgba(124,58,237,0.6)':'rgba(255,255,255,0.12)'}`, borderRadius:12, padding:'12px 18px', color:'#fff', cursor:'pointer', fontSize:14, fontWeight:600 }}>
          <SlidersHorizontal size={16} />Filters {activeCount>0 && <span style={{ background:'#7C3AED', borderRadius:'50%', width:18, height:18, fontSize:11, display:'flex', alignItems:'center', justifyContent:'center' }}>{activeCount}</span>}
        </button>
        {activeCount>0 && <button onClick={clearFilters} style={{ display:'flex', alignItems:'center', gap:6, background:'rgba(239,68,68,0.1)', border:'1px solid rgba(239,68,68,0.3)', borderRadius:12, padding:'12px 16px', color:'#f87171', cursor:'pointer', fontSize:14 }}><X size={14}/>Clear</button>}
      </div>

      {showFilters && (
        <div className="glass-card" style={{ padding:24, marginBottom:24, display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(180px,1fr))', gap:20 }}>
          <div><label className="form-label">City</label>
            <select className="form-input" value={filters.city||'All'} onChange={e => applyFilter('city', e.target.value==='All'?'':e.target.value)}>
              {CITIES.map(c=><option key={c}>{c}</option>)}</select></div>
          <div><label className="form-label">Gender</label>
            <select className="form-input" value={filters.genderPreference||'Any'} onChange={e => applyFilter('genderPreference', e.target.value==='Any'?'':e.target.value)}>
              {GENDERS.map(g=><option key={g}>{g.charAt(0).toUpperCase()+g.slice(1)}</option>)}</select></div>
          <div><label className="form-label">Food Habits</label>
            <select className="form-input" value={filters.foodHabits||'Any'} onChange={e => applyFilter('foodHabits', e.target.value==='Any'?'':e.target.value)}>
              {FOOD_OPTIONS.map(f=><option key={f}>{f.charAt(0).toUpperCase()+f.slice(1)}</option>)}</select></div>
          <div><label className="form-label">Max Budget (₹/mo)</label>
            <input className="form-input" type="number" placeholder="e.g. 10000" value={filters.maxBudget} onChange={e => applyFilter('maxBudget', e.target.value)} /></div>
        </div>
      )}

      {loading ? (
        <div style={{ display:'flex', justifyContent:'center', padding:'80px 0' }}><div className="spinner" style={{ width:48, height:48 }} /></div>
      ) : posts.length===0 ? (
        <div style={{ textAlign:'center', padding:'80px 24px' }}>
          <div style={{ fontSize:56, marginBottom:16 }}>🤷</div>
          <h3 style={{ fontSize:20, fontWeight:700, color:'#fff', marginBottom:10 }}>No roommate posts found</h3>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:14, marginBottom:24 }}>Be the first to post!</p>
          <button className="btn-primary" onClick={() => user ? navigate('/post-roommate') : navigate('/auth')}><span>Post Your Profile</span></button>
        </div>
      ) : (
        <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(320px,1fr))', gap:24 }}>
          {posts.map((p,i) => (
            <div key={p._id} style={{ animation:`fadeInUp 0.4s ease ${i*0.06}s both` }}>
              <RoommateCard post={p} onConnect={handleConnect} />
            </div>
          ))}
        </div>
      )}

      {contactPost && (
        <div style={{ position:'fixed', inset:0, background:'rgba(0,0,0,0.75)', backdropFilter:'blur(8px)', display:'flex', alignItems:'center', justifyContent:'center', zIndex:500, padding:24 }} onClick={() => setContactPost(null)}>
          <div className="glass-card" style={{ maxWidth:420, width:'100%', padding:32 }} onClick={e => e.stopPropagation()}>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:24 }}>
              <h3 style={{ fontSize:20, fontWeight:700, color:'#fff' }}>Connect with {contactPost.owner?.name}</h3>
              <button onClick={() => setContactPost(null)} style={{ background:'rgba(255,255,255,0.08)', border:'none', borderRadius:8, padding:8, cursor:'pointer', color:'#fff' }}><X size={18}/></button>
            </div>
            <div style={{ display:'flex', alignItems:'center', gap:14, marginBottom:20, padding:16, background:'rgba(124,58,237,0.1)', borderRadius:14, border:'1px solid rgba(124,58,237,0.25)' }}>
              <div style={{ width:52, height:52, borderRadius:'50%', background:'linear-gradient(135deg,#7C3AED,#3B82F6)', display:'flex', alignItems:'center', justifyContent:'center', fontSize:20, fontWeight:800, flexShrink:0 }}>
                {contactPost.owner?.name?.charAt(0)}
              </div>
              <div>
                <p style={{ fontWeight:700, color:'#fff', fontSize:16 }}>{contactPost.owner?.name}</p>
                {contactPost.owner?.college && <p style={{ color:'rgba(255,255,255,0.45)', fontSize:12 }}>🎓 {contactPost.owner.college}</p>}
                <p style={{ color:'#a78bfa', fontSize:12, marginTop:2 }}>₹{Number(contactPost.budget).toLocaleString('en-IN')}/mo · {contactPost.city}</p>
              </div>
            </div>
            {contactPost.contactEmail && (
              <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px', background:'rgba(255,255,255,0.05)', borderRadius:12, marginBottom:10 }}>
                <Mail size={16} color="#a78bfa" />
                <div><p style={{ fontSize:11, color:'rgba(255,255,255,0.35)', marginBottom:2 }}>Email</p><p style={{ color:'#fff', fontSize:15, fontWeight:600 }}>{contactPost.contactEmail}</p></div>
              </div>
            )}
            {contactPost.contactPhone && (
              <div style={{ display:'flex', alignItems:'center', gap:12, padding:'14px 16px', background:'rgba(255,255,255,0.05)', borderRadius:12 }}>
                <Phone size={16} color="#a78bfa" />
                <div><p style={{ fontSize:11, color:'rgba(255,255,255,0.35)', marginBottom:2 }}>Phone</p><p style={{ color:'#fff', fontSize:15, fontWeight:600 }}>{contactPost.contactPhone}</p></div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
