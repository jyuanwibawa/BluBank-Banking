import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  ArrowUpRight, 
  ArrowDownLeft, 
  Download, 
  Calendar,
  Filter,
  TrendingUp,
  TrendingDown,
  Wallet,
  Search,
  FileText
} from 'lucide-react';

export default function MutationScreen() {
  const navigate = useNavigate();
  const [selectedPeriod, setSelectedPeriod] = useState('7days');
  const [searchQuery, setSearchQuery] = useState('');

  const transactions = [
    { 
      id: 1,
      type: 'in', 
      category: 'Transfer Masuk',
      name: 'Ahmad Rizki', 
      account: '9876543210',
      amount: 2500000, 
      date: '2026-02-07',
      time: '14:30',
      balance: 15750000
    },
    { 
      id: 2,
      type: 'out', 
      category: 'Transfer Keluar',
      name: 'Sarah Putri', 
      account: '1234567890',
      amount: 500000, 
      date: '2026-02-06',
      time: '09:15',
      balance: 13250000
    },
    { 
      id: 3,
      type: 'out', 
      category: 'Pembayaran',
      name: 'PLN Listrik', 
      account: '521234567890',
      amount: 350000, 
      date: '2026-02-05',
      time: '16:45',
      balance: 13750000
    },
    { 
      id: 4,
      type: 'out', 
      category: 'Top Up E-Wallet',
      name: 'GoPay', 
      account: '08123456789',
      amount: 200000, 
      date: '2026-02-04',
      time: '11:20',
      balance: 14100000
    },
    { 
      id: 5,
      type: 'in', 
      category: 'Transfer Masuk',
      name: 'Perusahaan PT. XYZ', 
      account: '5556667777',
      amount: 5000000, 
      date: '2026-02-01',
      time: '08:00',
      balance: 14300000
    },
    { 
      id: 6,
      type: 'out', 
      category: 'Pembelian',
      name: 'Pulsa Telkomsel', 
      account: '08123456789',
      amount: 50000, 
      date: '2026-01-31',
      time: '19:30',
      balance: 9300000
    },
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  // Calculate summary
  const totalIncome = transactions
    .filter(t => t.type === 'in')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const totalExpense = transactions
    .filter(t => t.type === 'out')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Modern Header */}
      <div className="bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 px-6 pt-12 pb-8 relative overflow-hidden">
        {/* Background Decorations */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-slate-500 rounded-full opacity-20 blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-gray-400 rounded-full opacity-20 blur-3xl"></div>
        </div>

        {/* Header Content */}
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <button
              onClick={() => navigate('/home')}
              className="w-11 h-11 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center hover:bg-white/20 transition-all border border-white/20"
            >
              <ArrowLeft className="w-5 h-5 text-white" />
            </button>
            <div className="flex-1">
              <h1 className="text-white text-2xl font-bold">Mutasi Rekening</h1>
              <p className="text-slate-100 text-sm">Riwayat transaksi Anda</p>
            </div>
          </div>

          {/* Account Info Card */}
          <div className="bg-white/10 backdrop-blur-md rounded-3xl p-5 border border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
                <Wallet className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-white/70 text-xs font-medium">Nomor Rekening</p>
                <p className="text-white text-lg font-bold">1234 5678 90</p>
              </div>
            </div>
            <div className="h-px bg-white/20 mb-4"></div>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingUp className="w-4 h-4 text-green-300" />
                  <p className="text-white/70 text-xs">Total Masuk</p>
                </div>
                <p className="text-white font-bold text-base">{formatCurrency(totalIncome)}</p>
              </div>
              <div className="bg-white/10 rounded-2xl p-3 backdrop-blur-sm">
                <div className="flex items-center gap-2 mb-1">
                  <TrendingDown className="w-4 h-4 text-red-300" />
                  <p className="text-white/70 text-xs">Total Keluar</p>
                </div>
                <p className="text-white font-bold text-base">{formatCurrency(totalExpense)}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 py-6">
        {/* Search Bar */}
        <div className="mb-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Cari transaksi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3.5 bg-white rounded-2xl border border-gray-200 focus:border-slate-500 focus:ring-2 focus:ring-slate-100 outline-none transition-all text-sm font-medium"
            />
          </div>
        </div>

        {/* Period Filter */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
          {[
            { value: '7days', label: '7 Hari', icon: Calendar },
            { value: '30days', label: '30 Hari', icon: Calendar },
            { value: '3months', label: '3 Bulan', icon: Calendar },
            { value: 'custom', label: 'Custom', icon: Filter },
          ].map((period) => (
            <button
              key={period.value}
              onClick={() => setSelectedPeriod(period.value)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl font-semibold whitespace-nowrap transition-all shadow-sm ${
                selectedPeriod === period.value
                  ? 'bg-gradient-to-r from-slate-600 to-gray-700 text-white shadow-lg scale-105'
                  : 'bg-white text-gray-700 border border-gray-200 hover:border-slate-300'
              }`}
            >
              <period.icon className="w-4 h-4" />
              {period.label}
            </button>
          ))}
        </div>

        {/* Download Button */}
        <button className="w-full bg-white border-2 border-slate-600 text-slate-600 rounded-2xl py-3.5 font-bold mb-6 flex items-center justify-center gap-2 hover:bg-slate-50 transition-all shadow-lg hover:shadow-xl active:scale-95">
          <Download className="w-5 h-5" />
          Download E-Statement (PDF)
        </button>

        {/* Transactions List */}
        <div className="space-y-4">
          {transactions.map((transaction) => (
            <div key={transaction.id} className="bg-white rounded-2xl shadow-sm overflow-hidden">
              <div className="p-4">
                <div className="flex items-start gap-4 mb-3">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    transaction.type === 'in' ? 'bg-green-100' : 'bg-red-100'
                  }`}>
                    {transaction.type === 'in' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-600" />
                    ) : (
                      <ArrowUpRight className="w-5 h-5 text-red-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-semibold text-gray-800">{transaction.category}</p>
                      <p className={`font-bold ${
                        transaction.type === 'in' ? 'text-green-600' : 'text-red-600'
                      }`}>
                        {transaction.type === 'in' ? '+' : '-'} {formatCurrency(transaction.amount)}
                      </p>
                    </div>
                    <p className="text-sm text-gray-600">{transaction.name}</p>
                    <p className="text-xs text-gray-500">{transaction.account}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-gray-400">
                      <Calendar className="w-3 h-3" />
                      <span>{formatDate(transaction.date)} • {transaction.time}</span>
                    </div>
                  </div>
                </div>
                <div className="pt-3 border-t border-gray-100">
                  <div className="flex justify-between items-center">
                    <p className="text-xs text-gray-500">Saldo Akhir</p>
                    <p className="text-sm font-semibold text-gray-800">{formatCurrency(transaction.balance)}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Spacer */}
        <div className="h-6"></div>
      </div>

      {/* Hide scrollbar for period filter */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
