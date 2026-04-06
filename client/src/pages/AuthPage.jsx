import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { Mail, Lock, User, Phone, GraduationCap, Eye, EyeOff, ArrowRight } from 'lucide-react';

export default function AuthPage() {
  const [params] = useSearchParams();
  const [tab, setTab] = useState(params.get('tab') === 'signup' ? 'signup' : 'login');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', college: '' });

  useEffect(() => { if (user) navigate('/'); }, [user]);

  const set = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      if (tab === 'login') {
        await login(form.email, form.password);
        toast.success('Welcome back! 🎉');
      } else {
        if (!form.name || !form.email || !form.password) {
          toast.error('Please fill all required fields');
          return;
        }
        await register(form.name, form.email, form.password, form.phone, form.college);
        toast.success('Account created! Welcome to RoomRadar 🏠');
      }
      navigate('/');
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px', background: 'linear-gradient(135deg, #0f0a1e 0%, #1a0938 50%, #0d1b4b 100%)' }}>
      {/* Glow blobs */}
      <div style={{ position: 'fixed', top: '15%', left: '10%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)', pointerEvents: 'none' }} />
      <div style={{ position: 'fixed', bottom: '10%', right: '10%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)', pointerEvents: 'none' }} />

      <div className="glass-card fade-in-up" style={{ width: '100%', maxWidth: 460, padding: '40px' }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px', fontSize: 26 }}>
            🏠
          </div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: '#fff', marginBottom: 8 }}>RoomRadar</h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>Find your perfect college home in India</p>
        </div>

        {/* Tabs */}
        <div style={{ display: 'flex', background: 'rgba(255,255,255,0.05)', borderRadius: 14, padding: 4, marginBottom: 28 }}>
          {['login', 'signup'].map(t => (
            <button key={t} onClick={() => setTab(t)}
              style={{ flex: 1, padding: '10px', borderRadius: 10, border: 'none', cursor: 'pointer', fontSize: 14, fontWeight: 600, transition: 'all 0.3s',
                background: tab === t ? 'linear-gradient(135deg, #7C3AED, #3B82F6)' : 'transparent',
                color: tab === t ? '#fff' : 'rgba(255,255,255,0.5)' }}>
              {t === 'login' ? 'Login' : 'Sign Up'}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {tab === 'signup' && (
            <>
              <InputField icon={<User size={16} />} placeholder="Full Name *" value={form.name} onChange={v => set('name', v)} />
              <InputField icon={<Phone size={16} />} placeholder="Phone Number" value={form.phone} onChange={v => set('phone', v)} type="tel" />
              <InputField icon={<GraduationCap size={16} />} placeholder="College / University" value={form.college} onChange={v => set('college', v)} />
            </>
          )}
          <InputField icon={<Mail size={16} />} placeholder="Email Address *" value={form.email} onChange={v => set('email', v)} type="email" />
          <div style={{ position: 'relative' }}>
            <InputField icon={<Lock size={16} />} placeholder="Password *" value={form.password} onChange={v => set('password', v)} type={showPass ? 'text' : 'password'} />
            <button type="button" onClick={() => setShowPass(!showPass)}
              style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.4)', cursor: 'pointer' }}>
              {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>

          <button type="submit" className="btn-primary" disabled={loading}
            style={{ marginTop: 8, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, opacity: loading ? 0.7 : 1 }}>
            {loading ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
                {tab === 'login' ? 'Logging in...' : 'Creating account...'}
              </span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: 8, position: 'relative', zIndex: 1 }}>
                {tab === 'login' ? 'Login to RoomRadar' : 'Create Account'}
                <ArrowRight size={16} />
              </span>
            )}
          </button>
        </form>

        <p style={{ textAlign: 'center', marginTop: 24, fontSize: 13, color: 'rgba(255,255,255,0.4)' }}>
          {tab === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setTab(tab === 'login' ? 'signup' : 'login')}
            style={{ background: 'transparent', border: 'none', color: '#a78bfa', cursor: 'pointer', fontWeight: 600, fontSize: 13 }}>
            {tab === 'login' ? 'Sign Up' : 'Login'}
          </button>
        </p>
      </div>
    </div>
  );
}

function InputField({ icon, placeholder, value, onChange, type = 'text' }) {
  return (
    <div style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.35)', pointerEvents: 'none' }}>{icon}</div>
      <input className="form-input" type={type} placeholder={placeholder} value={value}
        onChange={e => onChange(e.target.value)} style={{ paddingLeft: 44 }} autoComplete="off" />
    </div>
  );
}
