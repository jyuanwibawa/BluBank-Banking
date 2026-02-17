import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function SplashScreen() {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/login');
    }, 3500);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 flex flex-col items-center justify-center relative overflow-hidden px-6">
      {/* Decorative Background */}
      <div className="absolute inset-0">
        {/* Animated Circles */}
        <div className="absolute top-20 left-10 w-32 h-32 bg-slate-500 rounded-full opacity-20 blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-40 h-40 bg-gray-400 rounded-full opacity-20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-white rounded-full opacity-5 blur-3xl animate-pulse" style={{ animationDelay: '0.5s' }}></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, white 2px, white 4px)'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center w-full max-w-md">
        {/* App Name */}
        <div className="text-center mb-8">
          <h1 className="text-white text-5xl font-bold mb-3 tracking-tight animate-pulse">BluBank</h1>
          <div className="h-1 w-32 bg-white/40 rounded-full mx-auto mb-3"></div>
          <p className="text-slate-100 text-sm tracking-widest font-medium">MOBILE BANKING</p>
        </div>

        {/* Card Showcase */}
        <div className="w-full mb-8">
          <p className="text-white/80 text-xs text-center mb-4 font-medium">Pilih Kartu Favorit Anda</p>
          
          {/* 3 Cards Stacked with Animation */}
          <div className="relative h-48 flex items-center justify-center">
            {/* Card 3 - Cyan/Teal (Bottom - Left) */}
            <div 
              className="absolute w-64 opacity-0 animate-[slideInLeft_0.6s_ease-out_0.4s_forwards]"
              style={{
                animation: 'slideInLeft 0.6s ease-out 0.4s forwards',
              }}
            >
              <MiniCard3 />
            </div>

            {/* Card 2 - Black (Middle) */}
            <div 
              className="absolute w-64 opacity-0 animate-[slideInCenter_0.6s_ease-out_0.2s_forwards] z-10"
              style={{
                animation: 'slideInCenter 0.6s ease-out 0.2s forwards',
              }}
            >
              <MiniCard2 />
            </div>

            {/* Card 1 - Blue (Top - Right) */}
            <div 
              className="absolute w-64 opacity-0 animate-[slideInRight_0.6s_ease-out_0s_forwards] z-20"
              style={{
                animation: 'slideInRight 0.6s ease-out 0s forwards',
              }}
            >
              <MiniCard1 />
            </div>
          </div>
        </div>

        {/* Loading Indicator */}
        <div className="flex flex-col items-center gap-4 mt-4">
          {/* Spinner */}
          <div className="relative w-12 h-12">
            <div className="absolute inset-0 border-4 border-white/20 rounded-full"></div>
            <div className="absolute inset-0 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
          </div>
          
          <p className="text-white/80 text-sm font-medium animate-pulse">Memuat aplikasi...</p>
        </div>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-8 text-center">
        <p className="text-slate-200 text-xs">Versi 3.2.1</p>
        <p className="text-slate-300 text-xs mt-1">Secure & Fast Banking</p>
      </div>

      {/* Keyframes for animations */}
      <style>{`
        @keyframes slideInRight {
          from {
            opacity: 0;
            transform: translateX(80px) translateY(-20px) rotate(8deg) scale(0.9);
          }
          to {
            opacity: 1;
            transform: translateX(40px) translateY(-10px) rotate(4deg) scale(0.85);
          }
        }

        @keyframes slideInCenter {
          from {
            opacity: 0;
            transform: translateY(30px) scale(0.8);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(0.95);
          }
        }

        @keyframes slideInLeft {
          from {
            opacity: 0;
            transform: translateX(-80px) translateY(-20px) rotate(-8deg) scale(0.9);
          }
          to {
            opacity: 0.8;
            transform: translateX(-40px) translateY(-10px) rotate(-4deg) scale(0.85);
          }
        }
      `}</style>
    </div>
  );
}

// Mini Card 1: Modern Gradient Blue
function MiniCard1() {
  return (
    <div className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 rounded-xl shadow-2xl overflow-hidden aspect-[1.586/1]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, white 2px, white 4px), repeating-linear-gradient(90deg, transparent, transparent 2px, white 2px, white 4px)'
        }}></div>
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-blue-500 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-blue-400 rounded-full opacity-20 blur-3xl"></div>
        <div className="absolute top-6 right-8 w-20 h-20 border-2 border-white opacity-10 rounded-full"></div>
        <div className="absolute bottom-6 left-8 w-16 h-16 border-2 border-white opacity-10 rounded-lg rotate-45"></div>
      </div>

      <div className="relative z-10 p-3.5 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-6 bg-gradient-to-br from-yellow-300 via-yellow-400 to-yellow-500 rounded-sm shadow-lg">
              <div className="w-full h-full grid grid-cols-4 gap-[1px] p-0.5">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-yellow-600 rounded-[0.5px]"></div>
                ))}
              </div>
            </div>
            <svg className="w-4 h-4 text-white opacity-70" viewBox="0 0 24 24" fill="none">
              <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <div>
          <p className="text-white text-xs tracking-[0.2em] font-mono font-light mb-2">
            1234 5678 9012 3456
          </p>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-white/60 text-[7px] uppercase tracking-wider font-medium">Card Holder</p>
            <p className="text-white font-semibold tracking-wider text-[9px]">BUDI SANTOSO</p>
          </div>
          <div>
            <p className="text-white/60 text-[7px] uppercase tracking-wider font-medium">Valid</p>
            <p className="text-white font-mono text-[9px]">12/28</p>
          </div>
        </div>

        <div className="absolute top-3.5 left-1/2 -translate-x-1/2">
          <h3 className="text-white font-bold text-xs tracking-tight">BluBank</h3>
        </div>
      </div>

      <div className="absolute bottom-2 right-3 opacity-30">
        <div className="flex gap-0.5">
          <div className="w-5 h-5 bg-white rounded-full"></div>
          <div className="w-5 h-5 bg-white rounded-full -ml-2.5"></div>
        </div>
      </div>
    </div>
  );
}

// Mini Card 2: Premium Black
function MiniCard2() {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-xl shadow-2xl overflow-hidden aspect-[1.586/1]">
      <div className="absolute inset-0">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-40 h-40 bg-purple-600 rounded-full blur-3xl"></div>
        </div>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'radial-gradient(circle at center, white 1px, transparent 1px)',
          backgroundSize: '20px 20px'
        }}></div>
        <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
        <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-600 to-transparent"></div>
      </div>

      <div className="relative z-10 p-3.5 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-6 bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-sm shadow-xl">
              <div className="w-full h-full grid grid-cols-4 gap-[1px] p-0.5">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-amber-700 rounded-[0.5px]"></div>
                ))}
              </div>
            </div>
            <svg className="w-4 h-4 text-gray-300 opacity-70" viewBox="0 0 24 24" fill="none">
              <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <div>
          <p className="text-gray-100 text-xs tracking-[0.2em] font-mono font-light mb-2">
            1234 5678 9012 3456
          </p>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-gray-400 text-[7px] uppercase tracking-wider font-medium">Card Holder</p>
            <p className="text-gray-100 font-semibold tracking-wider text-[9px]">BUDI SANTOSO</p>
          </div>
          <div>
            <p className="text-gray-400 text-[7px] uppercase tracking-wider font-medium">Valid</p>
            <p className="text-gray-100 font-mono text-[9px]">12/28</p>
          </div>
        </div>

        <div className="absolute top-3.5 left-1/2 -translate-x-1/2">
          <h3 className="text-gray-100 font-bold text-[10px] tracking-tight">BluBank <span className="text-amber-400">PLATINUM</span></h3>
        </div>
      </div>

      <div className="absolute bottom-2 right-3 opacity-40">
        <div className="flex gap-0.5">
          <div className="w-5 h-5 bg-amber-400 rounded-full"></div>
          <div className="w-5 h-5 bg-amber-500 rounded-full -ml-2.5"></div>
        </div>
      </div>
    </div>
  );
}

// Mini Card 3: Vibrant Cyan/Teal
function MiniCard3() {
  return (
    <div className="relative bg-gradient-to-br from-cyan-500 via-blue-500 to-indigo-600 rounded-xl shadow-2xl overflow-hidden aspect-[1.586/1]">
      <div className="absolute inset-0">
        <svg className="absolute inset-0 w-full h-full opacity-10" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path d="M0,50 Q25,30 50,50 T100,50 L100,100 L0,100 Z" fill="white"/>
          <path d="M0,60 Q25,40 50,60 T100,60 L100,100 L0,100 Z" fill="white" opacity="0.5"/>
        </svg>
        
        <div className="absolute top-0 right-0 w-32 h-32 bg-white rounded-full opacity-20 blur-2xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-300 rounded-full opacity-20 blur-2xl"></div>
        
        <div className="absolute inset-0 opacity-10">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className="absolute h-[2px] w-full bg-white transform -rotate-45 origin-left"
              style={{ top: `${i * 18}%`, left: '-20%' }}
            ></div>
          ))}
        </div>
      </div>

      <div className="relative z-10 p-3.5 h-full flex flex-col justify-between">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-1.5">
            <div className="w-8 h-6 bg-gradient-to-br from-rose-400 via-pink-500 to-rose-600 rounded-sm shadow-xl">
              <div className="w-full h-full grid grid-cols-4 gap-[1px] p-0.5">
                {[...Array(16)].map((_, i) => (
                  <div key={i} className="bg-rose-700 rounded-[0.5px]"></div>
                ))}
              </div>
            </div>
            <svg className="w-4 h-4 text-white opacity-90" viewBox="0 0 24 24" fill="none">
              <path d="M12 18C15.3137 18 18 15.3137 18 12C18 8.68629 15.3137 6 12 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
              <path d="M12 15C13.6569 15 15 13.6569 15 12C15 10.3431 13.6569 9 12 9" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </div>
        </div>

        <div>
          <p className="text-white text-xs tracking-[0.2em] font-mono font-light mb-2 drop-shadow-lg">
            1234 5678 9012 3456
          </p>
        </div>

        <div className="flex justify-between items-end">
          <div>
            <p className="text-cyan-100 text-[7px] uppercase tracking-wider font-medium">Card Holder</p>
            <p className="text-white font-semibold tracking-wider text-[9px] drop-shadow">BUDI SANTOSO</p>
          </div>
          <div>
            <p className="text-cyan-100 text-[7px] uppercase tracking-wider font-medium">Valid</p>
            <p className="text-white font-mono text-[9px]">12/28</p>
          </div>
        </div>

        <div className="absolute top-3.5 left-1/2 -translate-x-1/2">
          <h3 className="text-white font-bold text-[10px] tracking-tight drop-shadow-lg">BluBank <span className="text-cyan-200">GOLD</span></h3>
        </div>
      </div>

      <div className="absolute bottom-2 right-3 opacity-50">
        <div className="flex gap-0.5">
          <div className="w-5 h-5 bg-white rounded-full shadow-lg"></div>
          <div className="w-5 h-5 bg-cyan-200 rounded-full -ml-2.5 shadow-lg"></div>
        </div>
      </div>
    </div>
  );
}
