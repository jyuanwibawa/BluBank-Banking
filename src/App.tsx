import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import SplashScreen from './components/SplashScreen';
import LoginScreen from './components/LoginScreen';
import HomeScreen from './components/HomeScreen';
import TransferScreen from './components/TransferScreen';
import PaymentScreen from './components/PaymentScreen';
import MutationScreen from './components/MutationScreen';
import QRISScreen from './components/QRISScreen';
import ProfileScreen from './components/ProfileScreen';
import CardlessScreen from './components/CardlessScreen';
import WalletTopUpScreen from './components/WalletTopUpScreen';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-md mx-auto bg-white min-h-screen shadow-xl">
          <Routes>
            <Route path="/" element={<SplashScreen />} />
            <Route 
              path="/login" 
              element={
                isAuthenticated ? 
                <Navigate to="/home" /> : 
                <LoginScreen onLogin={() => setIsAuthenticated(true)} />
              } 
            />
            <Route 
              path="/home" 
              element={
                isAuthenticated ? 
                <HomeScreen onLogout={() => setIsAuthenticated(false)} /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/transfer" 
              element={
                isAuthenticated ? 
                <TransferScreen /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/payment" 
              element={
                isAuthenticated ? 
                <PaymentScreen /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/mutation" 
              element={
                isAuthenticated ? 
                <MutationScreen /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/qris" 
              element={
                isAuthenticated ? 
                <QRISScreen /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/profile" 
              element={
                isAuthenticated ? 
                <ProfileScreen onLogout={() => setIsAuthenticated(false)} /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/cardless" 
              element={
                isAuthenticated ? 
                <CardlessScreen /> : 
                <Navigate to="/login" />
              } 
            />
            <Route 
              path="/wallet-topup" 
              element={
                isAuthenticated ? 
                <WalletTopUpScreen /> : 
                <Navigate to="/login" />
              } 
            />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
