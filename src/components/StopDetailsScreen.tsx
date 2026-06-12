import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, 
  Navigation, 
  MapPin, 
  Accessibility, 
  Bell, 
  BellRing, 
  Check, 
  Umbrella, 
  Armchair, 
  Lightbulb, 
  ChevronLeft,
  Clock,
  AlertTriangle,
  Map,
  X
} from 'lucide-react';
import { Stop, Arrival } from '../types';

interface StopDetailsScreenProps {
  stop: Stop;
  arrivals: Arrival[];
  onToggleFavorite: (stopId: string) => void;
  onBackToMap?: () => void;
}

export default function StopDetailsScreen({
  stop,
  arrivals: initialArrivals,
  onToggleFavorite,
  onBackToMap
}: StopDetailsScreenProps) {
  const [arrivals, setArrivals] = useState<Arrival[]>(initialArrivals);
  const [countdown, setCountdown] = useState<number>(12);
  const [notifiedArrivals, setNotifiedArrivals] = useState<Record<string, boolean>>({});
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Synchronize internal state with changes to props
  useEffect(() => {
    setArrivals(initialArrivals);
  }, [initialArrivals]);

  // Handle countdown timer ticking
  useEffect(() => {
    const interval = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          // Trigger slight arrival time updates to simulate real data sync!
          setArrivals((oldArrivals) => 
            oldArrivals.map((arr) => {
              const chance = Math.random();
              if (chance > 0.6) {
                const newMin = Math.max(1, arr.minutes - 1);
                return {
                  ...arr,
                  minutes: newMin,
                  dueTime: newMin === 1 ? 'Approaching' : arr.dueTime
                };
              }
              return arr;
            })
          );
          return 15; // reset countdown to 15
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Set up toast timed close
  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 3000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  const handleToggleNotify = (arrivalId: string, routeId: string) => {
    const alreadyNotified = notifiedArrivals[arrivalId];
    setNotifiedArrivals(prev => ({
      ...prev,
      [arrivalId]: !alreadyNotified
    }));

    if (!alreadyNotified) {
      setToastMessage(`Commute alert set! 2-minute notification active for ${routeId}.`);
    } else {
      setToastMessage(`Cancelled notification for ${routeId}.`);
    }
  };

  const handleGetDirections = () => {
    setToastMessage(`Calculating route to ${stop.name}... Estimated walk: ${stop.distance}.`);
  };

  return (
    <div className="relative flex-grow pb-24 overflow-y-auto no-scrollbar max-w-2xl mx-auto h-[calc(100vh-120px)] bg-slate-50 text-on-background select-none font-sans">
      
      {/* Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 left-4 right-4 md:left-auto md:right-10 md:w-96 z-50 bg-primary text-white p-4 rounded-2xl shadow-xl flex items-start justify-between border border-white/10"
          >
            <div className="flex items-start gap-2.5">
              <Clock size={18} className="shrink-0 mt-0.5 text-secondary-container text-yellow-300" />
              <div className="text-xs font-semibold leading-relaxed">
                {toastMessage}
              </div>
            </div>
            <button onClick={() => setToastMessage(null)} className="text-white/80 p-0.5 hover:text-white">
              <X size={14} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Back button header */}
      <div className="p-4 bg-white/95 backdrop-blur-md flex items-center justify-between border-b border-outline-variant/60 sticky top-0 z-30">
        <button 
          onClick={onBackToMap}
          className="flex items-center gap-1.5 text-primary font-bold text-xs hover:text-primary-hover active:scale-95 transition-transform"
        >
          <ChevronLeft size={18} />
          <span>Go Back to Map</span>
        </button>
        <div className="flex items-center gap-1.5 text-slate-400 font-mono text-[10px] tracking-wider uppercase">
          <Map size={12} />
          <span>{stop.id} Station</span>
        </div>
      </div>

      {/* Hero Map Section with subtle imagery style */}
      <div className="relative w-full h-64 bg-slate-900 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center transition-all duration-700 opacity-60 scale-102" 
          style={{ 
            backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCq45fpMZLFx7Vk69HF8OP0mipIz1EfEFXblZGtrDNGX8u8dV1cTPDsmZME7-1y7BmGInW2c4rQhGLXXxat-A2i5gj72MMjiaYGFPY4W1e8HYmILvJD5ulOhAjpyrj6eB-mq1ofoJvF8Kas0m8Lec1RAZom8SnRbW7-0xg-EpqY3vQIFiZ47ppvCYxhu_nc-TKVmBAgBNcTZQM-Phcs8xndfBTDpXGNFJZXjkpWHXdtYVrh8hCwkBDhtIteqO4uIq93mUUy7_2mAW_s')" 
          }}
        />
        {/* Shadow overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/30 to-transparent"></div>
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-slate-50 to-transparent"></div>
        
        {/* Map Marker Overlay */}
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
          <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center border-4 border-white shadow-xl">
            <MapPin size={22} className="text-white fill-white" />
          </div>
        </div>

        {/* Floating Custom Stop Title Details Card */}
        <div className="absolute bottom-6 left-4 right-4">
          <div className="bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-outline-variant/60 flex justify-between items-center">
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <span className="bg-blue-100 text-blue-800 font-bold text-[9px] px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                  {stop.zone}
                </span>
                <span className="text-slate-400 font-mono text-[10px]">
                  {stop.id}
                </span>
              </div>
              <h2 className="font-headline font-bold text-lg md:text-xl text-on-surface leading-tight text-slate-950">
                {stop.name}
              </h2>
            </div>
            
            <div className="flex flex-col items-end gap-1 shrink-0">
              <span className="text-slate-400 text-[9px] font-bold uppercase tracking-wider">Scheduler</span>
              <div className="flex items-center gap-1.5 px-2 py-0.5 bg-emerald-100 rounded-full">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                <span className="text-emerald-700 font-extrabold text-[9px] uppercase tracking-wider">Live</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stop Actions bar with premium micro-interactions */}
      <div className="px-4 mt-4 grid grid-cols-2 gap-3.5">
        
        {/* Toggle Favorites */}
        <button 
          onClick={() => onToggleFavorite(stop.id)}
          className={`h-11 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 shadow-sm border ${
            stop.favorite 
              ? 'bg-blue-50 text-primary border-blue-200' 
              : 'bg-white text-slate-700 border-outline-variant hover:bg-slate-50'
          } font-semibold text-xs uppercase tracking-wider`}
        >
          <Star size={16} className={stop.favorite ? "fill-primary text-primary" : "text-slate-400"} />
          <span>
            {stop.favorite ? 'Saved Station' : 'Save Station'}
          </span>
        </button>

        {/* Directions */}
        <button 
          onClick={handleGetDirections}
          className="bg-primary text-white hover:bg-primary-hover h-11 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-95 font-semibold text-xs uppercase tracking-wider shadow-sm"
        >
          <Navigation size={15} className="rotate-45" />
          <span>Get Directions</span>
        </button>
      </div>

      {/* Live Arrivals Column */}
      <div className="mt-6 px-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-headline font-bold text-sm text-slate-900 tracking-tight">Active Schedule Listings</h3>
          <span className="text-outline text-xs font-semibold flex items-center gap-1.5 bg-slate-100 px-2.5 py-1 rounded-full text-slate-600">
            <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full animate-pulse"></span>
            Sync in <strong className="text-primary font-bold">{countdown}s</strong>
          </span>
        </div>

        {/* Arrival List Container */}
        <div className="space-y-3">
          {arrivals.map((arr) => {
            const hasNotify = notifiedArrivals[arr.id];
            const isDelayed = arr.routeType === 'Delayed';

            return (
              <div 
                key={arr.id}
                className={`border rounded-2xl p-4 flex items-center justify-between group hover:shadow-md transition-all bg-white border-outline-variant/60`}
                id={`arrival-card-${arr.id}`}
              >
                <div className="flex items-center gap-3.5">
                  {/* Route circular logo style */}
                  <div className="flex flex-col items-center">
                    <div className={`font-headline text-sm font-extrabold px-3 py-2 rounded-xl min-w-[56px] text-center shadow-inner ${
                      isDelayed 
                        ? 'bg-slate-100 text-slate-700 border border-slate-200' 
                        : 'bg-primary text-white'
                    }`}>
                      {arr.routeId}
                    </div>
                    <span className="text-outline text-[9px] font-bold uppercase tracking-wider mt-1 font-sans">
                      {arr.routeType}
                    </span>
                  </div>

                  {/* Destination Information */}
                  <div>
                    <span className="text-slate-400 text-[10px] font-semibold uppercase tracking-wider block">Heading To</span>
                    <h4 className="font-headline font-bold text-xs text-slate-850 leading-tight">
                      {arr.destination}
                    </h4>
                    
                    {/* Accessibility and Delay details */}
                    <div className="flex items-center gap-1.5 mt-1">
                      {isDelayed ? (
                        <div className="flex items-center gap-1 text-red-500 font-bold text-[10px]">
                          <AlertTriangle size={12} className="shrink-0" />
                          <span>{arr.statusText || 'Minor Delay'}</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1 text-slate-400 text-[10px]">
                          <Accessibility size={11} className="text-primary" />
                          <span>{arr.statusText || 'Wheelchair Access'}</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                {/* Timing actions right-side block */}
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <div className="text-right">
                    <p className={`font-headline text-lg font-black leading-none ${
                      isDelayed ? 'text-red-500' : 'text-primary'
                    }`}>
                      {arr.minutes} <span className="text-xs font-semibold text-outline">min</span>
                    </p>
                    <p className="text-[9px] text-slate-400 font-medium mt-1 font-mono">Due: {arr.dueTime}</p>
                  </div>

                  {/* Notify Action Button */}
                  <button 
                    onClick={() => handleToggleNotify(arr.id, arr.routeId)}
                    className={`px-3 py-1 rounded-lg flex items-center gap-1 text-[10px] font-bold uppercase tracking-wide active:scale-95 transition-all ${
                      hasNotify 
                        ? 'bg-blue-600 text-white' 
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {hasNotify ? (
                      <>
                        <Check size={11} />
                        <span>Enabled</span>
                      </>
                    ) : (
                      <>
                        <Bell size={11} />
                        <span>Alert Me</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Station Comfort & Shelter Amenities Dashboard */}
      <div className="mt-8 px-4 pb-12">
        <h3 className="font-headline font-bold text-sm text-slate-900 mb-3.5">
          Station Comfort & Amenities
        </h3>
        
        <div className="grid grid-cols-3 gap-3.5">
          {/* Shelter */}
          <div className={`rounded-2xl p-3.5 flex flex-col items-center text-center border transition-all ${
            stop.shelter 
              ? 'bg-blue-50/50 border-blue-100 text-primary' 
              : 'bg-white border-outline-variant/60 text-slate-300 opacity-55'
          }`}>
            <Umbrella size={22} className="mb-1.5" />
            <span className="font-semibold text-[11px] uppercase tracking-wider block">Shelter</span>
          </div>

          {/* Seating */}
          <div className={`rounded-2xl p-3.5 flex flex-col items-center text-center border transition-all ${
            stop.seating 
              ? 'bg-blue-50/50 border-blue-100 text-primary' 
              : 'bg-white border-outline-variant/60 text-slate-300 opacity-55'
          }`}>
            <Armchair size={22} className="mb-1.5" />
            <span className="font-semibold text-[11px] uppercase tracking-wider block">
              {stop.seating ? 'Seating' : 'No Seating'}
            </span>
          </div>

          {/* Lit Stop Lighting indicators */}
          <div className={`rounded-2xl p-3.5 flex flex-col items-center text-center border transition-all ${
            stop.litStop 
              ? 'bg-blue-50/50 border-blue-100 text-primary' 
              : 'bg-white border-outline-variant/60 text-slate-300 opacity-55'
          }`}>
            <Lightbulb size={22} className="mb-1.5" />
            <span className="font-semibold text-[11px] uppercase tracking-wider block">Lit Stop</span>
          </div>
        </div>
      </div>

    </div>
  );
}
