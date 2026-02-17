import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  Lock, 
  CreditCard, 
  Bell,
  Smartphone,
  FileText,
  HelpCircle,
  LogOut,
  ChevronRight,
  Shield,
  Fingerprint
} from 'lucide-react';

interface ProfileScreenProps {
  onLogout: () => void;
}

export default function ProfileScreen({ onLogout }: ProfileScreenProps) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  const menuSections = [
    {
      title: 'Akun',
      items: [
        { icon: User, label: 'Informasi Profil', desc: 'Data pribadi dan kontak', action: () => {} },
        { icon: CreditCard, label: 'Rekening & Kartu', desc: 'Kelola rekening dan kartu', action: () => {} },
        { icon: FileText, label: 'Buka Rekening Baru', desc: 'Daftar rekening tambahan', action: () => {} },
      ]
    },
    {
      title: 'Keamanan',
      items: [
        { icon: Lock, label: 'Ubah Kode Akses', desc: 'Ganti PIN login', action: () => {} },
        { icon: Fingerprint, label: 'Biometrik', desc: 'Sidik jari & Face ID', action: () => {} },
        { icon: Shield, label: 'Binding Device', desc: 'Perangkat terverifikasi', action: () => {} },
        { icon: Smartphone, label: 'Manajemen Kartu', desc: 'Blokir/buka blokir kartu', action: () => {} },
      ]
    },
    {
      title: 'Lainnya',
      items: [
        { icon: Bell, label: 'Notifikasi', desc: 'Pengaturan pemberitahuan', action: () => {} },
        { icon: HelpCircle, label: 'Bantuan & FAQ', desc: 'Pusat bantuan', action: () => {} },
        { icon: FileText, label: 'Syarat & Ketentuan', desc: 'Kebijakan privasi', action: () => {} },
      ]
    }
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
          <h1 className="text-white text-xl font-bold">Pengaturan</h1>
        </div>
      </div>

      {/* Profile Card */}
      <div className="px-6 -mt-4 mb-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-slate-600 to-gray-700 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">BS</span>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-800 text-lg">Budi Santoso</h3>
              <p className="text-sm text-gray-500">budi.santoso@email.com</p>
              <p className="text-xs text-gray-400 mt-1">ID Nasabah: 1234567890</p>
            </div>
          </div>
        </div>
      </div>

      {/* Menu Sections */}
      <div className="px-6 space-y-6 pb-6">
        {menuSections.map((section, sectionIndex) => (
          <div key={sectionIndex}>
            <h3 className="font-bold text-gray-800 mb-3">{section.title}</h3>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {section.items.map((item, index) => (
                <button
                  key={index}
                  onClick={item.action}
                  className="w-full flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <div className="w-10 h-10 bg-slate-100 rounded-full flex items-center justify-center">
                    <item.icon className="w-5 h-5 text-slate-600" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-gray-800">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-gray-400" />
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Auto Logout Info */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Auto Logout:</span> Sesi akan berakhir otomatis setelah 5 menit tidak ada aktivitas untuk keamanan Anda.
          </p>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-600 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-red-700 transition-colors"
        >
          <LogOut className="w-5 h-5" />
          Keluar dari Akun
        </button>

        {/* Version */}
        <div className="text-center text-sm text-gray-400">
          <p>BluBank Mobile</p>
          <p>Versi 3.2.1</p>
        </div>
      </div>
    </div>
  );
}
