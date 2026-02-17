import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Eye, 
  EyeOff, 
  Send, 
  Receipt, 
  QrCode, 
  CreditCard, 
  FileText,
  Smartphone,
  Wallet,
  Settings,
  BellRing,
  ArrowUpRight,
  ArrowDownLeft,
  User,
  TrendingUp,
  ChevronRight,
  Clock,
  Gift,
  Zap,
  Percent,
  ChevronLeft
} from 'lucide-react';
import BottomNav from './BottomNav';

interface HomeScreenProps {
  onLogout: () => void;
}

export default function HomeScreen({ onLogout }: HomeScreenProps) {
  const [showBalance, setShowBalance] = useState(true);
  const [cardDesign, setCardDesign] = useState<1 | 2 | 3>(1);
  const [currentPromo, setCurrentPromo] = useState(0);
  const navigate = useNavigate();

  const quickMenuItems = [
    { icon: Send, label: 'Transfer', path: '/transfer', gradient: 'from-slate-500 to-gray-600' },
    { icon: Receipt, label: 'Bayar', path: '/payment', gradient: 'from-purple-500 to-purple-600' },
    { icon: QrCode, label: 'QRIS', path: '/qris', gradient: 'from-cyan-500 to-cyan-600' },
    { icon: CreditCard, label: 'Cardless', path: '/cardless', gradient: 'from-indigo-500 to-indigo-600' },
    { icon: Smartphone, label: 'Pulsa', path: '/payment', gradient: 'from-orange-500 to-orange-600' },
    { icon: Wallet, label: 'E-Wallet', path: '/wallet-topup', gradient: 'from-pink-500 to-pink-600' },
    { icon: FileText, label: 'Mutasi', path: '/mutation', gradient: 'from-teal-500 to-teal-600' },
    { icon: Settings, label: 'Lainnya', path: '/profile', gradient: 'from-gray-500 to-gray-600' },
  ];

  const promoSlides = [
    {
      title: 'Cashback 50%',
      subtitle: 'Transfer gratis biaya admin',
      gradient: 'from-purple-500 to-pink-500',
      icon: Gift
    },
    {
      title: 'Diskon 30%',
      subtitle: 'Bayar tagihan listrik & air',
      gradient: 'from-blue-500 to-cyan-500',
      icon: Percent
    },
    {
      title: 'Bonus $100',
      subtitle: 'Top up e-wallet minimal $500',
      gradient: 'from-orange-500 to-red-500',
      icon: Zap
    }
  ];

  const recentTransactions = [
    { type: 'in', name: 'Transfer Masuk', desc: 'Dari Ahmad Rizki', amount: '$2,500', date: '7 Feb 2026', time: '14:30' },
    { type: 'out', name: 'Transfer Keluar', desc: 'Ke Sarah Putri', amount: '$500', date: '6 Feb 2026', time: '09:15' },
    { type: 'out', name: 'Pembayaran', desc: 'Listrik PLN', amount: '$350', date: '5 Feb 2026', time: '16:45' },
    { type: 'out', name: 'Top Up', desc: 'GoPay', amount: '$200', date: '4 Feb 2026', time: '11:20' },
  ];

  // Auto-slide promo
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentPromo((prev) => (prev + 1) % promoSlides.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [promoSlides.length]);

  const cycleCardDesign = () => {
    setCardDesign((prev) => (prev === 3 ? 1 : (prev + 1)) as 1 | 2 | 3);
  };

  const renderCard = () => {
    switch (cardDesign) {
      case 1:
        return <CardDesign1 showBalance={showBalance} setShowBalance={setShowBalance} cycleCard={cycleCardDesign} />;
      case 2:
        return <CardDesign2 showBalance={showBalance} setShowBalance={setShowBalance} cycleCard={cycleCardDesign} />;
      case 3:
        return <CardDesign3 showBalance={showBalance} setShowBalance={setShowBalance} cycleCard={cycleCardDesign} />;
    }
  };

  const nextPromo = () => {
    setCurrentPromo((prev) => (prev + 1) % promoSlides.length);
  };

  const prevPromo = () => {
    setCurrentPromo((prev) => (prev - 1 + promoSlides.length) % promoSlides.length);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Compact Header */}
      <div className="bg-white px-6 pt-12 pb-4 shadow-sm">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-between items-center"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-gradient-to-br from-slate-600 to-gray-700 rounded-2xl flex items-center justify-center shadow-lg">
              <User className="w-6 h-6 text-white" />
            </div>
            <div>
              <p className="text-xs text-gray-500 font-medium">Selamat Datang</p>
              <h2 className="text-gray-800 font-bold">Budi Santoso</h2>
            </div>
          </div>
          <div className="flex gap-2">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-all relative"
            >
              <BellRing className="w-5 h-5 text-gray-700" />
              <div className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full border border-white"></div>
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/profile')}
              className="w-10 h-10 bg-gray-100 rounded-xl flex items-center justify-center hover:bg-gray-200 transition-all"
            >
              <Settings className="w-5 h-5 text-gray-700" />
            </motion.button>
          </div>
        </motion.div>
      </div>

      {/* Hero Card Section - Full Width ATM Card */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="px-6 py-6"
      >
        {renderCard()}
      </motion.div>

      {/* Quick Menu */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="px-6 mb-6"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Menu Favorit</h3>
        </div>
        <div className="bg-white rounded-3xl shadow-lg p-5 border border-gray-100">
          <div className="grid grid-cols-4 gap-4">
            {quickMenuItems.map((item, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(item.path)}
                className="flex flex-col items-center gap-2.5"
              >
                <div className={`w-14 h-14 bg-gradient-to-br ${item.gradient} rounded-2xl flex items-center justify-center shadow-md`}>
                  <item.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-[10px] text-gray-700 text-center leading-tight font-semibold">
                  {item.label}
                </span>
              </motion.button>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Promo Banner Slider */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="px-6 mb-6"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Promo Spesial</h3>
          <div className="flex gap-1.5">
            {promoSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentPromo(index)}
                className={`h-1.5 rounded-full transition-all ${
                  currentPromo === index ? 'w-6 bg-slate-600' : 'w-1.5 bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>
        
        <div className="relative overflow-hidden rounded-3xl shadow-lg">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPromo}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.5 }}
              className={`bg-gradient-to-br ${promoSlides[currentPromo].gradient} p-6 relative overflow-hidden`}
            >
              {/* Decorative Background */}
              <div className="absolute inset-0 opacity-20">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-24 h-24 bg-white rounded-full blur-xl"></div>
              </div>

              <div className="relative z-10 flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 bg-white/30 rounded-xl flex items-center justify-center">
                      {(() => {
                        const Icon = promoSlides[currentPromo].icon;
                        return <Icon className="w-5 h-5 text-white" />;
                      })()}
                    </div>
                    <span className="text-white/90 text-xs font-semibold">Promo Hari Ini</span>
                  </div>
                  <h3 className="text-white font-bold text-2xl mb-1">
                    {promoSlides[currentPromo].title}
                  </h3>
                  <p className="text-white/90 text-sm">
                    {promoSlides[currentPromo].subtitle}
                  </p>
                  <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="mt-4 px-5 py-2 bg-white text-gray-800 rounded-xl text-sm font-bold shadow-lg hover:shadow-xl transition-all"
                  >
                    Claim Sekarang
                  </motion.button>
                </div>
              </div>

              {/* Navigation Arrows */}
              <button 
                onClick={prevPromo}
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <ChevronLeft className="w-4 h-4 text-white" />
              </button>
              <button 
                onClick={nextPromo}
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white/30 transition-all"
              >
                <ChevronRight className="w-4 h-4 text-white" />
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Recent Transactions */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="px-6 pb-8"
      >
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-gray-800">Transaksi Terkini</h3>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => navigate('/mutation')}
            className="flex items-center gap-1 px-3 py-1.5 bg-slate-50 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-100 transition-all"
          >
            Semua
            <ChevronRight className="w-3.5 h-3.5" />
          </motion.button>
        </div>
        <div className="bg-white rounded-3xl shadow-lg overflow-hidden border border-gray-100">
          {recentTransactions.map((transaction, index) => (
            <motion.div
              key={index}
              whileHover={{ backgroundColor: 'rgb(249, 250, 251)' }}
              whileTap={{ scale: 0.98 }}
              className="flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0 cursor-pointer"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-md flex-shrink-0 ${
                transaction.type === 'in' 
                  ? 'bg-gradient-to-br from-green-400 to-green-500' 
                  : 'bg-gradient-to-br from-red-400 to-red-500'
              }`}>
                {transaction.type === 'in' ? (
                  <ArrowDownLeft className="w-5 h-5 text-white" />
                ) : (
                  <ArrowUpRight className="w-5 h-5 text-white" />
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-bold text-gray-800 text-sm mb-0.5">{transaction.name}</p>
                <p className="text-xs text-gray-500 truncate mb-1">{transaction.desc}</p>
                <div className="flex items-center gap-1 text-[10px] text-gray-400">
                  <Clock className="w-3 h-3" />
                  <span>{transaction.date} • {transaction.time}</span>
                </div>
              </div>
              <div className="text-right">
                <p className={`font-bold text-sm ${
                  transaction.type === 'in' ? 'text-green-600' : 'text-gray-800'
                }`}>
                  {transaction.type === 'in' ? '+' : '-'}{transaction.amount}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Bottom Spacer */}
      <div className="h-24"></div>

      {/* Bottom Navigation */}
      <BottomNav />
    </div>
  );
}

// Card Design 1: Modern Gradient Blue with Stats
function CardDesign1({ showBalance, setShowBalance, cycleCard }: { 
  showBalance: boolean; 
  setShowBalance: (val: boolean) => void;
  cycleCard: () => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-3xl shadow-2xl overflow-hidden border border-blue-500/20"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, white 2px, white 4px)'
        }}></div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Card Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-2">
            <div className="w-11 h-9 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-md shadow-lg">
              <div className="w-full h-full grid grid-cols-4 gap-[1.5px] p-1">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-yellow-600 rounded-[1px]"></div>
                ))}
              </div>
            </div>
            <h3 className="text-white font-bold text-lg">BluBank</h3>
          </div>
          <div className="flex gap-2">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowBalance(!showBalance)} 
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              {showBalance ? <Eye className="w-5 h-5 text-white" /> : <EyeOff className="w-5 h-5 text-white" />}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={cycleCard}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Balance */}
        <div className="mb-6">
          <p className="text-blue-100 text-xs font-medium mb-1">Total Saldo</p>
          {showBalance ? (
            <h2 className="text-white font-bold text-4xl">$15,700</h2>
          ) : (
            <h2 className="text-white font-bold text-4xl">$ ••••••</h2>
          )}
        </div>

        {/* Quick Stats Inside Card */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-green-400/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-green-200" />
              </div>
              <p className="text-blue-100 text-[10px] font-semibold">Pemasukan</p>
            </div>
            <p className="text-white font-bold text-lg">$5,200</p>
          </div>
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-orange-400/30 rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-orange-200" />
              </div>
              <p className="text-blue-100 text-[10px] font-semibold">Pengeluaran</p>
            </div>
            <p className="text-white font-bold text-lg">$3,100</p>
          </div>
        </div>

        {/* Card Details */}
        <div className="flex justify-between items-end">
          <div className="flex gap-6">
            <div>
              <p className="text-blue-200 text-[9px] uppercase mb-0.5">Card Number</p>
              <p className="text-white font-mono text-sm tracking-wider">•••• 3456</p>
            </div>
            <div>
              <p className="text-blue-200 text-[9px] uppercase mb-0.5">Valid Thru</p>
              <p className="text-white font-mono text-sm">12/28</p>
            </div>
          </div>
          <div>
            <p className="text-blue-200 text-[9px] uppercase mb-0.5">Holder</p>
            <p className="text-white text-xs font-semibold">BUDI SANTOSO</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Card Design 2: Premium Black/Platinum with Stats
function CardDesign2({ showBalance, setShowBalance, cycleCard }: { 
  showBalance: boolean; 
  setShowBalance: (val: boolean) => void;
  cycleCard: () => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border border-gray-700/50"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-600 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Card Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-2">
            <div className="w-11 h-9 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-md shadow-xl">
              <div className="w-full h-full grid grid-cols-4 gap-[1.5px] p-1">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-amber-700 rounded-[1px]"></div>
                ))}
              </div>
            </div>
            <h3 className="text-gray-100 font-bold text-lg">BluBank <span className="text-amber-400">PLATINUM</span></h3>
          </div>
          <div className="flex gap-2">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowBalance(!showBalance)} 
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              {showBalance ? <Eye className="w-5 h-5 text-gray-300" /> : <EyeOff className="w-5 h-5 text-gray-300" />}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={cycleCard}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-gray-300" />
            </motion.button>
          </div>
        </div>

        {/* Balance */}
        <div className="mb-6">
          <p className="text-gray-400 text-xs font-medium mb-1">Total Saldo</p>
          {showBalance ? (
            <h2 className="text-amber-400 font-bold text-4xl">$15,700</h2>
          ) : (
            <h2 className="text-gray-100 font-bold text-4xl">$ ••••••</h2>
          )}
        </div>

        {/* Quick Stats Inside Card */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-green-400/20 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-green-300" />
              </div>
              <p className="text-gray-400 text-[10px] font-semibold">Pemasukan</p>
            </div>
            <p className="text-gray-100 font-bold text-lg">$5,200</p>
          </div>
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-3 border border-white/10">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-orange-400/20 rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-orange-300" />
              </div>
              <p className="text-gray-400 text-[10px] font-semibold">Pengeluaran</p>
            </div>
            <p className="text-gray-100 font-bold text-lg">$3,100</p>
          </div>
        </div>

        {/* Card Details */}
        <div className="flex justify-between items-end">
          <div className="flex gap-6">
            <div>
              <p className="text-gray-500 text-[9px] uppercase mb-0.5">Card Number</p>
              <p className="text-gray-100 font-mono text-sm tracking-wider">•••• 3456</p>
            </div>
            <div>
              <p className="text-gray-500 text-[9px] uppercase mb-0.5">Valid Thru</p>
              <p className="text-gray-100 font-mono text-sm">12/28</p>
            </div>
          </div>
          <div>
            <p className="text-gray-500 text-[9px] uppercase mb-0.5">Holder</p>
            <p className="text-gray-100 text-xs font-semibold">BUDI SANTOSO</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Card Design 3: Vibrant Cyan/Teal with Stats
function CardDesign3({ showBalance, setShowBalance, cycleCard }: { 
  showBalance: boolean; 
  setShowBalance: (val: boolean) => void;
  cycleCard: () => void;
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-3xl shadow-2xl overflow-hidden border border-cyan-400/30"
    >
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="white"/>
          <path d="M0,60 Q25,40 50,60 T100,60 L100,100 L0,100 Z" fill="white" opacity="0.5"/>
        </svg>
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-300 rounded-full opacity-20 blur-2xl"></div>
      </div>

      <div className="relative z-10 p-6">
        {/* Card Header */}
        <div className="flex justify-between items-start mb-6">
          <div className="flex items-center gap-2">
            <div className="w-11 h-9 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 rounded-md shadow-xl">
              <div className="w-full h-full grid grid-cols-4 gap-[1.5px] p-1">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-rose-700 rounded-[1px]"></div>
                ))}
              </div>
            </div>
            <h3 className="text-white font-bold text-lg">BluBank <span className="text-cyan-200">GOLD</span></h3>
          </div>
          <div className="flex gap-2">
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowBalance(!showBalance)} 
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              {showBalance ? <Eye className="w-5 h-5 text-white" /> : <EyeOff className="w-5 h-5 text-white" />}
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={cycleCard}
              className="p-2 hover:bg-white/10 rounded-xl transition-colors"
            >
              <ChevronRight className="w-5 h-5 text-white" />
            </motion.button>
          </div>
        </div>

        {/* Balance */}
        <div className="mb-6">
          <p className="text-cyan-100 text-xs font-medium mb-1">Total Saldo</p>
          {showBalance ? (
            <h2 className="text-white font-bold text-4xl drop-shadow-lg">$15,700</h2>
          ) : (
            <h2 className="text-white font-bold text-4xl">$ ••••••</h2>
          )}
        </div>

        {/* Quick Stats Inside Card */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-green-400/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-3.5 h-3.5 text-green-100" />
              </div>
              <p className="text-cyan-100 text-[10px] font-semibold">Pemasukan</p>
            </div>
            <p className="text-white font-bold text-lg">$5,200</p>
          </div>
          <div className="bg-white/15 backdrop-blur-sm rounded-2xl p-3 border border-white/20">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-6 h-6 bg-orange-400/30 rounded-lg flex items-center justify-center">
                <Zap className="w-3.5 h-3.5 text-orange-100" />
              </div>
              <p className="text-cyan-100 text-[10px] font-semibold">Pengeluaran</p>
            </div>
            <p className="text-white font-bold text-lg">$3,100</p>
          </div>
        </div>

        {/* Card Details */}
        <div className="flex justify-between items-end">
          <div className="flex gap-6">
            <div>
              <p className="text-cyan-200 text-[9px] uppercase mb-0.5">Card Number</p>
              <p className="text-white font-mono text-sm tracking-wider drop-shadow">•••• 3456</p>
            </div>
            <div>
              <p className="text-cyan-200 text-[9px] uppercase mb-0.5">Valid Thru</p>
              <p className="text-white font-mono text-sm drop-shadow">12/28</p>
            </div>
          </div>
          <div>
            <p className="text-cyan-200 text-[9px] uppercase mb-0.5">Holder</p>
            <p className="text-white text-xs font-semibold drop-shadow">BUDI SANTOSO</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
