import { StrictMode, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import AuthForm from './components/AuthForm.jsx';
import { clearToken, getToken, saveToken } from './session.js';
import './index.css';

function Root() {
  const [token, setToken] = useState(getToken);

  useEffect(() => {
    const expire = () => setToken(null);
    window.addEventListener('session-expired', expire);
    return () => window.removeEventListener('session-expired', expire);
  }, []);

  if (!token) return <AuthForm onLogin={(next) => { saveToken(next); setToken(next); }} />;
  return <App onLogout={() => { clearToken(); setToken(null); }} />;
}

createRoot(document.getElementById('root')).render(<StrictMode><Root /></StrictMode>);
