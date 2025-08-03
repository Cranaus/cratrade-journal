import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import { supabase } from './supabaseClient';
import AddTradeModal from './components/AddTradeModal'; // Bu importu da ekliyoruz

const Dashboard = ({ session }) => {
  const [accounts, setAccounts] = useState([]);
  const [selectedAccount, setSelectedAccount] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    getAccounts();
  }, []);

  const getAccounts = async () => {
    const { data, error } = await supabase.from('accounts').select('*');
    if (error) {
      console.error('Veri çekerken hata:', error);
    } else {
      setAccounts(data);
    }
  };

  const handleCreateAccount = async (name, initial_balance) => {
    const { data, error } = await supabase.from('accounts').insert([{ name, initial_balance, user_id: session.user.id }]).select();
    if (error) alert('Hata: ' + error.message);
    else if (data) setAccounts([...accounts, data[0]]);
  };

  return (
    <div style={{ display: 'flex' }}>
      {/* Artık tam fonksiyonlu Sidebar'a tüm gerekli bilgileri gönderiyoruz */}
      <Sidebar 
        accounts={accounts}
        onSelectAccount={setSelectedAccount}
        selectedAccount={selectedAccount}
        onCreateAccount={handleCreateAccount}
        onLogout={async () => await supabase.auth.signOut()}
      />

      <main style={{ flex: 1, padding: '20px', position: 'relative' }}>
        <h1>Ana Panel</h1>
        {selectedAccount ? `Seçili Hesap: ${selectedAccount.name}` : 'Lütfen işlem yapmak için bir hesap seçin.'}
        <button className="fab" onClick={() => setIsModalOpen(true)}>+</button>
      </main>

      <AddTradeModal 
        isOpen={isModalOpen} 
        onRequestClose={() => setIsModalOpen(false)} 
        selectedAccount={selectedAccount} 
      />
    </div>
  );
};

export default Dashboard;