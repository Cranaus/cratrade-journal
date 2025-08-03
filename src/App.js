import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { supabase } from './supabaseClient';
import Login from './Login';
import Register from './Register';
import Dashboard from './Dashboard';
import Modal from 'react-modal';
import './App.css';

Modal.setAppElement('#root');
function App() {
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Oturum durumunu al ve yüklenme durumunu bitir
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setLoading(false);
    });

    // Oturum durumundaki değişiklikleri dinle
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
    });

    return () => subscription.unsubscribe();
  }, []);

  // Veriler yüklenirken boş bir sayfa göster, bu sayfa titremesini engeller
  if (loading) {
    return <div>Yükleniyor...</div>;
  }

  return (
    <BrowserRouter>
      <Routes>
        {/* Giriş yapmamışsa /login adresine yönlendir */}
        <Route path="/login" element={!session ? <Login /> : <Navigate to="/" />} />

        {/* Giriş yapmamışsa /register adresine yönlendir */}
        <Route path="/register" element={!session ? <Register /> : <Navigate to="/" />} />

        {/* Ana sayfa. Giriş yapmamışsa /login'e atar, yapmışsa Dashboard'u gösterir */}
        <Route path="/" element={session ? <Dashboard session={session} /> : <Navigate to="/login" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;