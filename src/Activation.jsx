import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Smartphone, Check, ArrowRight, Loader2, Router, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const STEPS = {
    INTRO: 0,
    SCANNING: 1,
    SELECT_NETWORK: 2,
    WIFI_CREDS: 3,
    CONNECTING: 4,
    SUCCESS: 5
};

export default function ActivationWizard() {
    const [step, setStep] = useState(STEPS.INTRO);
    const [scannedNetworks, setScannedNetworks] = useState([]);
    const [selectedNetwork, setSelectedNetwork] = useState(null);
    const [wifiPassword, setWifiPassword] = useState('');
    const [connectionProgress, setConnectionProgress] = useState(0);
    const navigate = useNavigate();

    // Simulate scanning for machine APs
    useEffect(() => {
        if (step === STEPS.SCANNING) {
            const timer = setTimeout(() => {
                setScannedNetworks([
                    { ssid: 'CoffeeMachine_AB12', signal: 90, secured: false },
                    { ssid: 'CoffeeMachine_XY99', signal: 45, secured: false },
                ]);
                // Auto advance if we found something? No, let user see result.
            }, 2500);
            return () => clearTimeout(timer);
        }
    }, [step]);

    // Simulate connection process
    useEffect(() => {
        if (step === STEPS.CONNECTING) {
            const interval = setInterval(() => {
                setConnectionProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => setStep(STEPS.SUCCESS), 500);
                        return 100;
                    }
                    return prev + (Math.random() * 10);
                });
            }, 400);
            return () => clearInterval(interval);
        }
    }, [step]);

    const AvailableNetwork = ({ ssid, signal, onSelect }) => (
        <button
            onClick={onSelect}
            className="w-full flex items-center justify-between p-4 bg-slate-900 border border-slate-800 rounded-xl mb-3 hover:border-coffee-500 transition-all group"
        >
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center group-hover:bg-coffee-900/30 group-hover:text-coffee-400">
                    <Wifi size={20} />
                </div>
                <div className="text-left">
                    <p className="font-bold text-white">{ssid}</p>
                    <p className="text-xs text-slate-500">Segnale: {signal}%</p>
                </div>
            </div>
            <ArrowRight size={18} className="text-slate-600 group-hover:text-coffee-400" />
        </button>
    );

    return (
        <div className="min-h-screen bg-slate-950 text-white flex flex-col">
            {/* Header with Progress */}
            <div className="p-6 border-b border-slate-900 sticky top-0 bg-slate-950/80 backdrop-blur z-10">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-sm font-bold text-slate-400 uppercase tracking-wider">Setup Wizard</h2>
                    <span className="text-xs bg-slate-800 px-2 py-1 rounded text-slate-400">Step {step + 1} of 6</span>
                </div>
                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-coffee-500"
                        initial={{ width: 0 }}
                        animate={{ width: `${((step + 1) / 6) * 100}%` }}
                    />
                </div>
            </div>

            <div className="flex-1 p-6 flex flex-col items-center justify-center max-w-md mx-auto w-full">
                <AnimatePresence mode='wait'>

                    {/* STEP 0: INTRO */}
                    {step === STEPS.INTRO && (
                        <motion.div
                            key="intro"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="text-center w-full"
                        >
                            <div className="w-40 h-40 mx-auto mb-8 relative">
                                <div className="absolute inset-0 bg-coffee-500/10 rounded-full animate-pulse"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Smartphone size={64} className="text-coffee-400" />
                                </div>
                                <div className="absolute -right-2 -bottom-2 bg-slate-800 p-2 rounded-full border border-slate-700">
                                    <Wifi size={24} className="text-white" />
                                </div>
                            </div>

                            <h1 className="text-2xl font-bold mb-4">Connetti la tua Macchina</h1>
                            <p className="text-slate-400 mb-8">
                                Assicurati che la macchina sia accesa. Tieni premuto il tasto <strong className="text-white">PROG</strong> per 5 secondi finché il LED blu non lampeggia.
                            </p>

                            <button
                                onClick={() => setStep(STEPS.SCANNING)}
                                className="w-full py-4 bg-coffee-600 hover:bg-coffee-500 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95"
                            >
                                Cerca Dispositivi <ArrowRight size={20} />
                            </button>
                        </motion.div>
                    )}

                    {/* STEP 1: SCANNING */}
                    {step === STEPS.SCANNING && (
                        <motion.div
                            key="scanning"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="text-center w-full"
                        >
                            <div className="mb-8 relative">
                                <div className="w-24 h-24 border-4 border-coffee-500/30 border-t-coffee-500 rounded-full animate-spin mx-auto"></div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Wifi size={32} className="text-slate-600" />
                                </div>
                            </div>
                            <h2 className="text-xl font-bold mb-2">Cerco macchine nei paraggi...</h2>
                            <p className="text-slate-500 mb-8">Resta vicino al dispositivo (max 2m)</p>

                            <div className="space-y-3 w-full">
                                {scannedNetworks.length === 0 ? (
                                    <p className="text-sm text-slate-600 italic">Scansione in corso...</p>
                                ) : (
                                    scannedNetworks.map((net, i) => (
                                        <AvailableNetwork
                                            key={i}
                                            ssid={net.ssid}
                                            signal={net.signal}
                                            onSelect={() => {
                                                setSelectedNetwork(net);
                                                setStep(STEPS.SELECT_NETWORK);
                                            }}
                                        />
                                    ))
                                )}
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 2: SELECT HOME WIFI */}
                    {step === STEPS.SELECT_NETWORK && (
                        <motion.div
                            key="select-network"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="w-full"
                        >
                            <div className="mb-6">
                                <h2 className="text-xl font-bold mb-1">Seleziona Rete WiFi</h2>
                                <p className="text-slate-400 text-sm">A quale rete deve collegarsi la macchina <strong>{selectedNetwork?.ssid}</strong>?</p>
                            </div>

                            <div className="space-y-2 mb-8">
                                {['Casa_WiFi_2.4G', 'Ufficio_Guest', 'Fastweb_A1B2'].map(ssid => (
                                    <button
                                        key={ssid}
                                        onClick={() => setStep(STEPS.WIFI_CREDS)}
                                        className="w-full p-4 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-xl flex items-center gap-3 transition-colors"
                                    >
                                        <Router size={20} className="text-slate-500" />
                                        <span className="font-medium">{ssid}</span>
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 3: WIFI PASSWORD */}
                    {step === STEPS.WIFI_CREDS && (
                        <motion.div
                            key="creds"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -50 }}
                            className="w-full"
                        >
                            <h2 className="text-xl font-bold mb-2">Password WiFi</h2>
                            <p className="text-slate-400 mb-6">Inserisci la password per completare il setup.</p>

                            <div className="space-y-4">
                                <input
                                    type="password"
                                    value={wifiPassword}
                                    onChange={(e) => setWifiPassword(e.target.value)}
                                    className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-4 text-lg outline-none focus:border-coffee-500 focus:ring-1 focus:ring-coffee-500 transition-all placeholder:text-slate-600"
                                    placeholder="Password rete WiFi"
                                    autoFocus
                                />

                                <div className="flex gap-2 text-xs text-orange-400 bg-orange-950/30 p-3 rounded-lg border border-orange-900/50">
                                    <AlertCircle size={14} className="shrink-0 mt-0.5" />
                                    <p>Assicurati che la password sia corretta. La macchina si riavvierà dopo il salvataggio.</p>
                                </div>
                            </div>

                            <div className="mt-8 flex gap-4">
                                <button
                                    onClick={() => setStep(STEPS.SELECT_NETWORK)}
                                    className="flex-1 py-4 text-slate-400 font-bold"
                                >
                                    Indietro
                                </button>
                                <button
                                    onClick={() => setStep(STEPS.CONNECTING)}
                                    disabled={!wifiPassword}
                                    className="flex-[2] py-4 bg-white text-slate-950 rounded-xl font-bold disabled:opacity-50 hover:bg-slate-200 transition-colors"
                                >
                                    Connetti
                                </button>
                            </div>
                        </motion.div>
                    )}

                    {/* STEP 4: CONNECTING */}
                    {step === STEPS.CONNECTING && (
                        <motion.div
                            key="connecting"
                            className="text-center w-full"
                        >
                            <div className="relative w-32 h-32 mx-auto mb-8">
                                <svg className="w-full h-full" viewBox="0 0 100 100">
                                    <circle cx="50" cy="50" r="45" fill="none" stroke="#1e293b" strokeWidth="8" />
                                    <motion.circle
                                        cx="50" cy="50" r="45" fill="none" stroke="#a18072" strokeWidth="8"
                                        strokeDasharray="283"
                                        strokeDashoffset={283 - (283 * connectionProgress) / 100}
                                        strokeLinecap="round"
                                    />
                                </svg>
                                <div className="absolute inset-0 flex items-center justify-center font-bold text-xl">
                                    {Math.round(connectionProgress)}%
                                </div>
                            </div>

                            <h2 className="text-xl font-bold mb-2">Configurazione in corso...</h2>
                            <p className="text-slate-400 animate-pulse">Invio credenziali alla macchina</p>
                        </motion.div>
                    )}

                    {/* STEP 5: SUCCESS */}
                    {step === STEPS.SUCCESS && (
                        <motion.div
                            key="success"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-center w-full"
                        >
                            <div className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl shadow-green-500/30">
                                <Check size={48} className="text-slate-950" />
                            </div>

                            <h1 className="text-3xl font-bold mb-2">Tutto pronto!</h1>
                            <p className="text-slate-400 mb-8">La macchina è ora collegata al cloud e pronta all'uso.</p>

                            <button
                                onClick={() => navigate('/dashboard')}
                                className="w-full py-4 bg-white text-slate-950 rounded-xl font-bold shadow-xl hover:scale-105 transition-transform"
                            >
                                Vai alla Dashboard
                            </button>
                        </motion.div>
                    )}

                </AnimatePresence>
            </div>

        </div>
    );
}
