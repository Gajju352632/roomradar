import { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Add token to all requests
    const requestInterceptor = axios.interceptors.request.use(config => {
      const token = localStorage.getItem('rr_token');
      if (token) config.headers.Authorization = `Bearer ${token}`;
      return config;
    });

    // Handle session expiry (401)
    const responseInterceptor = axios.interceptors.response.use(
      res => res,
      err => {
        if (err.response?.status === 401) {
          localStorage.removeItem('rr_token');
          setUser(null);
        }
        return Promise.reject(err);
      }
    );

    // Initial check
    const token = localStorage.getItem('rr_token');
    if (token) {
      axios.get('/api/v1/auth/me')
        .then(res => setUser(res.data))
        .catch(() => {
          localStorage.removeItem('rr_token');
          setUser(null);
        })
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
    }

    return () => {
      axios.interceptors.request.eject(requestInterceptor);
      axios.interceptors.response.eject(responseInterceptor);
    };
  }, []);

  const login = async (email, password) => {
    const res = await axios.post('/api/v1/auth/login', { email, password });
    const { token, ...userData } = res.data;
    localStorage.setItem('rr_token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userData);
    return userData;
  };

  const register = async (name, email, password, phone, college) => {
    const res = await axios.post('/api/v1/auth/register', { name, email, password, phone, college });
    const { token, ...userData } = res.data;
    localStorage.setItem('rr_token', token);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    setUser(userData);
    return userData;
  };

  const logout = () => {
    localStorage.removeItem('rr_token');
    delete axios.defaults.headers.common['Authorization'];
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
