import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Phone, Wallet, ShoppingBag, Zap, DollarSign, CreditCard, Smartphone } from 'lucide-react';

export default function WalletTopUpScreen() {
  const navigate = useNavigate();
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [amount, setAmount] = useState('');

  const wallets = [
    { 
      id: 'gopay', 
      name: 'GoPay', 
      icon: Wallet,
      color: 'from-green-500 to-green-600',
      bgColor: 'bg-green-50',
      borderColor: 'border-green-500',
      textColor: 'text-green-600',
      iconColor: 'text-green-600'
    },
    { 
      id: 'ovo', 
      name: 'OVO', 
      icon: DollarSign,
      color: 'from-purple-500 to-purple-600',
      bgColor: 'bg-purple-50',
      borderColor: 'border-purple-500',
      textColor: 'text-purple-600',
      iconColor: 'text-purple-600'
    },
    { 
      id: 'shopeepay', 
      name: 'ShopeePay', 
      icon: ShoppingBag,
      color: 'from-orange-500 to-orange-600',
      bgColor: 'bg-orange-50',
      borderColor: 'border-orange-500',
      textColor: 'text-orange-600',
      iconColor: 'text-orange-600'
    },
    { 
      id: 'dana', 
      name: 'DANA', 
      icon: Zap,
      color: 'from-slate-500 to-gray-600',
      bgColor: 'bg-slate-50',
      borderColor: 'border-slate-500',
      textColor: 'text-slate-600',
      iconColor: 'text-slate-600'
    },
    { 
      id: 'linkaja', 
      name: 'LinkAja', 
      icon: CreditCard,
      color: 'from-red-500 to-red-600',
      bgColor: 'bg-red-50',
      borderColor: 'border-red-500',
      textColor: 'text-red-600',
      iconColor: 'text-red-600'
    },
  ];

  const quickAmounts = [
    { value: 50000, label: '50K' },
    { value: 100000, label: '100K' },
    { value: 200000, label: '200K' },
    { value: 500000, label: '500K' },
    { value: 1000000, label: '1JT' },
    { value: 2000000, label: '2JT' },
  ];

  const formatCurrency = (value: string) => {
    const number = value.replace(/\D/g, '');
    return new Intl.NumberFormat('id-ID').format(parseInt(number) || 0);
  };

  const handleAmountChange = (value: string) => {
    const number = value.replace(/\D/g, '');
    setAmount(number);
  };

  const handlePhoneChange = (value: string) => {
    const number = value.replace(/\D/g, '');
    setPhoneNumber(number);
  };

  const selectedWalletData = wallets.find(w => w.id === selectedWallet);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-slate-500 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-xl font-bold">Top Up E-Wallet</h1>
        </div>
      </div>

      <div className="px-6 py-6">
        {/* Wallet Selection */}
        <div className="mb-6">
          <h3 className="font-bold text-gray-800 mb-3">Pilih E-Wallet</h3>
          <div className="grid grid-cols-3 gap-3">
            {wallets.map((wallet) => (
              <button
                key={wallet.id}
                onClick={() => setSelectedWallet(wallet.id)}
                className={`relative p-4 rounded-2xl transition-all ${
                  selectedWallet === wallet.id
                    ? `${wallet.bgColor} border-2 ${wallet.borderColor} shadow-lg scale-105`
                    : 'bg-white border-2 border-gray-200 hover:border-gray-300 hover:shadow-md'
                }`}
              >
                <div className="flex flex-col items-center gap-2">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    selectedWallet === wallet.id 
                      ? `bg-gradient-to-br ${wallet.color}` 
                      : 'bg-gray-100'
                  } ${selectedWallet === wallet.id ? 'scale-110' : ''} transition-all`}>
                    <wallet.icon className={`w-6 h-6 ${
                      selectedWallet === wallet.id ? 'text-white' : 'text-gray-600'
                    }`} />
                  </div>
                  <p className={`text-xs font-bold ${selectedWallet === wallet.id ? wallet.textColor : 'text-gray-700'}`}>
                    {wallet.name}
                  </p>
                </div>
                {selectedWallet === wallet.id && (
                  <div className="absolute -top-2 -right-2 w-6 h-6 bg-gradient-to-br from-slate-600 to-gray-700 rounded-full flex items-center justify-center shadow-lg">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Form appears after wallet selection */}
        {selectedWallet && selectedWalletData && (
          <>
            {/* Selected Wallet Banner */}
            <div className={`bg-gradient-to-r ${selectedWalletData.color} rounded-2xl p-5 mb-6 text-white shadow-lg`}>
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  <selectedWalletData.icon className="w-7 h-7 text-white" />
                </div>
                <div>
                  <p className="text-sm opacity-90">Top Up ke</p>
                  <p className="text-lg font-bold">{selectedWalletData.name}</p>
                </div>
              </div>
            </div>

            {/* Phone Number Input */}
            <div className="bg-white rounded-2xl shadow-md p-5 mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                <Phone className="w-4 h-4 inline mr-1" />
                Nomor Tujuan
              </label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 font-medium">
                  +62
                </span>
                <input
                  type="tel"
                  value={phoneNumber}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="8123456789"
                  maxLength={13}
                  className="w-full pl-14 pr-4 py-3.5 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-slate-600 text-base font-medium transition-colors"
                />
              </div>
            </div>

            {/* Amount Input */}
            <div className="bg-white rounded-2xl shadow-md p-5 mb-4">
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Nominal Top Up
              </label>
              
              <div className="relative mb-4">
                <span className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-600 font-medium">
                  Rp
                </span>
                <input
                  type="text"
                  value={formatCurrency(amount)}
                  onChange={(e) => handleAmountChange(e.target.value)}
                  placeholder="0"
                  className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-slate-600 text-xl font-bold text-gray-800 transition-colors"
                />
              </div>

              <div className="grid grid-cols-3 gap-2">
                {quickAmounts.map((quick) => (
                  <button
                    key={quick.value}
                    onClick={() => setAmount(quick.value.toString())}
                    className={`py-3 px-3 rounded-xl text-sm font-bold transition-all ${
                      amount === quick.value.toString()
                        ? `bg-gradient-to-r ${selectedWalletData.color} text-white shadow-md`
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {quick.label}
                  </button>
                ))}
              </div>

              <p className="text-xs text-gray-500 mt-3 text-center">
                Min. Rp 10.000 • Maks. Rp 10.000.000
              </p>
            </div>

            {/* Summary Card */}
            {amount && parseInt(amount) >= 10000 && phoneNumber.length >= 9 && (
              <div className="bg-white rounded-2xl shadow-md p-5 mb-4 border-2 border-slate-100">
                <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <div className="w-2 h-2 bg-slate-600 rounded-full"></div>
                  Rincian Transaksi
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">E-Wallet</span>
                    <span className="font-semibold text-gray-800">{selectedWalletData.name}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Nomor Tujuan</span>
                    <span className="font-semibold text-gray-800">+62{phoneNumber}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Nominal</span>
                    <span className="font-semibold text-gray-800">Rp {formatCurrency(amount)}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-gray-600">Biaya Admin</span>
                    <span className="font-semibold text-green-600">GRATIS</span>
                  </div>
                  <div className="border-t-2 border-dashed pt-3 mt-3">
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-gray-800">Total Bayar</span>
                      <span className="font-bold text-slate-600 text-xl">
                        Rp {formatCurrency(amount)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              disabled={!amount || parseInt(amount) < 10000 || phoneNumber.length < 9}
              className={`w-full py-4 rounded-xl font-bold text-lg transition-all shadow-lg ${
                amount && parseInt(amount) >= 10000 && phoneNumber.length >= 9
                  ? `bg-gradient-to-r ${selectedWalletData.color} text-white hover:shadow-xl hover:scale-[1.02] active:scale-[0.98]`
                  : 'bg-gray-300 text-gray-500 cursor-not-allowed'
              }`}
            >
              {amount && parseInt(amount) >= 10000 && phoneNumber.length >= 9
                ? 'Proses Top Up'
                : 'Isi Nomor & Nominal'}
            </button>

            {/* Info Box */}
            <div className="mt-4 bg-slate-50 rounded-xl p-4 border border-slate-200">
              <p className="text-xs text-slate-700">
                <span className="font-bold">💡 Info:</span> Dana akan langsung masuk ke {selectedWalletData.name} dalam 1-5 menit. Pastikan nomor tujuan sudah benar.
              </p>
            </div>
          </>
        )}

        {/* Info when no wallet selected */}
        {!selectedWallet && (
          <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-2xl p-6 text-center border-2 border-slate-100">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3">
              <Wallet className="w-8 h-8 text-slate-600" />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Pilih E-Wallet</h3>
            <p className="text-sm text-gray-600">
              Pilih e-wallet tujuan untuk melanjutkan transaksi top up
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
