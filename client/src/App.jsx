import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import HomePage from './pages/HomePage';
import AuthPage from './pages/AuthPage';
import HousingPage from './pages/HousingPage';
import PropertyDetailPage from './pages/PropertyDetailPage';
import ListPropertyPage from './pages/ListPropertyPage';
import RoommatesPage from './pages/RoommatesPage';
import PostRoommatePage from './pages/PostRoommatePage';
import Chatbox from './components/Chatbox';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: '#1a0938',
              color: '#fff',
              border: '1px solid rgba(124,58,237,0.4)',
              borderRadius: '12px',
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
            },
            success: { iconTheme: { primary: '#7C3AED', secondary: '#fff' } },
          }}
        />
        <Navbar />
        <main>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/housing" element={<HousingPage />} />
            <Route path="/housing/:id" element={<PropertyDetailPage />} />
            <Route path="/list-property" element={<ListPropertyPage />} />
            <Route path="/roommates" element={<RoommatesPage />} />
            <Route path="/post-roommate" element={<PostRoommatePage />} />
            <Route path="*" element={
              <div style={{ minHeight:'80vh', display:'flex', alignItems:'center', justifyContent:'center', flexDirection:'column', gap:16, textAlign:'center', padding:24 }}>
                <div style={{ fontSize:72 }}>🏚️</div>
                <h2 style={{ fontSize:28, fontWeight:800, color:'#fff' }}>404 — Page Not Found</h2>
                <p style={{ color:'rgba(255,255,255,0.4)', fontSize:15 }}>The page you're looking for doesn't exist.</p>
                <a href="/" style={{ textDecoration:'none' }}>
                  <button className="btn-primary" style={{ marginTop:8 }}><span>Go Home</span></button>
                </a>
              </div>
            } />
          </Routes>
        </main>
        <Chatbox />
      </BrowserRouter>
    </AuthProvider>
  );
}
