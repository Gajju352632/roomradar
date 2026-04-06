import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Home, Search, PlusCircle, Users, LogOut, Menu, X, User } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setDropdownOpen(false);
  };

  return (
    <nav className="navbar">
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 64 }}>
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Home size={18} color="#fff" />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, background: 'linear-gradient(135deg, #a78bfa, #60a5fa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            RoomRadar
          </span>
        </Link>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }} className="hidden-mobile">
          <NavLink to="/housing" icon={<Search size={16} />} label="Find Housing" />
          <NavLink to="/roommates" icon={<Users size={16} />} label="Find Roommates" />
          {user && <NavLink to="/list-property" icon={<PlusCircle size={16} />} label="List Property" />}
          {user && <NavLink to="/post-roommate" icon={<PlusCircle size={16} />} label="Post Roommate" />}
        </div>

        {/* Auth */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          {user ? (
            <div style={{ position: 'relative' }}>
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'rgba(124,58,237,0.15)', border: '1px solid rgba(124,58,237,0.4)', borderRadius: 12, padding: '8px 16px', cursor: 'pointer', color: '#fff' }}
              >
                <div style={{ width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg, #7C3AED, #3B82F6)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700 }}>
                  {user.name?.charAt(0).toUpperCase()}
                </div>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{user.name?.split(' ')[0]}</span>
              </button>
              {dropdownOpen && (
                <div style={{ position: 'absolute', top: '110%', right: 0, background: '#1a0938', border: '1px solid rgba(255,255,255,0.12)', borderRadius: 14, padding: 8, minWidth: 180, zIndex: 200, boxShadow: '0 20px 60px rgba(0,0,0,0.5)' }}>
                  <div style={{ padding: '10px 14px', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: 4 }}>
                    <p style={{ fontSize: 14, fontWeight: 600, color: '#fff' }}>{user.name}</p>
                    <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>{user.email}</p>
                  </div>
                  <button onClick={handleLogout} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: 'transparent', border: 'none', color: '#f87171', cursor: 'pointer', borderRadius: 8, fontSize: 14, fontWeight: 500 }}>
                    <LogOut size={15} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              <Link to="/auth" style={{ textDecoration: 'none' }}>
                <button className="btn-outline" style={{ padding: '8px 20px', fontSize: 14 }}><span>Login</span></button>
              </Link>
              <Link to="/auth?tab=signup" style={{ textDecoration: 'none' }}>
                <button className="btn-primary" style={{ padding: '8px 20px', fontSize: 14 }}><span>Sign Up</span></button>
              </Link>
            </>
          )}

          {/* Hamburger */}
          <button onClick={() => setMenuOpen(!menuOpen)} style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.15)', borderRadius: 10, padding: 8, cursor: 'pointer', color: '#fff', display: 'none' }} className="show-mobile">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div style={{ background: '#0f0a1e', borderTop: '1px solid rgba(255,255,255,0.08)', padding: '16px 24px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          <MobileNavLink to="/housing" label="Find Housing" onClick={() => setMenuOpen(false)} />
          <MobileNavLink to="/roommates" label="Find Roommates" onClick={() => setMenuOpen(false)} />
          {user && <MobileNavLink to="/list-property" label="List Property" onClick={() => setMenuOpen(false)} />}
          {user && <MobileNavLink to="/post-roommate" label="Post Roommate" onClick={() => setMenuOpen(false)} />}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}

function NavLink({ to, icon, label }) {
  return (
    <Link to={to} style={{ textDecoration: 'none' }}>
      <button style={{ display: 'flex', alignItems: 'center', gap: 6, background: 'transparent', border: 'none', color: 'rgba(255,255,255,0.7)', cursor: 'pointer', padding: '8px 14px', borderRadius: 10, fontSize: 14, fontWeight: 500, transition: 'all 0.2s' }}
        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#fff'; }}
        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}>
        {icon}{label}
      </button>
    </Link>
  );
}

function MobileNavLink({ to, label, onClick }) {
  return (
    <Link to={to} style={{ textDecoration: 'none' }} onClick={onClick}>
      <div style={{ padding: '12px 16px', borderRadius: 12, color: 'rgba(255,255,255,0.8)', fontSize: 15, fontWeight: 500, background: 'rgba(255,255,255,0.05)' }}>
        {label}
      </div>
    </Link>
  );
}
