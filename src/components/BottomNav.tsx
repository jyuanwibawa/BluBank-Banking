import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home, Send, QrCode, FileText, User } from 'lucide-react';

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { icon: Home, label: 'Home', path: '/home' },
    { icon: Send, label: 'Transfer', path: '/transfer' },
    { icon: QrCode, label: 'QRIS', path: '/qris' },
    { icon: FileText, label: 'Mutasi', path: '/mutation' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-4">
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="bg-white/80 backdrop-blur-2xl rounded-[2rem] shadow-2xl border border-gray-200/50 px-6 py-3"
      >
        <div className="flex justify-between items-center">
          {navItems.map((item, index) => {
            const active = isActive(item.path);
            return (
              <motion.button
                key={index}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => navigate(item.path)}
                className="relative flex flex-col items-center gap-1 py-2 px-3 min-w-[60px]"
              >
                {active && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-gradient-to-br from-slate-500 to-gray-600 rounded-2xl"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative z-10 transition-all ${
                  active ? 'scale-110' : ''
                }`}>
                  <item.icon 
                    className={`w-6 h-6 transition-colors ${
                      active ? 'text-white' : 'text-gray-500'
                    }`} 
                  />
                </div>
                <span className={`relative z-10 text-[10px] font-semibold transition-colors ${
                  active ? 'text-white' : 'text-gray-500'
                }`}>
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
