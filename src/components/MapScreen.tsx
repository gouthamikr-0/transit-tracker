import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Mic, 
  Locate, 
  MapPin, 
  Navigation, 
  ChevronRight, 
  Bus,
  AlertTriangle,
  Info,
  CheckCircle,
  X
} from 'lucide-react';
import { Stop } from '../types';

interface MapScreenProps {
  stops: Stop[];
  onSelectStop: (stopId: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export default function MapScreen({ 
  stops, 
  onSelectStop,
  searchQuery,
  setSearchQuery 
}: MapScreenProps) {
  const [selectedBusId, setSelectedBusId] = useState<string | null>(null);
  const [userCenter, setUserCenter] = useState({ lat: 60, lng: 50 });
  const [simulatedPulse, setSimulatedPulse] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Filter stops based on search query
  const filteredStops = stops.filter(stop => 
    stop.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    stop.routes.some(r => r.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const handleLocateUser = () => {
    setSimulatedPulse(true);
    setTimeout(() => setSimulatedPulse(false), 2000);
    setUserCenter({ 
      lat: 58 + Math.random() * 4, 
      lng: 48 + Math.random() * 4 
    });
    showToast("Re-centered GPS on your current location.");
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="relative w-full h-[calc(100vh-120px)] overflow-hidden bg-slate-100 select-none">
      
      {/* Toast Overlay for Alerts replacement */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="absolute top-20 left-4 right-4 z-50 bg-primary text-white px-4 py-3 rounded-xl shadow-xl flex items-center justify-between border border-white/20 max-w-md mx-auto"
          >
            <div className="flex items-center gap-2">
              <CheckCircle size={16} className="text-secondary-container text-yellow-300" />
              <span className="text-xs font-semibold leading-tight">{toastMessage}</span>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-white/80 hover:text-white p-1">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Map Canvas Background Container */}
      <div className="absolute inset-0 z-0">
        <div 
          className="w-full h-full relative overflow-hidden transition-all duration-1000 ease-out"
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDhDn1E9P5wCHp4R8yJ8ltphlrSfJ9xikMgl15dGi5qHK9ZrU5ViCMOaOaIicRmdfUInLF_yXqAvh-vXJQWA0s8QZJLrYvcud4eibX4CZ1OuDlmYyu729141huijzF-d31LeiIuCSrwKvbpAKHT4rAW1LtcvaDnVcfkHtDHHL_aK_eDvJTeTjsYL0ALxGk8P6CUXkjfU0GSe2Q-7QYbLv6qlZrz4dU1KJM13Ct0t5IOuT_-LSVTeMFQYdpfZLphTUCWfZQV1SeD_cZx')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            transform: `scale(1.05)`,
            filter: "contrast(1.02) saturate(1.02)"
          }}
        >
          {/* Live Bus Icons (Interactable Overlay) */}
          
          {/* Route 42 Bus */}
          <div 
            onClick={() => setSelectedBusId('bus-42')}
            className="absolute cursor-pointer transition-transform hover:scale-110"
            style={{ top: '35%', left: '25%' }}
            id="marker-bus-42"
          >
            <div className="relative flex items-center">
              <div className="absolute w-10 h-10 -left-1 -top-1 rounded-full bg-primary/20 radar-ring pointer-events-none"></div>
              <div className="bg-primary text-white p-2.5 rounded-full shadow-lg border-2 border-white relative z-10 flex items-center justify-center">
                <Bus size={16} />
              </div>
              
              {/* Premium Floating Label next to bus */}
              <div className="ml-2 bg-white/90 backdrop-blur-sm border border-outline-variant/60 shadow-md py-0.5 px-2 rounded-lg text-[10px] font-bold text-primary flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>Bus 42</span>
              </div>
              
              {/* Floating Tooltip details */}
              <AnimatePresence>
                {selectedBusId === 'bus-42' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg shadow-xl border border-white/10 text-xs font-semibold whitespace-nowrap z-20 flex flex-col items-center gap-0.5"
                  >
                    <span className="text-primary-container text-blue-300 font-bold">Route 42 Express</span>
                    <span className="text-[10px] text-zinc-300">Status: On Time (Airport Bound)</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Route 7 Bus */}
          <div 
            onClick={() => setSelectedBusId('bus-7')}
            className="absolute cursor-pointer transition-transform hover:scale-110"
            style={{ top: '48%', right: '32%' }}
            id="marker-bus-7"
          >
            <div className="relative flex items-center">
              <div className="absolute w-10 h-10 -left-1 -top-1 rounded-full bg-orange-500/20 radar-ring pointer-events-none"></div>
              <div className="bg-amber-500 text-white p-2.5 rounded-full shadow-lg border-2 border-white relative z-10 flex items-center justify-center">
                <Bus size={16} />
              </div>
              
              {/* Premium Floating Label next to bus */}
              <div className="ml-2 bg-white/90 backdrop-blur-sm border border-outline-variant/60 shadow-md py-0.5 px-2 rounded-lg text-[10px] font-bold text-amber-700 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-ping"></span>
                <span>Bus 7</span>
              </div>
              
              {/* Floating Tooltip */}
              <AnimatePresence>
                {selectedBusId === 'bus-7' && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.9 }}
                    className="absolute -top-14 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-3 py-2 rounded-lg shadow-xl border border-white/10 text-xs font-semibold whitespace-nowrap z-20 flex flex-col items-center gap-0.5"
                  >
                    <span className="text-amber-300 font-bold">Route 7 Shuttle</span>
                    <span className="text-[10px] text-zinc-300">Status: Delayed 2 mins (Traffic)</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Dismiss triggers */}
          <div 
            className="absolute inset-0" 
            onClick={(e) => {
              if (e.target === e.currentTarget) {
                setSelectedBusId(null);
              }
            }}
          />

          {/* User Marker */}
          <div 
            className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-700 pointer-events-none"
            style={{ top: `${userCenter.lat}%`, left: `${userCenter.lng}%` }}
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute w-12 h-12 bg-primary/20 rounded-full animate-ping"></div>
              <div className="w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center border-2 border-primary">
                <div className="w-3.5 h-3.5 bg-primary rounded-full shadow-inner shadow-black/10"></div>
              </div>
            </div>
          </div>

          {/* Static Stops visual pins on map */}
          {stops.map(stop => (
            <div
              key={stop.id}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group"
              style={{ top: `${50 + stop.latOffset}%`, left: `${50 + stop.lngOffset}%` }}
              onClick={() => onSelectStop(stop.id)}
              id={`map-stop-${stop.id}`}
            >
              <div className="relative flex flex-col items-center">
                <div className="w-5 h-5 bg-white border-2 border-primary text-primary flex items-center justify-center rounded-full shadow-md hover:scale-125 transition-transform">
                  <MapPin size={10} className="fill-primary text-white" />
                </div>
                {/* Micro Tooltip */}
                <span className="absolute -top-7 bg-slate-900 text-white text-[10px] font-medium px-2 py-0.5 rounded shadow-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-white/10">
                  {stop.name}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Floating Search Bar (Structured layout matches Modern iOS guidelines) */}
      <div className="absolute top-4 inset-x-4 max-w-lg mx-auto z-20 px-1" id="search-container">
        <div className="bg-white/95 backdrop-blur-md shadow-lg rounded-2xl border border-outline-variant p-2 flex items-center gap-2.5 transition-all focus-within:border-primary focus-within:ring-2 focus-within:ring-primary/10">
          <Search size={20} className="text-outline ml-2 shrink-0 text-primary" />
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search routes, stops, or cities..."
            className="flex-1 bg-transparent border-none text-sm placeholder:text-outline py-1 focus:outline-none focus:ring-0 text-on-surface font-sans"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="text-[11px] text-primary font-semibold hover:text-primary-hover px-2 py-1 bg-primary/10 rounded-lg"
            >
              Clear
            </button>
          )}
          <div className="h-5 w-px bg-outline-variant shrink-0 mx-0.5"></div>
          <button 
            title="Voice Search Toggle"
            onClick={() => {
              setSearchQuery("Lexington");
              showToast("Applied voice command search: 'Lexington'");
            }}
            className="w-9 h-9 rounded-xl flex items-center justify-center hover:bg-slate-100 transition-colors text-primary"
            id="voice-search-btn"
          >
            <Mic size={18} />
          </button>
        </div>
      </div>

      {/* Floating Action Button for GPS Target Locator */}
      <div className="absolute right-4 bottom-52 md:bottom-56 z-20" id="location-fab">
        <button 
          onClick={handleLocateUser}
          className="w-12 h-12 bg-white/95 backdrop-blur-sm shadow-lg rounded-xl flex items-center justify-center border border-outline-variant text-primary active:scale-95 hover:bg-slate-50 transition-all hover:text-primary-hover hover:border-primary/40"
          title="Recenter GPS"
        >
          <Locate size={22} className={simulatedPulse ? "animate-spin" : ""} />
        </button>
      </div>

      {/* Slide-Up Nearby Stops Bottom Sheet / Container */}
      <div className="absolute bottom-4 inset-x-4 max-w-xl mx-auto z-20" id="nearby-stops-sheet">
        <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-outline-variant overflow-hidden">
          
          {/* Grab Handle accent to imply scrollability */}
          <div className="w-full flex justify-center pt-2 pb-1 bg-white/10">
            <div className="w-10 h-1 rounded-full bg-slate-300"></div>
          </div>

          {/* Header */}
          <div className="px-4 pb-3 flex items-center justify-between border-b border-outline-variant">
            <div className="flex items-center gap-2">
              <div className="p-1.5 bg-primary/10 rounded-lg text-primary">
                <Navigation size={15} className="transform rotate-45 fill-primary" />
              </div>
              <h2 className="font-headline font-bold text-sm text-on-surface">Nearby Departures</h2>
            </div>
            <span className="text-[11px] font-bold text-primary px-2.5 py-1 bg-primary/10 rounded-full">
              {filteredStops.length} {filteredStops.length === 1 ? 'stop' : 'stops'} nearby
            </span>
          </div>

          {/* List Content */}
          <div className="max-h-56 overflow-y-auto no-scrollbar divide-y divide-outline-variant">
            {filteredStops.length > 0 ? (
              filteredStops.map((stop) => (
                <div 
                  key={stop.id}
                  onClick={() => onSelectStop(stop.id)}
                  className="p-3.5 flex items-center justify-between hover:bg-slate-50/80 transition-colors cursor-pointer group"
                  id={`stop-list-item-${stop.id}`}
                >
                  <div className="flex gap-3">
                    <div className="flex flex-col items-center">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                        stop.id === '#4829' 
                          ? 'bg-primary text-white shadow-md' 
                          : 'bg-slate-100 text-slate-600'
                      }`}>
                        <MapPin size={18} />
                      </div>
                      <span className="text-[9px] font-bold text-outline mt-1 font-sans">{stop.distance}</span>
                    </div>

                    <div>
                      <h3 className="font-headline font-bold text-xs text-on-surface group-hover:text-primary transition-colors">
                        {stop.name}
                      </h3>
                      {/* Interactive Route Pills */}
                      <div className="flex flex-wrap gap-1.5 mt-1">
                        {stop.routes.map(route => {
                          const isSpecial = route === 'M15' || route === 'EX9';
                          return (
                            <span 
                              key={route}
                              className={`px-2 py-0.5 rounded-md text-[9px] font-extrabold tracking-wider uppercase ${
                                isSpecial 
                                  ? 'bg-amber-100 text-amber-800' 
                                  : 'bg-blue-100 text-blue-800 border border-blue-200'
                              }`}
                            >
                              {route}
                            </span>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Arrival timing indicator */}
                  <div className="text-right">
                    <span className={`font-headline text-lg font-extrabold tracking-tight block leading-none ${
                      stop.nextArrivalStatus === 'Delayed' ? 'text-red-500' : 'text-primary'
                    }`}>
                      {stop.nextArrivalMin} <span className="text-[10px] font-medium text-outline">min</span>
                    </span>
                    <span className={`text-[8px] font-bold uppercase tracking-wider block mt-1 ${
                      stop.nextArrivalStatus === 'Delayed' ? 'text-red-500' : 'text-outline'
                    }`}>
                      {stop.nextArrivalStatus}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="p-8 text-center text-outline">
                <p className="text-xs font-semibold">No transit stops match your search query.</p>
                <button 
                  onClick={() => setSearchQuery('')}
                  className="text-xs text-primary underline mt-2 font-bold"
                >
                  Clear search filters
                </button>
              </div>
            )}
          </div>

          {/* Footer Action */}
          <button 
            type="button"
            onClick={() => {
              showToast("Showing regional network connections.");
            }}
            className="w-full py-3.5 bg-slate-50 hover:bg-slate-100 text-primary font-bold text-xs hover:text-primary-hover active:bg-slate-100 transition-colors flex items-center justify-center gap-1.5 border-t border-outline-variant"
            id="view-all-nearby-transit"
          >
            <span>Explore All 24 Integrated Lines</span>
            <ChevronRight size={15} />
          </button>

        </div>
      </div>
    </div>
  );
}
