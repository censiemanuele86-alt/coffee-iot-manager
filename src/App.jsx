import React from 'react';
import { BrowserRouter as Router, Routes, Route, useNavigate } from 'react-router-dom';
import ActivationWizard from './Activation';
import Dashboard from './Dashboard';
import { Coffee } from 'lucide-react';

function Landing() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center p-6 text-center">
      <div className="w-20 h-20 bg-coffee-600 rounded-full flex items-center justify-center mb-6 shadow-xl shadow-coffee-900/20">
        <Coffee size={40} className="text-white" />
      </div>
      <h1 className="text-4xl font-bold text-white mb-4">Coffee IoT</h1>
      <p className="text-slate-400 mb-12 max-w-xs">
        Gestisci le tue macchine professionali da remoto. Controlla stati, erogazioni e manutenzione.
      </p>

      <div className="space-y-4 w-full max-w-xs">
        {/* <button 
          onClick={() => navigate('/login')}
          className="w-full py-4 rounded-xl font-bold text-white bg-slate-800 hover:bg-slate-700 transition-colors"
        >
          Accedi
        </button> */}
        <button
          onClick={() => navigate('/activate')}
          className="w-full py-4 rounded-xl font-bold text-slate-950 bg-coffee-400 hover:bg-coffee-300 transition-colors shadow-lg shadow-coffee-500/10"
        >
          Configura Nuova Macchina
        </button>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/activate" element={<ActivationWizard />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}
