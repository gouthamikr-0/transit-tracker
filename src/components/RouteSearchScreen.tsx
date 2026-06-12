import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, 
  Clock, 
  MapPin, 
  AlertTriangle, 
  CheckCircle, 
  Map, 
  Eye, 
  Navigation,
  ChevronDown,
  ChevronUp,
  X
} from 'lucide-react';
import { Route } from '../types';

interface RouteSearchScreenProps {
  routes: Route[];
  onSelectRouteStop?: (stopName: string) => void;
}

export default function RouteSearchScreen({ 
  routes: initialRoutes,
  onSelectRouteStop 
}: RouteSearchScreenProps) {
  const [routes] = useState<Route[]>(initialRoutes);
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRouteId, setExpandedRouteId] = useState<string | null>('101'); // Route 101 expanded by default
  const [trackingRecord, setTrackingRecord] = useState<Record<string, boolean>>({
    '101': true,
    '88': true,
  });
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleToggleTrack = (routeId: string, e: React.MouseEvent) => {
    e.stopPropagation(); // prevent collapsing/expanding card
    const nextState = !trackingRecord[routeId];
    setTrackingRecord(prev => ({
      ...prev,
      [routeId]: nextState
    }));
    setToastMessage(nextState ? `GPS tracker enabled for Route ${routeId}` : `Disabled Route ${routeId} tracker`);
  };

  const handleHeaderClick = (routeId: string) => {
    setExpandedRouteId(prev => (prev === routeId ? null : routeId));
  };

  // Filter routes based on query
  const filteredRoutes = routes.filter(route => 
    route.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    route.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex-1 px-4 pt-6 pb-24 overflow-y-auto no-scrollbar max-w-2xl mx-auto h-[calc(100vh-120px)] bg-slate-50 select-none font-sans">
      
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 z-50 bg-primary text-white px-4 py-3 rounded-xl shadow-xl flex items-center justify-between border border-white/20 max-w-md mx-auto"
          >
            <span className="text-xs font-semibold">{toastMessage}</span>
            <button onClick={() => setToastMessage(null)} className="text-white/80 p-1">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Search Bar */}
      <section className="mb-6" id="route-search-bar">
        <div className="relative">
          <input 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a route or station..."
            className="w-full h-13 pl-12 pr-4 bg-white border-2 border-outline-variant/60 rounded-xl focus:border-primary focus:ring-0 focus:outline-none transition-all font-sans text-sm text-on-surface"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-primary" size={18} />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold bg-slate-100 text-outline px-2.5 py-1 rounded-lg hover:text-on-surface"
            >
              Clear
            </button>
          )}
        </div>
      </section>

      {/* Bento Layout / Container for Routes */}
      <div className="flex flex-col gap-4.5" id="routes-bento-grid">
        {filteredRoutes.length > 0 ? (
          filteredRoutes.map((route) => {
            const isExpanded = expandedRouteId === route.id;
            const isTracking = trackingRecord[route.id] || false;
            
            const isLive = route.status === 'Arriving' || route.status === 'Live';
            const isDelayed = route.status === 'Delayed';

            return (
              <div 
                key={route.id}
                className="bg-white border border-outline-variant/60 rounded-2xl overflow-hidden shadow-sm transit-card relative"
                id={`route-card-${route.id}`}
              >
                {/* Header button triggers expansion */}
                <div 
                  onClick={() => handleHeaderClick(route.id)}
                  className="p-4 flex items-center justify-between cursor-pointer hover:bg-slate-50/50 transition-colors"
                >
                  <div className="flex items-center gap-3.5">
                    {/* Route identification badge */}
                    <div className={`font-headline text-sm font-black px-3.5 py-2 rounded-xl text-center min-w-[58px] ${
                      isDelayed 
                        ? 'bg-slate-100 text-slate-700 border border-slate-200' 
                        : isLive && route.id === '88'
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : 'bg-primary text-white'
                    }`}>
                      {route.id}
                    </div>

                    <div>
                      <p className="font-headline text-xs font-bold text-on-surface">
                        {route.name}
                      </p>
                      
                      <div className="text-slate-400 text-[11px] flex items-center gap-1.5 mt-1 font-medium">
                        <Clock size={12} className="text-outline" />
                        <span>{route.subtitle}</span>
                        {route.type && (
                          <span className="bg-slate-100 font-extrabold text-[9px] px-1.5 py-0.5 rounded text-slate-600 uppercase tracking-widest font-sans">
                            {route.type}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Timing overview info columns */}
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className={`font-headline text-sm font-extrabold ${
                        isLive ? 'text-primary' : 'text-on-surface'
                      }`}>
                        {route.minutesAway} min
                      </p>
                      <p className={`text-[8px] font-bold uppercase tracking-wider ${
                        isLive ? 'text-primary' : 'text-slate-400'
                      }`}>
                        {route.status}
                      </p>
                    </div>
                    <div className="p-1 rounded-full bg-slate-100 hover:bg-slate-200 transition-colors">
                      {isExpanded ? <ChevronUp size={16} className="text-slate-500" /> : <ChevronDown size={16} className="text-slate-500" />}
                    </div>
                  </div>
                </div>

                {/* Expanded Sections */}
                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden border-t border-outline-variant/60 bg-slate-50/40"
                    >
                      {/* Mini Map Placeholder */}
                      <div className="h-44 w-full relative bg-slate-100 overflow-hidden">
                        <img 
                          className="w-full h-full object-cover opacity-80"
                          alt="Detailed Route Pathing Layout"
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6frsHo3jSGplxj2pVSBk3sTxUe2jAMH9EvB_MlN2JG0wdcDUBcVXZRVFLiPZQCKJdcoh5Ev8PLSmJgSBH05CYJK-ovUDvceZwxAh9PB-naxr0ykz72rH4MLGWW0j6aLMeb1IPHaExhkdnL7HjBAsni7iMS1KKL_k2pt_f8FR7bxIeIdIfTgLbfi6SWiFXRJyVjpr6LX4P3VblTSGAw6yBOt2JQC9kSni8k5JegjyZTtinCvXOCs0en6mflUCavpa5z7FCoS2SAigs"
                        />
                        <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-slate-100/60 to-transparent pointer-events-none"></div>

                        {/* Interactive Vector Path Overlay */}
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 160 pointer-events-none">
                          <path 
                            d="M 20 85 Q 120 20, 220 85 T 380 65" 
                            fill="none" 
                            stroke="#0f62fe" 
                            strokeWidth="5" 
                            strokeLinecap="round"
                          />
                          <circle cx="220" cy="85" r="7" fill="#0f62fe" stroke="white" strokeWidth="2.5" />
                          <circle cx="90" cy="51" r="5" fill="#fdd000" stroke="white" strokeWidth="1.5" />
                          <circle cx="310" cy="74" r="5" fill="#8d8d8d" stroke="white" strokeWidth="1.5" />
                        </svg>

                        {/* Floating Clickable Track Switch Toggle */}
                        <div className="absolute bottom-3 right-3 bg-white/95 backdrop-blur-md border border-outline-variant/60 rounded-2xl px-3 py-1.5 flex items-center gap-2 shadow-md">
                          <span className="font-sans font-bold text-[10px] text-slate-700 uppercase tracking-wider">Track vehicle</span>
                          
                          <button 
                            onClick={(e) => handleToggleTrack(route.id, e)}
                            className={`w-9 h-5 rounded-full relative cursor-pointer shadow-inner transition-colors ${
                              isTracking ? 'bg-primary' : 'bg-slate-200 border border-slate-300'
                            }`}
                            id={`track-toggle-${route.id}`}
                          >
                            <motion.div 
                              layout
                              transition={{ type: 'spring', stiffness: 700, damping: 30 }}
                              className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full ${
                                isTracking ? 'right-0.5' : 'left-0.5'
                              }`} 
                            />
                          </button>
                        </div>
                      </div>

                      {/* Display Alert direct warning if delayed */}
                      {route.delayText && (
                        <div className="m-3.5 p-3.5 bg-red-50 text-red-800 border border-red-200 rounded-xl flex gap-3 items-start">
                          <AlertTriangle className="shrink-0 text-red-600 mt-0.5" size={18} />
                          <div>
                            <h4 className="font-headline font-semibold text-xs leading-none">Service Delay Advisory</h4>
                            <p className="text-[11px] mt-1 leading-relaxed text-red-700/90">{route.delayText}</p>
                          </div>
                        </div>
                      )}

                      {/* List of upcoming stops */}
                      <div className="p-4 space-y-3 border-t border-outline-variant/50 bg-slate-50">
                        <p className="text-slate-400 text-[9px] font-bold uppercase tracking-widest leading-none mb-1">
                          Upcoming Station Estimates
                        </p>
                        
                        {route.upcomingStops.map((stop, sIdx) => {
                          const isFirst = sIdx === 0;
                          return (
                            <div 
                              key={stop.name}
                              onClick={() => onSelectRouteStop && onSelectRouteStop(stop.name)}
                              className="flex items-center justify-between cursor-pointer hover:bg-white/80 p-2 rounded-xl transition-all border border-transparent hover:border-outline-variant/40"
                            >
                              <div className="flex items-center gap-2.5">
                                <div className={`w-2.5 h-2.5 rounded-full border-2 ${
                                  isFirst ? 'bg-primary border-primary' : 'bg-white border-slate-300'
                                }`} />
                                <span className={`text-xs font-semibold ${
                                  isFirst ? 'text-primary font-bold' : 'text-slate-600'
                                }`}>
                                  {stop.name}
                                </span>
                              </div>
                              <span className={`text-xs font-bold ${
                                isFirst ? 'text-primary' : 'text-slate-400'
                              }`}>
                                {stop.minutes} mins
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })
        ) : (
          <div className="p-8 text-center bg-white rounded-2xl border border-outline-variant text-slate-400">
            <p className="font-bold text-xs">No active commute paths match "{searchQuery}"</p>
            <p className="text-[11px] mt-1 text-outline">Try typing 101, 42, Lakeside or Airport.</p>
          </div>
        )}

        {/* Global Standard Delays Announcement Block */}
        <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex gap-3.5 items-start mt-2">
          <AlertTriangle className="text-red-600 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-headline font-bold text-xs text-red-950">
              Logan Airport / Route 42 Alert
            </h3>
            <p className="text-[11px] text-red-800 leading-relaxed mt-1">
              Severe traffic jams expected near Logan Airport Harbor Tunnel due to repair work. Express connections are shifted by approximately 15 minutes.
            </p>
          </div>
        </div>

      </div>

    </div>
  );
}
