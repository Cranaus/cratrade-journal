import React, { useState } from 'react';
import { supabase } from './supabaseClient'; // Supabase bağlantımızı içeri aktarıyoruz
import { Link } from 'react-router-dom';

const Register = () => {
  // Kullanıcının forma girdiği verileri tutmak için state'ler oluşturuyoruz
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');

  // Form gönderildiğinde çalışacak fonksiyon
  const handleRegister = async (e) => {
    e.preventDefault(); // Sayfanın yeniden yüklenmesini engeller

    try {
      // Supabase'in signUp fonksiyonunu çağırıyoruz
      const { data, error } = await supabase.auth.signUp({
        email: email,
        password: password,
        options: {
          // Kullanıcı adını 'users' tablosuna eklemek için metadata olarak gönderiyoruz
          data: {
            username: username,
          }
        }
      });

      if (error) {
        // Bir hata olursa, kullanıcıyı bilgilendir
        alert('Hata: ' + error.message);
      } else {
        // Başarılı olursa, kullanıcıyı bilgilendir
        // Not: Supabase varsayılan olarak e-posta onayı ister.
        alert('Kayıt başarılı! Lütfen e-posta adresinize gelen onay linkine tıklayın.');
      }
    } catch (error) {
      alert('Beklenmedik bir hata oluştu: ' + error.message);
    }
  };

  return (
    <div style={{ maxWidth: '400px', margin: '50px auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Kayıt Ol</h2>
      <form onSubmit={handleRegister}>
        <div style={{ marginBottom: '15px' }}>
          <label>Kullanıcı Adı:</label>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Şifre:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
          />
           <small>En az 6 karakter, 1 büyük, 1 küçük harf, 1 rakam içermelidir.</small>
        </div>
        <button type="submit" style={{ width: '100%', padding: '10px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }}>
          Kayıt Ol
        </button>
      </form>
      <p style={{ textAlign: 'center', marginTop: '20px' }}>
  Zaten bir hesabınız var mı? <Link to="/login">Giriş Yapın</Link>
</p>
    </div>
  );
};

export default Register;