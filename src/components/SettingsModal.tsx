import React from 'react';
import { motion } from 'motion/react';
import { X, Moon, Sun, Sliders, RefreshCw, Globe, Pocket } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  transitCity: string;
  setTransitCity: (city: string) => void;
  simulationTicks: boolean;
  setSimulationTicks: (state: boolean) => void;
  onResetData: () => void;
}

export default function SettingsModal({
  isOpen,
  onClose,
  transitCity,
  setTransitCity,
  simulationTicks,
  setSimulationTicks,
  onResetData
}: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 20, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl border border-outline-variant/60 max-w-md w-full overflow-hidden text-on-surface font-sans"
      >
        {/* Header */}
        <div className="p-4 bg-primary text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sliders size={18} className="text-secondary-container" />
            <h3 className="font-headline font-bold text-sm tracking-wide">Transit Preferences</h3>
          </div>
          <button 
            onClick={onClose}
            className="text-white/80 hover:text-white p-1 rounded-full hover:bg-white/10 transition-colors"
            title="Close preferences modal"
          >
            <X size={18} />
          </button>
        </div>

        {/* Content options */}
        <div className="p-6 space-y-6">
          
          {/* Active region settings */}
          <div>
            <label className="text-[10px] font-extrabold text-primary uppercase tracking-widest block mb-2 font-headline">
              Select City Grid Region
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['New York MTA', 'Boston MBTA', 'San Francisco'].map((city) => {
                const isActive = transitCity === city;
                return (
                  <button
                    key={city}
                    onClick={() => setTransitCity(city)}
                    className={`p-3 rounded-xl border text-xs font-semibold transition-all text-center flex flex-col items-center justify-center gap-1 cursor-pointer ${
                      isActive 
                        ? 'border-primary bg-blue-50/50 text-primary font-bold' 
                        : 'border-outline-variant hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <Globe size={15} className={isActive ? "text-primary" : "text-slate-405"} />
                    <span className="text-[10px] whitespace-nowrap">{city}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simulation variables */}
          <div className="bg-slate-50 rounded-2xl p-4 border border-outline-variant/50">
            <h4 className="text-xs font-bold text-slate-800 font-headline block mb-1">
              Real-time Bus Simulator
            </h4>
            <p className="text-[10px] text-slate-500 leading-normal">
              Updates transit schedules and vehicle location coordinates automatically. Toggle off to freeze vehicle tracking updates.
            </p>
            
            <div className="mt-4 flex items-center justify-between border-t border-slate-200/60 pt-3">
              <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider">Simulator tracking status</span>
              
              <button 
                onClick={() => setSimulationTicks(!simulationTicks)}
                className={`w-9 h-5 rounded-full relative cursor-pointer shadow-inner transition-colors ${
                  simulationTicks ? 'bg-primary' : 'bg-slate-200 border border-slate-300'
                }`}
                title="Toggle Simulator state"
              >
                <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all ${
                  simulationTicks ? 'right-0.5' : 'left-0.5'
                }`} />
              </button>
            </div>
          </div>

          {/* System settings utility resetting triggers */}
          <div>
            <label className="text-[10px] font-extrabold text-primary uppercase tracking-widest block mb-2 font-headline">
              Administrative actions
            </label>
            <button
              onClick={() => {
                onResetData();
                onClose();
              }}
              className="w-full py-2.5 bg-slate-50 hover:bg-slate-100 text-primary font-bold text-xs rounded-xl flex items-center justify-center gap-2 transition-all border border-outline-variant cursor-pointer active:scale-98"
            >
              <RefreshCw size={13} />
              <span>Reset schedule databases</span>
            </button>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 flex justify-end gap-2 border-t border-slate-100">
          <button 
            onClick={onClose}
            className="px-4 py-2 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-hover transition-colors cursor-pointer"
          >
            Apply settings
          </button>
        </div>
      </motion.div>
    </div>
  );
}
