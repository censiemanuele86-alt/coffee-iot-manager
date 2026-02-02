import React, { useState } from 'react';
import { Coffee, Lock, Unlock, Power, Activity, Thermometer, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Dashboard() {
    const [machineState, setMachineState] = useState({
        status: 'online', // online, offline, blocked
        temp: 93,
        coffeesTotal: 1242,
        isHeating: true
    });

    const [isLoading, setIsLoading] = useState(false);

    const toggleBlock = () => {
        setIsLoading(true);
        // Simulate network delay for IoT command where we send the command to the machine
        setTimeout(() => {
            setMachineState(prev => ({
                ...prev,
                status: prev.status === 'blocked' ? 'online' : 'blocked'
            }));
            setIsLoading(false);
        }, 1500);
    };

    const isBlocked = machineState.status === 'blocked';

    return (
        <div className="min-h-screen bg-slate-950 text-white p-6">
            <header className="flex justify-between items-center mb-8">
                <h1 className="text-2xl font-bold flex items-center gap-3">
                    <Coffee className="text-coffee-500" />
                    Dashboard
                </h1>
                <div className="flex items-center gap-3 bg-slate-900 px-4 py-2 rounded-full border border-slate-800">
                    <div className={`w-2 h-2 rounded-full ${machineState.status === 'online' ? 'bg-green-500 animate-pulse' : machineState.status === 'blocked' ? 'bg-red-500' : 'bg-slate-500'}`} />
                    <span className="text-sm font-medium uppercase tracking-wider text-slate-400">
                        {machineState.status === 'online' ? 'Connesso' : machineState.status === 'blocked' ? 'Bloccato' : 'Offline'}
                    </span>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Main Status Card */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 relative overflow-hidden">
                        {/* Background decorative elements */}
                        <div className="absolute top-0 right-0 w-64 h-64 bg-coffee-600/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none" />

                        <div className="relative z-10">
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <h2 className="text-3xl font-bold mb-1">Macchina Principale</h2>
                                    <p className="text-slate-400 font-mono">ID: XJ-900-PRO</p>
                                </div>
                                {isBlocked && (
                                    <div className="bg-red-500/10 border border-red-500/20 text-red-500 px-4 py-2 rounded-lg flex items-center gap-2">
                                        <Lock size={16} />
                                        <span className="font-bold text-sm">BLOCCO AMMINISTRATIVO</span>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                                <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/50">
                                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                                        <Activity size={16} />
                                        <span className="text-xs uppercase font-bold">Erogazioni</span>
                                    </div>
                                    <p className="text-2xl font-bold">{machineState.coffeesTotal}</p>
                                </div>
                                <div className="bg-slate-950/50 p-4 rounded-2xl border border-slate-800/50">
                                    <div className="flex items-center gap-2 text-slate-400 mb-2">
                                        <Thermometer size={16} />
                                        <span className="text-xs uppercase font-bold">Temperatura</span>
                                    </div>
                                    <p className="text-2xl font-bold">{machineState.temp}°C</p>
                                </div>
                            </div>

                            <div className="flex flex-col sm:flex-row gap-4">
                                <button
                                    onClick={toggleBlock}
                                    disabled={isLoading}
                                    className={`flex-1 py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg
                    ${isBlocked
                                            ? 'bg-slate-800 hover:bg-slate-700 text-white'
                                            : 'bg-red-500 hover:bg-red-600 text-white shadow-red-900/20'
                                        }
                    ${isLoading ? 'opacity-70 cursor-wait' : ''}
                  `}
                                >
                                    {isLoading ? (
                                        <span className="animate-spin mr-2">⏳</span>
                                    ) : isBlocked ? (
                                        <><Unlock size={20} /> Sblocca Dispositivo</>
                                    ) : (
                                        <><Lock size={20} /> Blocca Dispositivo</>
                                    )}
                                </button>

                                <button className="flex-1 py-4 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl font-bold flex items-center justify-center gap-2 transition-colors">
                                    <Power size={20} /> Riavvia Sistema
                                </button>
                            </div>
                        </div>

                        {/* Blocked Overlay Effect */}
                        <AnimatePresence>
                            {isBlocked && (
                                <motion.div
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    exit={{ opacity: 0 }}
                                    className="absolute inset-0 bg-slate-950/60 backdrop-blur-[2px] z-0 flex items-center justify-center pointer-events-none"
                                >
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                    {/* Recent Activity Log */}
                    <div className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
                        <h3 className="font-bold text-lg mb-4">Log Attività</h3>
                        <div className="space-y-4">
                            {[
                                { time: '10:42', text: 'Erogazione Caffè Lungo', type: 'coffee' },
                                { time: '09:15', text: 'Pulizia Automatica', type: 'maintenance' },
                                { time: '08:00', text: 'Accensione Programmatica', type: 'system' }
                            ].map((log, i) => (
                                <div key={i} className="flex items-center gap-4 text-sm border-b border-slate-800/50 pb-3 last:border-0 last:pb-0">
                                    <span className="text-slate-500 font-mono">{log.time}</span>
                                    <span className="text-slate-300">{log.text}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Side Panel for Stats */}
                <div className="bg-slate-900 rounded-3xl p-6 border border-slate-800 h-fit">
                    <h3 className="font-bold text-lg mb-6">Manutenzione</h3>

                    <div className="space-y-6">
                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-400">Filtro Acqua</span>
                                <span className="text-white font-bold">85%</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div className="w-[85%] h-full bg-blue-500 rounded-full" />
                            </div>
                        </div>

                        <div>
                            <div className="flex justify-between text-sm mb-2">
                                <span className="text-slate-400">Ciclo Decalcificazione</span>
                                <span className="text-orange-400 font-bold">In Scadenza</span>
                            </div>
                            <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                                <div className="w-[90%] h-full bg-orange-500 rounded-full" />
                            </div>
                            <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                                <AlertTriangle size={12} /> Richiesto tra 50 erogazioni
                            </p>
                        </div>

                        <div className="pt-6 border-t border-slate-800">
                            <button className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-blue-400 text-sm font-bold rounded-xl transition-colors">
                                Ordina Ricambi
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
