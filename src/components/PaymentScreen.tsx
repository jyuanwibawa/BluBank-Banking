import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Zap, 
  Droplet, 
  Phone, 
  Tv, 
  Landmark,
  CreditCard,
  Smartphone,
  Wifi
} from 'lucide-react';

export default function PaymentScreen() {
  const navigate = useNavigate();

  const paymentCategories = [
    {
      title: 'Tagihan',
      items: [
        { icon: Zap, label: 'Listrik PLN', desc: 'Bayar tagihan listrik', color: 'bg-yellow-100 text-yellow-600' },
        { icon: Droplet, label: 'PDAM', desc: 'Bayar tagihan air', color: 'bg-slate-100 text-slate-600' },
        { icon: Wifi, label: 'Internet & TV', desc: 'IndiHome, MyRepublic', color: 'bg-purple-100 text-purple-600' },
        { icon: Tv, label: 'TV Kabel', desc: 'Netflix, Disney+, HBO', color: 'bg-red-100 text-red-600' },
        { icon: Landmark, label: 'Pajak', desc: 'PBB, Pajak kendaraan', color: 'bg-green-100 text-green-600' },
        { icon: CreditCard, label: 'Kartu Kredit', desc: 'Bayar tagihan kartu kredit', color: 'bg-indigo-100 text-indigo-600' },
      ]
    },
    {
      title: 'Pembelian',
      items: [
        { icon: Phone, label: 'Pulsa', desc: 'Semua operator', color: 'bg-green-100 text-green-600' },
        { icon: Smartphone, label: 'Paket Data', desc: 'Internet seluler', color: 'bg-slate-100 text-slate-600' },
        { icon: Zap, label: 'Token Listrik', desc: 'PLN Prabayar', color: 'bg-yellow-100 text-yellow-600' },
      ]
    }
  ];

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
          <h1 className="text-white text-xl font-bold">Pembayaran & Pembelian</h1>
        </div>
      </div>

      <div className="px-6 py-6 space-y-6">
        {paymentCategories.map((category, categoryIndex) => (
          <div key={categoryIndex}>
            <h3 className="font-bold text-gray-800 mb-3">{category.title}</h3>
            <div className="bg-white rounded-2xl shadow-sm overflow-hidden">
              {category.items.map((item, index) => (
                <button
                  key={index}
                  className="w-full flex items-center gap-4 p-4 border-b border-gray-100 last:border-b-0 hover:bg-gray-50 transition-colors"
                >
                  <div className={`w-12 h-12 ${item.color} rounded-2xl flex items-center justify-center`}>
                    <item.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1 text-left">
                    <p className="font-semibold text-gray-800">{item.label}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        ))}

        {/* Info Box */}
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
          <p className="text-sm text-slate-700">
            <span className="font-semibold">Virtual Account (VA)</span> tersedia untuk pembayaran otomatis dari marketplace dan toko online.
          </p>
        </div>
      </div>
    </div>
  );
}
