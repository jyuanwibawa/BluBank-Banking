import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Users, Building2, Bookmark, Search } from 'lucide-react';

export default function TransferScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'sesama' | 'antar'>('sesama');

  const savedAccounts = [
    { name: 'Sarah Putri', account: '1234567890', bank: 'BluBank', favorite: true },
    { name: 'Ahmad Rizki', account: '9876543210', bank: 'BluBank', favorite: true },
    { name: 'Dewi Lestari', account: '5556667777', bank: 'Bank Mandiri', favorite: false },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-slate-500 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-xl font-bold">Transfer</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('sesama')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'sesama'
                ? 'bg-white text-slate-700'
                : 'bg-slate-500 text-slate-100'
            }`}
          >
            Sesama BluBank
          </button>
          <button
            onClick={() => setActiveTab('antar')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'antar'
                ? 'bg-white text-slate-700'
                : 'bg-slate-500 text-slate-100'
            }`}
          >
            Antar Bank
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* New Transfer */}
        <div className="bg-white rounded-2xl shadow-sm mb-6 overflow-hidden">
          <button className="w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors">
            <div className="w-12 h-12 bg-gradient-to-br from-slate-600 to-gray-700 rounded-full flex items-center justify-center">
              <Send className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <p className="font-semibold text-gray-800">Transfer Baru</p>
              <p className="text-sm text-gray-500">Masukkan nomor rekening tujuan</p>
            </div>
          </button>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari nama atau nomor rekening"
              className="w-full pl-12 pr-4 py-3 bg-white rounded-xl border border-gray-200 focus:outline-none focus:border-slate-600"
            />
          </div>
        </div>

        {/* Saved Accounts */}
        <div>
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-slate-600" />
            Daftar Tersimpan
          </h3>
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
            {savedAccounts
              .filter(acc => activeTab === 'sesama' ? acc.bank === 'BluBank' : acc.bank !== 'BluBank')
              .map((account, index) => (
                <button
                  key={index}
                  className="w-full flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                    <Users className="w-6 h-6 text-slate-600" />
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-gray-800">{account.name}</p>
                      {account.favorite && (
                        <span className="text-yellow-500">★</span>
                      )}
                    </div>
                    <p className="text-sm text-gray-500">{account.account}</p>
                    {activeTab === 'antar' && (
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-1">
                        <Building2 className="w-3 h-3" />
                        {account.bank}
                      </p>
                    )}
                  </div>
                </button>
              ))}
          </div>
        </div>

        {activeTab === 'antar' && (
          <div className="mt-4 p-4 bg-slate-50 rounded-xl border border-slate-200">
            <p className="text-sm text-slate-700">
              <span className="font-semibold">BI-FAST:</span> Transfer antar bank real-time dengan biaya lebih murah (Rp 2.500)
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
