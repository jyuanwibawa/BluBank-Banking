import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Download, Upload, Copy, Check } from 'lucide-react';

export default function CardlessScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'withdraw' | 'deposit'>('withdraw');
  const [copied, setCopied] = useState(false);

  const cardlessCode = '789456';
  const expiryTime = '15:30';

  const handleCopy = () => {
    navigator.clipboard.writeText(cardlessCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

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
          <h1 className="text-white text-xl font-bold">Cardless</h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('withdraw')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'withdraw'
                ? 'bg-white text-slate-700'
                : 'bg-slate-500 text-slate-100'
            }`}
          >
            Tarik Tunai
          </button>
          <button
            onClick={() => setActiveTab('deposit')}
            className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
              activeTab === 'deposit'
                ? 'bg-white text-slate-700'
                : 'bg-slate-500 text-slate-100'
            }`}
          >
            Setor Tunai
          </button>
        </div>
      </div>

      <div className="px-6 py-6">
        {activeTab === 'withdraw' ? (
          <>
            {/* Withdraw Form */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4">Buat Kode Tarik Tunai</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Jumlah Penarikan
                </label>
                <div className="relative">
                  <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                    Rp
                  </span>
                  <input
                    type="text"
                    placeholder="0"
                    className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl focus:outline-none focus:border-slate-600"
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">Minimal Rp 50.000 - Maksimal Rp 5.000.000</p>
              </div>

              <button className="w-full bg-gradient-to-r from-slate-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-slate-700 hover:to-gray-800 transition-colors">
                Buat Kode
              </button>
            </div>

            {/* Active Code */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">Kode Aktif</h3>
                  <p className="text-sm text-gray-500">Berlaku hingga {expiryTime}</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full">
                  Aktif
                </span>
              </div>

              <div className="bg-slate-50 rounded-xl p-6 mb-4 border border-slate-200">
                <p className="text-sm text-gray-600 mb-2 text-center">Kode Penarikan</p>
                <div className="flex items-center justify-center gap-2 mb-4">
                  <p className="text-4xl font-bold text-slate-600 tracking-widest">{cardlessCode}</p>
                  <button
                    onClick={handleCopy}
                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                  >
                    {copied ? (
                      <Check className="w-5 h-5 text-green-600" />
                    ) : (
                      <Copy className="w-5 h-5 text-slate-600" />
                    )}
                  </button>
                </div>
                <p className="text-center font-semibold text-gray-800">Rp 1.000.000</p>
              </div>

              <button className="w-full bg-red-50 text-red-600 py-3 rounded-xl font-semibold hover:bg-red-100 transition-colors">
                Batalkan Kode
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Deposit Form */}
            <div className="bg-white rounded-2xl shadow-sm p-6 mb-6">
              <h3 className="font-bold text-gray-800 mb-4">Buat Kode Setor Tunai</h3>
              
              <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Nomor Rekening Tujuan
                </label>
                <input
                  type="text"
                  value="1234567890"
                  disabled
                  className="w-full px-4 py-3 border border-gray-200 rounded-xl bg-gray-50 text-gray-600"
                />
              </div>

              <button className="w-full bg-gradient-to-r from-slate-600 to-gray-700 text-white py-3 rounded-xl font-semibold hover:from-slate-700 hover:to-gray-800 transition-colors">
                Buat Kode Setor
              </button>
            </div>
          </>
        )}

        {/* Instructions */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <h4 className="font-semibold text-slate-700 mb-2">Cara Menggunakan:</h4>
          <ol className="text-sm text-slate-600 space-y-1 list-decimal list-inside">
            <li>Datang ke ATM BluBank terdekat</li>
            <li>Pilih menu "Cardless"</li>
            <li>Masukkan kode yang telah dibuat</li>
            <li>Masukkan PIN transaksi Anda</li>
            <li>Ambil uang tunai Anda</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
