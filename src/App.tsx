import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bus, 
  Settings, 
  Map as MapIcon, 
  Route as RouteIcon, 
  MapPin, 
  Bell, 
  CheckCircle,
  Activity,
  Info,
  Clock,
  X
} from 'lucide-react';

import MapScreen from './components/MapScreen';
import StopDetailsScreen from './components/StopDetailsScreen';
import RouteSearchScreen from './components/RouteSearchScreen';
import AlertsScreen from './components/AlertsScreen';
import SettingsModal from './components/SettingsModal';

import { Stop, Route, Arrival, MonitoredRoute } from './types';
import { 
  INITIAL_STOPS, 
  INITIAL_ROUTES, 
  INITIAL_ARRIVALS, 
  INITIAL_MONITORED_ROUTES 
} from './data';

export default function App() {
  // Navigation Routing States
  const [activeTab, setActiveTab] = useState<'map' | 'routes' | 'stops' | 'alerts'>('map');
  const [selectedStopId, setSelectedStopId] = useState<string>('#4829'); // "Lexington & 53rd St"
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Primary Domain States
  const [stops, setStops] = useState<Stop[]>(INITIAL_STOPS);
  const [routes, setRoutes] = useState<Route[]>(INITIAL_ROUTES);
  const [allArrivals, setAllArrivals] = useState<Record<string, Arrival[]>>(INITIAL_ARRIVALS);
  const [monitoredRoutes, setMonitoredRoutes] = useState<MonitoredRoute[]>(INITIAL_MONITORED_ROUTES);

  // Configuration / Simulation states
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [transitCity, setTransitCity] = useState('New York MTA');
  const [simulationActive, setSimulationActive] = useState(true);

  // App-wide Custom Toast feedback
  const [appToast, setAppToast] = useState<string | null>(null);

  useEffect(() => {
    if (appToast) {
      const timer = setTimeout(() => setAppToast(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [appToast]);

  // Simulation schedule loop ticker
  useEffect(() => {
    if (!simulationActive) return;

    const interval = setInterval(() => {
      // Loop arrivals and decrement minutes
      setAllArrivals((prevAll) => {
        const nextAll = { ...prevAll };
        Object.keys(nextAll).forEach((stopKey) => {
          nextAll[stopKey] = nextAll[stopKey].map((arr) => {
            const nextMin = arr.minutes - 1;
            if (nextMin <= 0) {
              // Wrap-around to simulate another transit bus on interval
              const randomNext = Math.floor(Math.random() * 8) + 12;
              const originalHourStr = arr.dueTime.split(':')[0];
              const nextHour = parseInt(originalHourStr) || 14;
              const nextMinutes = Math.floor(Math.random() * 59);
              return {
                ...arr,
                minutes: randomNext,
                dueTime: `${nextHour}:${nextMinutes.toString().padStart(2, '0')}`
              };
            }
            return { ...arr, minutes: nextMin };
          });
        });
        return nextAll;
      });

      // Update nextArrivalMin in the stops array based on the top arrivals
      setStops((prevStops) => {
        return prevStops.map((stop) => {
          const stopArrivals = allArrivals[stop.id] || [];
          if (stopArrivals.length > 0) {
            const earliest = [...stopArrivals].sort((a, b) => a.minutes - b.minutes)[0];
            return {
              ...stop,
              nextArrivalMin: earliest.minutes
            };
          }
          return stop;
        });
      });

    }, 30000); // Ticks every 30 seconds

    return () => clearInterval(interval);
  }, [simulationActive, allArrivals]);

  // Handle Stop Selection
  const handleSelectStop = (stopId: string) => {
    setSelectedStopId(stopId);
    setActiveTab('stops');
  };

  // Toggle stop favorite
  const handleToggleFavorite = (stopId: string) => {
    setStops(prev => prev.map(stop => {
      if (stop.id === stopId) {
        return { ...stop, favorite: !stop.favorite };
      }
      return stop;
    }));
  };

  // Reset demo databases
  const handleResetData = () => {
    setStops(INITIAL_STOPS);
    setRoutes(INITIAL_ROUTES);
    setAllArrivals(INITIAL_ARRIVALS);
    setMonitoredRoutes(INITIAL_MONITORED_ROUTES);
    setAppToast("Databases reset to initial schedule listings.");
  };

  // Resolve current active stop
  const currentStop = stops.find(s => s.id === selectedStopId) || stops[0];
  const currentArrivals = allArrivals[selectedStopId] || allArrivals[currentStop.id] || [];

  return (
    <div className="bg-slate-100 text-on-surface font-sans min-h-screen flex flex-col overflow-x-hidden relative">
      
      {/* Top Application Header bar */}
      <header className="w-full top-0 sticky z-40 bg-white/95 backdrop-blur-md border-b border-outline-variant/60 flex justify-between items-center px-4 py-2 h-14 shadow-sm">
        {/* Logo and Brand */}
        <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => {
          setActiveTab('map');
          setSearchQuery('');
        }}>
          <div className="w-8 h-8 rounded-xl bg-primary text-white flex items-center justify-center shadow-md">
            <Bus className="stroke-[2.5px]" size={16} />
          </div>
          <h1 className="font-headline text-sm font-extrabold tracking-tight text-primary leading-none">
            Transit Tracker
          </h1>
        </div>
        
        {/* Settings Button */}
        <button 
          onClick={() => setSettingsOpen(true)}
          className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-50 border border-outline-variant hover:bg-slate-100 transition-colors active:scale-95 duration-100 cursor-pointer"
          title="Open preferences modal"
        >
          <Settings className="text-slate-600" size={16} />
        </button>
      </header>

      {/* App Wide Toast system */}
      <AnimatePresence>
        {appToast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-xl flex items-center justify-between border border-white/10 max-w-sm mx-auto"
          >
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-primary-container text-blue-400 shrink-0" />
              <span className="text-[11px] font-semibold">{appToast}</span>
            </div>
            <button onClick={() => setAppToast(null)} className="text-white/60 p-1 hover:text-white shrink-0">
              <X size={12} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Tab Screen Area */}
      <main className="flex-grow w-full relative overflow-hidden bg-slate-100">
        <AnimatePresence mode="wait">
          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <MapScreen 
                stops={stops}
                onSelectStop={handleSelectStop}
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
              />
            </motion.div>
          )}

          {activeTab === 'routes' && (
            <motion.div
              key="routes"
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.15 }}
              className="w-full h-full"
            >
              <RouteSearchScreen 
                routes={routes}
                onSelectRouteStop={(stopName) => {
                  const matched = stops.find(s => s.name.toLowerCase().includes(stopName.toLowerCase()));
                  if (matched) {
                    handleSelectStop(matched.id);
                  } else {
                    setAppToast(`Tracking live arrivals for ${stopName} station.`);
                  }
                }}
              />
            </motion.div>
          )}

          {activeTab === 'stops' && (
            <motion.div
              key="stops"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
              className="w-full h-full"
            >
              <StopDetailsScreen 
                stop={currentStop}
                arrivals={currentArrivals}
                onToggleFavorite={handleToggleFavorite}
                onBackToMap={() => setActiveTab('map')}
              />
            </motion.div>
          )}

          {activeTab === 'alerts' && (
            <motion.div
              key="alerts"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="w-full h-full"
            >
              <AlertsScreen 
                monitoredRoutes={monitoredRoutes}
                setMonitoredRoutes={setMonitoredRoutes}
                allAvailableRoutes={routes}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Global Interactive Navigation Drawer */}
      <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-16 px-4 pb-safe bg-white border-t border-outline-variant/60 shadow-lg z-40">
        
        {/* Map Switch Tab */}
        <button 
          onClick={() => setActiveTab('map')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-1.5 transition-all text-center shrink-0 cursor-pointer ${
            activeTab === 'map' 
              ? 'text-primary font-bold bg-blue-50' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="nav-tab-map"
        >
          <MapIcon size={18} className={activeTab === 'map' ? 'stroke-[2.5px] text-primary' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Map</span>
        </button>

        {/* Routes Switch Tab */}
        <button 
          onClick={() => setActiveTab('routes')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-1.5 transition-all text-center shrink-0 cursor-pointer ${
            activeTab === 'routes' 
              ? 'text-primary font-bold bg-blue-50' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="nav-tab-routes"
        >
          <RouteIcon size={18} className={activeTab === 'routes' ? 'stroke-[2.5px] text-primary' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Routes</span>
        </button>

        {/* Stops Details Tab */}
        <button 
          onClick={() => setActiveTab('stops')}
          className={`flex flex-col items-center justify-center rounded-xl px-4 py-1.5 transition-all text-center shrink-0 cursor-pointer ${
            activeTab === 'stops' 
              ? 'text-primary font-bold bg-blue-50' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="nav-tab-stops"
        >
          <MapPin size={18} className={activeTab === 'stops' ? 'stroke-[2.5px] text-primary' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Stops</span>
        </button>

        {/* Alerts Settings Tab */}
        <button 
          onClick={() => setActiveTab('alerts')}
          className={`flex flex-col items-center justify-center rounded-xl px-5 py-1.5 transition-all text-center shrink-0 relative cursor-pointer ${
            activeTab === 'alerts' 
              ? 'text-primary font-bold bg-blue-50' 
              : 'text-slate-400 hover:text-slate-600'
          }`}
          id="nav-tab-alerts"
        >
          {/* Active indicator badge dot */}
          <span className="absolute top-1.5 right-6 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
          <Bell size={18} className={activeTab === 'alerts' ? 'stroke-[2.5px] text-primary' : ''} />
          <span className="text-[10px] font-bold uppercase tracking-wider mt-1">Alerts</span>
        </button>
      </nav>

      {/* Settings Modal */}
      <AnimatePresence>
        {settingsOpen && (
          <SettingsModal 
            isOpen={settingsOpen}
            onClose={() => setSettingsOpen(false)}
            transitCity={transitCity}
            setTransitCity={setTransitCity}
            simulationTicks={simulationActive}
            setSimulationTicks={setSimulationActive}
            onResetData={handleResetData}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
