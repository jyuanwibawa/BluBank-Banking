import { useState } from 'react';
import { Fingerprint, Lock, Eye, EyeOff, Smartphone, ShieldCheck, Delete } from 'lucide-react';

interface LoginScreenProps {
  onLogin: () => void;
}

export default function LoginScreen({ onLogin }: LoginScreenProps) {
  const [pin, setPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [isShaking, setIsShaking] = useState(false);

  const handleNumberClick = (num: string) => {
    if (pin.length < 6) {
      const newPin = pin + num;
      setPin(newPin);
      if (newPin.length === 6) {
        // Simulate validation
        if (newPin === '123456') {
          setTimeout(() => {
            onLogin();
          }, 300);
        } else {
          // Wrong PIN animation
          setIsShaking(true);
          setTimeout(() => {
            setPin('');
            setIsShaking(false);
          }, 500);
        }
      }
    }
  };

  const handleDelete = () => {
    setPin(pin.slice(0, -1));
  };

  const handleBiometric = () => {
    // Simulate biometric authentication
    setTimeout(() => {
      onLogin();
    }, 800);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 flex flex-col relative overflow-hidden">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-40 h-40 bg-slate-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-48 h-48 bg-gray-400 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, white 2px, white 4px)'
        }}></div>
      </div>

      {/* Header */}
      <div className="relative z-10 pt-16 pb-8 px-6 text-center">
        {/* Brand Name */}
        <div className="mb-8">
          <h1 className="text-white text-5xl font-bold mb-2">BluBank</h1>
          <p className="text-slate-100 text-base font-medium tracking-wide">Mobile Banking</p>
        </div>

        {/* Welcome Message */}
        <div className="mt-8">
          <p className="text-white text-xl font-semibold mb-2">Selamat Datang Kembali</p>
          <p className="text-slate-200 text-sm">Masukkan PIN untuk melanjutkan</p>
        </div>
      </div>

      {/* PIN Display */}
      <div className="relative z-10 px-6 mb-6">
        <div className={`flex justify-center gap-3 mb-3 transition-transform ${isShaking ? 'animate-shake' : ''}`}>
          {[0, 1, 2, 3, 4, 5].map((index) => (
            <div
              key={index}
              className={`w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center border-2 transition-all duration-300 ${
                pin.length > index 
                  ? 'border-white/40 bg-white/20 scale-110' 
                  : 'border-white/20 scale-100'
              }`}
            >
              {pin.length > index && (
                showPin ? (
                  <span className="text-white font-bold text-xl">{pin[index]}</span>
                ) : (
                  <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
                )
              )}
            </div>
          ))}
        </div>

        {/* Show/Hide PIN Toggle */}
        <div className="flex justify-center">
          <button
            onClick={() => setShowPin(!showPin)}
            className="flex items-center gap-2 text-white/80 hover:text-white text-xs font-medium transition-colors"
          >
            {showPin ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {showPin ? 'Sembunyikan PIN' : 'Tampilkan PIN'}
          </button>
        </div>
      </div>

      {/* Keypad Container */}
      <div className="relative z-10 flex-1 bg-white rounded-t-[2rem] px-6 pt-8 pb-6 shadow-2xl">
        {/* Quick Biometric Button */}
        <div className="mb-6 flex justify-center">
          <button
            onClick={handleBiometric}
            className="flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-slate-600 to-gray-700 hover:from-slate-700 hover:to-gray-800 rounded-2xl text-white shadow-lg transition-all duration-300 hover:scale-105 active:scale-95"
          >
            <Fingerprint className="w-5 h-5" />
            <span className="font-semibold">Login dengan Biometrik</span>
          </button>
        </div>

        {/* Divider */}
        <div className="flex items-center gap-3 mb-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-gray-400 text-sm font-medium">atau masukkan PIN</span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        {/* Numeric Keypad */}
        <div className="grid grid-cols-3 gap-3 max-w-sm mx-auto mb-6">
          {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
            <button
              key={num}
              onClick={() => handleNumberClick(num.toString())}
              className="h-16 rounded-2xl bg-gray-50 hover:bg-slate-50 active:bg-slate-100 transition-all duration-200 font-bold text-2xl text-gray-800 hover:text-slate-700 border-2 border-transparent hover:border-slate-200 active:scale-95 shadow-sm"
            >
              {num}
            </button>
          ))}
          
          {/* Delete Button */}
          <button
            onClick={handleDelete}
            className="h-16 rounded-2xl bg-red-50 hover:bg-red-100 active:bg-red-200 transition-all duration-200 flex items-center justify-center border-2 border-transparent hover:border-red-200 active:scale-95 shadow-sm"
          >
            <Delete className="w-6 h-6 text-red-600" />
          </button>
          
          {/* Zero Button */}
          <button
            onClick={() => handleNumberClick('0')}
            className="h-16 rounded-2xl bg-gray-50 hover:bg-slate-50 active:bg-slate-100 transition-all duration-200 font-bold text-2xl text-gray-800 hover:text-slate-700 border-2 border-transparent hover:border-slate-200 active:scale-95 shadow-sm"
          >
            0
          </button>
          
          {/* Empty/Spacer */}
          <div className="h-16"></div>
        </div>

        {/* Bottom Actions */}
        <div className="space-y-4 text-center">
          <button className="text-slate-600 font-semibold hover:text-slate-700 transition-colors">
            Lupa PIN?
          </button>
          
          {/* Device Info */}
          <div className="flex items-center justify-center gap-2 text-gray-500 text-sm">
            <ShieldCheck className="w-4 h-4 text-green-600" />
            <div>
              <p className="font-medium text-gray-700">Device Terverifikasi</p>
              <p className="text-xs text-gray-400">ID: XXXX-XXXX-1234</p>
            </div>
          </div>

          {/* Help Text */}
          <p className="text-xs text-gray-400 mt-4">
            Gunakan PIN 6 digit atau biometrik untuk login
          </p>
        </div>
      </div>

      {/* Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-10px); }
          75% { transform: translateX(10px); }
        }
        .animate-shake {
          animation: shake 0.5s ease-in-out;
        }
      `}</style>
    </div>
  );
}
