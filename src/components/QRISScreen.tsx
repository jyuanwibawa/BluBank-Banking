import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, QrCode, Scan, Image as ImageIcon, Flashlight } from 'lucide-react';

export default function QRISScreen() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'scan' | 'myqr'>('scan');
  const [flashOn, setFlashOn] = useState(false);

  return (
    <div className="min-h-screen bg-gray-900">
      {/* Header */}
      <div className="bg-gradient-to-br from-slate-600 via-gray-700 to-slate-800 px-6 pt-12 pb-6">
        <div className="flex items-center gap-4">
          <button
            onClick={() => navigate('/home')}
            className="w-10 h-10 bg-slate-500 rounded-full flex items-center justify-center hover:bg-slate-700 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-white text-xl font-bold">QRIS</h1>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 py-4 flex gap-2">
        <button
          onClick={() => setActiveTab('scan')}
          className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
            activeTab === 'scan'
              ? 'bg-slate-600 text-white'
              : 'bg-gray-800 text-gray-400'
          }`}
        >
          Scan QR
        </button>
        <button
          onClick={() => setActiveTab('myqr')}
          className={`flex-1 py-3 rounded-xl font-medium transition-colors ${
            activeTab === 'myqr'
              ? 'bg-slate-600 text-white'
              : 'bg-gray-800 text-gray-400'
          }`}
        >
          QR Saya
        </button>
      </div>

      {activeTab === 'scan' ? (
        <div className="px-6 py-6">
          {/* Scanner Frame */}
          <div className="relative aspect-square mb-6 rounded-2xl overflow-hidden bg-black">
            {/* Mock camera view */}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-800 to-gray-900"></div>
            
            {/* Scanning frame */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative w-64 h-64">
                {/* Corner borders */}
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-slate-500 rounded-tl-lg"></div>
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-slate-500 rounded-tr-lg"></div>
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-slate-500 rounded-bl-lg"></div>
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-slate-500 rounded-br-lg"></div>
                
                {/* Scanning line animation */}
                <div className="absolute inset-x-0 top-1/2 h-0.5 bg-slate-500 shadow-lg shadow-slate-500/50 animate-pulse"></div>
              </div>
            </div>

            {/* Instructions */}
            <div className="absolute bottom-8 inset-x-0 text-center">
              <p className="text-white text-sm font-medium">Arahkan kamera ke kode QR</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={() => setFlashOn(!flashOn)}
              className={`flex-1 py-4 rounded-xl flex flex-col items-center gap-2 transition-colors ${
                flashOn ? 'bg-slate-600 text-white' : 'bg-gray-800 text-gray-400'
              }`}
            >
              <Flashlight className="w-6 h-6" />
              <span className="text-sm font-medium">Flash</span>
            </button>
            <button className="flex-1 bg-gray-800 text-gray-400 py-4 rounded-xl flex flex-col items-center gap-2 hover:bg-gray-700 transition-colors">
              <ImageIcon className="w-6 h-6" />
              <span className="text-sm font-medium">Galeri</span>
            </button>
          </div>

          {/* Info */}
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-gray-300 text-sm">
              <span className="font-semibold">QRIS</span> memungkinkan Anda membayar di berbagai merchant tanpa uang tunai. Cukup scan kode QR di kasir.
            </p>
          </div>
        </div>
      ) : (
        <div className="px-6 py-6">
          {/* My QR Code */}
          <div className="bg-white rounded-2xl p-6 mb-6">
            <div className="text-center mb-6">
              <h3 className="font-bold text-gray-800 mb-1">Kode QR Saya</h3>
              <p className="text-sm text-gray-500">Tunjukkan ke kasir untuk pembayaran</p>
            </div>

            {/* QR Code Placeholder */}
            <div className="bg-white border-4 border-slate-600 rounded-2xl p-6 mb-6">
              <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center">
                <QrCode className="w-full h-full p-8 text-gray-800" />
              </div>
            </div>

            {/* Account Info */}
            <div className="text-center">
              <p className="font-semibold text-gray-800 mb-1">Budi Santoso</p>
              <p className="text-sm text-gray-500">BluBank - 1234567890</p>
            </div>
          </div>

          {/* Info */}
          <div className="bg-gray-800 rounded-xl p-4">
            <p className="text-gray-300 text-sm">
              Merchant akan melakukan scan pada kode QR Anda untuk menerima pembayaran.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
