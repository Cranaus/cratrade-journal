import React, { useState } from 'react';

const Sidebar = ({ accounts, onSelectAccount, selectedAccount, onCreateAccount, onLogout }) => {
    const [name, setName] = useState('');
    const [balance, setBalance] = useState('');
  
    const handleSubmit = (e) => {
      e.preventDefault();
      if (!name || !balance) return;
      onCreateAccount(name, parseFloat(balance));
      setName('');
      setBalance('');
    };
  
    return (
      <div style={{ width: '250px', borderRight: '1px solid #ccc', padding: '20px', height: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: '#f8f9fa' }}>
        <h3>Hesaplar</h3>
        <ul style={{ listStyle: 'none', padding: 0 }}>
          {accounts.map(account => (
            <li 
              key={account.id} 
              onClick={() => onSelectAccount(account)}
              style={{ 
                padding: '10px', 
                cursor: 'pointer', 
                borderRadius: '4px',
                backgroundColor: selectedAccount?.id === account.id ? '#007bff' : 'transparent',
                color: selectedAccount?.id === account.id ? 'white' : 'black'
              }}
            >
              {account.name} (${account.initial_balance})
            </li>
          ))}
        </ul>
        <hr />
        <h4>Yeni Hesap Ekle</h4>
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Hesap Adı" value={name} onChange={e => setName(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
          <input type="number" placeholder="Başlangıç Bakiyesi" value={balance} onChange={e => setBalance(e.target.value)} style={{ width: '100%', marginBottom: '10px', padding: '8px', boxSizing: 'border-box' }} />
          <button type="submit" style={{ width: '100%' }}>Oluştur</button>
        </form>
        <button onClick={onLogout} style={{ marginTop: 'auto', padding: '10px', backgroundColor: '#6c757d', color: 'white', border: 'none' }}>Çıkış Yap</button>
      </div>
    );
  };

  export default Sidebar;