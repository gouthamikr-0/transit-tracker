import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  BellRing, 
  Navigation, 
  AlertTriangle, 
  Moon, 
  MoreVertical, 
  CheckCircle, 
  Plus, 
  Activity, 
  Trash2,
  X,
  Check,
  ToggleLeft,
  ToggleRight
} from 'lucide-react';
import { MonitoredRoute, Route } from '../types';

interface AlertsScreenProps {
  monitoredRoutes: MonitoredRoute[];
  setMonitoredRoutes: React.Dispatch<React.SetStateAction<MonitoredRoute[]>>;
  allAvailableRoutes: Route[];
}

export default function AlertsScreen({ 
  monitoredRoutes, 
  setMonitoredRoutes,
  allAvailableRoutes
}: AlertsScreenProps) {
  const [masterNotify, setMasterNotify] = useState(true);
  const [approachingStop, setApproachingStop] = useState(true);
  const [serviceDisruptions, setServiceDisruptions] = useState(true);
  const [lastDeparture, setLastDeparture] = useState(false);
  const [showAddModal, setShowAddModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleMasterChange = () => {
    const newState = !masterNotify;
    setMasterNotify(newState);
    setApproachingStop(newState);
    setServiceDisruptions(newState);
    if (!newState) {
      setLastDeparture(false);
    }
    triggerToast(newState ? "All system alerts enabled" : "All system alerts muted");
  };

  const handleRemoveRoute = (routeId: string) => {
    setMonitoredRoutes(prev => prev.filter(r => r.id !== routeId));
    triggerToast(`Removed route ${routeId} from alert registry`);
  };

  const handleToggleRouteStatus = (routeId: string) => {
    setMonitoredRoutes(prev => prev.map(r => {
      if (r.id === routeId) {
        const nextStatus = r.status === 'active' ? 'quiet' : 'active';
        triggerToast(`Route ${r.id} alert status set to ${nextStatus === 'active' ? 'Active Alerts' : 'Muted'}`);
        return { ...r, status: nextStatus };
      }
      return r;
    }));
  };

  const handleAddRoute = (route: Route) => {
    if (monitoredRoutes.some(r => r.id === route.id)) {
      triggerToast(`${route.id} is already in your monitored list!`);
      return;
    }
    const newMonitored: MonitoredRoute = {
      id: route.id,
      name: route.name,
      status: 'active'
    };
    setMonitoredRoutes(prev => [...prev, newMonitored]);
    setShowAddModal(false);
    triggerToast(`Now monitoring alerts for ${route.id}`);
  };

  const triggerToast = (message: string) => {
    setToastMessage(message);
  };

  React.useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => setToastMessage(null), 2500);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  return (
    <div className="px-4 pt-6 pb-24 overflow-y-auto no-scrollbar max-w-2xl mx-auto h-[calc(100vh-120px)] bg-slate-50 select-none font-sans">
      
      {/* Mini alert notification toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div 
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-20 right-4 left-4 md:left-auto md:right-10 md:w-80 bg-slate-900 border border-white/10 text-white px-4 py-3 rounded-xl shadow-xl text-xs font-semibold z-50 flex items-center gap-2"
          >
            <Activity className="text-blue-400 shrink-0 animate-pulse" size={15} />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header Section */}
      <section className="mb-6">
        <h2 className="font-headline text-xl md:text-2xl font-bold text-slate-900 mb-1">
          Notification Preferences
        </h2>
        <p className="text-slate-500 text-xs md:text-sm leading-relaxed">
          Configure real-time push alerts and quiet times to stay ahead of your daily commute schedules.
        </p>
      </section>

      {/* Global master switch notification toggle */}
      <section className="space-y-4 mb-6" id="master-switch-block">
        <div className="bg-white border border-outline-variant/60 rounded-2xl p-4 flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-3.5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all ${
              masterNotify ? 'bg-blue-100 text-primary' : 'bg-slate-100 text-slate-400'
            }`}>
              {masterNotify ? <BellRing size={20} className="animate-pulse" /> : <Bell size={20} />}
            </div>
            <div>
              <h3 className="font-headline font-bold text-xs text-slate-900">Push Notifications</h3>
              <p className="text-[11px] text-slate-400 font-medium">Activate all instant schedules alerts</p>
            </div>
          </div>
          
          {/* Switch Toggle */}
          <button 
            type="button"
            onClick={handleMasterChange}
            className="text-primary hover:text-primary-hover focus:outline-none"
            title="Master Notification Toggle"
          >
            {masterNotify ? <ToggleRight size={40} className="text-primary" /> : <ToggleLeft size={40} className="text-slate-300" />}
          </button>
        </div>
      </section>

      {/* Specific Alert Types Sub-listings */}
      <div className="mb-8" id="alert-types-column">
        <h3 className="font-headline text-[10px] font-extrabold text-primary uppercase tracking-widest mb-3">
          Alert Categories
        </h3>
        
        <div className="bg-white border border-outline-variant/60 rounded-2xl divide-y divide-slate-100 overflow-hidden shadow-sm">
          {/* Approaching stop */}
          <div className="p-4 flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Navigation className="transform rotate-45" size={16} />
              </div>
              <div>
                <span className="font-headline font-semibold text-xs block text-slate-800">Approaching Stop Alert</span>
                <p className="text-[11px] text-slate-400 mt-1 font-medium leading-normal">
                  Warn me when my bus or subway vehicle is precisely 2 stops away from my favorited stations.
                </p>
              </div>
            </div>
            
            <button 
              type="button"
              disabled={!masterNotify}
              onClick={() => setApproachingStop(!approachingStop)}
              className={`focus:outline-none transition-opacity ${!masterNotify ? 'opacity-35 cursor-not-allowed' : ''}`}
              title="Toggle Approaching Notifications"
            >
              {approachingStop ? <ToggleRight size={36} className="text-primary" /> : <ToggleLeft size={36} className="text-slate-300" />}
            </button>
          </div>

          {/* Service Disruptions warnings */}
          <div className="p-4 flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                <AlertTriangle size={16} />
              </div>
              <div>
                <span className="font-headline font-semibold text-xs block text-slate-800">Disruption Alerts</span>
                <p className="text-[11px] text-slate-400 mt-1 font-medium leading-normal">
                  Immediate updates on weather disruptions, detours, tunnel closures, or delays.
                </p>
              </div>
            </div>
            
            <button 
              type="button"
              disabled={!masterNotify}
              onClick={() => setServiceDisruptions(!serviceDisruptions)}
              className={`focus:outline-none transition-opacity ${!masterNotify ? 'opacity-35 cursor-not-allowed' : ''}`}
              title="Toggle Disruption Notifications"
            >
              {serviceDisruptions ? <ToggleRight size={36} className="text-primary" /> : <ToggleLeft size={36} className="text-slate-300" />}
            </button>
          </div>

          {/* Last Departure Warning bedtime */}
          <div className="p-4 flex items-start justify-between gap-4">
            <div className="flex gap-3">
              <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-650 flex items-center justify-center shrink-0">
                <Moon size={16} />
              </div>
              <div>
                <span className="font-headline font-semibold text-xs block text-slate-800">Last Service Warning</span>
                <p className="text-[11px] text-slate-400 mt-1 font-medium leading-normal">
                  Send a reminder notification 15 minutes before the final scheduled commute line departures of the day.
                </p>
              </div>
            </div>
            
            <button 
              type="button"
              disabled={!masterNotify}
              onClick={() => setLastDeparture(!lastDeparture)}
              className={`focus:outline-none transition-opacity ${!masterNotify ? 'opacity-35 cursor-not-allowed' : ''}`}
              title="Toggle Nighttime Notifications"
            >
              {lastDeparture ? <ToggleRight size={36} className="text-primary" /> : <ToggleLeft size={36} className="text-slate-300" />}
            </button>
          </div>
        </div>
      </div>

      {/* Monitored Routes Grid */}
      <div className="mb-8" id="monitored-routes-section">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-headline text-[10px] font-extrabold text-primary uppercase tracking-widest">
            Monitored Regimes ({monitoredRoutes.length})
          </h3>
          <button 
            onClick={() => setShowAddModal(true)}
            className="text-primary font-bold text-xs flex items-center gap-1 active:scale-95 transition-transform hover:text-primary-hover bg-primary/10 px-3 py-1.5 rounded-lg"
          >
            <Plus size={14} /> 
            <span>Monitor Line</span>
          </button>
        </div>

        {monitoredRoutes.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {monitoredRoutes.map((mRoute) => {
              const isActive = mRoute.status === 'active';
              return (
                <div 
                  key={mRoute.id}
                  className="bg-white border border-outline-variant/60 rounded-2xl p-4 group hover:border-primary transition-all relative flex flex-col justify-between shadow-sm"
                  id={`monitored-card-${mRoute.id}`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className={`px-3 py-1 rounded-lg font-headline text-[11px] font-extrabold ${
                        mRoute.id === 'Q60' ? 'bg-amber-100 text-amber-800 border border-amber-200' : 'bg-primary text-white shadow-sm'
                      }`}>
                        {mRoute.id}
                      </div>
                      
                      {/* Interactive toggle and trash button */}
                      <div className="flex items-center gap-1">
                        <button 
                          onClick={() => handleToggleRouteStatus(mRoute.id)}
                          className="p-1 px-1.5 rounded-lg bg-slate-50 text-slate-500 hover:text-on-surface hover:bg-slate-100 transition-colors"
                          title="Toggle Monitoring Mode"
                        >
                          <MoreVertical size={14} />
                        </button>
                        <button 
                          onClick={() => handleRemoveRoute(mRoute.id)}
                          className="p-1.5 rounded-lg bg-red-50 text-red-500 hover:bg-red-100 transition-colors"
                          title="Mute Monitoring Line"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                    
                    <p className="font-headline text-xs font-bold text-on-surface leading-snug">
                      {mRoute.name}
                    </p>
                  </div>

                  <div 
                    onClick={() => handleToggleRouteStatus(mRoute.id)}
                    className="mt-5 flex items-center justify-between cursor-pointer border-t border-slate-150 pt-2.5 text-slate-500 text-[11px] font-semibold"
                  >
                    <div className="flex items-center gap-1.5">
                      {isActive ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping"></span>
                          <span>Alerts Armed</span>
                        </>
                      ) : (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-slate-350"></span>
                          <span>Quiet Mode</span>
                        </>
                      )}
                    </div>
                    
                    <button className="text-[10px] text-primary font-bold hover:underline">
                      Toggle state
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="p-8 text-center bg-white rounded-2xl border border-outline-variant text-slate-400">
            <p className="text-xs font-semibold">You aren't monitoring any live routes yet.</p>
            <button 
              onClick={() => setShowAddModal(true)}
              className="text-xs text-primary font-bold underline mt-2"
            >
              Monitor New Route
            </button>
          </div>
        )}
      </div>

      {/* Decorative dynamic map connection */}
      <div className="relative w-full h-40 rounded-2xl overflow-hidden mb-12 border border-outline-variant/60 group">
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 pointer-events-none"></div>
        <img 
          className="w-full h-full object-cover transition-all duration-700 pointer-events-none opacity-90 grayscale group-hover:grayscale-0" 
          alt="Transit schedule background" 
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuC3uq1XfKYg6Fbxwyh5xpx6aWz3GWGvIF7zKVp9Xrc_slSiLu74MD6bSyUwgYqPoBeM6N8DOTmRVsmiLntQyn72iLVP9YoGTxpVlun2YHJUP-nAa-pdMXdJR6LXR0BgwWZKmUyJFkkRDvxcYDqef1gomx-JqLEKqxN7lHA47FgvC3dWCIMyV-6ws3I072DcLtfdGet4_bYrSOqjBBLmhAWPbsUQQz944Eayx2Ry2X53B52xaQ5iNk_mfHX3M1Pb6lFyLLaJSTntwiEi" 
        />
        
        <div className="absolute bottom-4 left-4 z-20 text-white">
          <p className="font-sans font-bold text-[8px] tracking-widest text-slate-350 uppercase">Automated schedules</p>
          <h4 className="font-headline text-xs font-bold text-white tracking-tight">Active GPS Commute Health</h4>
        </div>
      </div>

      {/* Customize Monitored Alert modal */}
      <AnimatePresence>
        {showAddModal && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white rounded-2xl shadow-2xl max-w-sm w-full border border-outline-variant overflow-hidden"
            >
              <div className="p-4 bg-primary text-white flex items-center justify-between">
                <span className="font-headline font-bold text-xs tracking-wide">Monitor commute lines</span>
                <button onClick={() => setShowAddModal(false)} className="text-white/80 hover:text-white p-1 rounded-full">
                  <X size={16} />
                </button>
              </div>

              <div className="p-4 max-h-56 overflow-y-auto divide-y divide-outline-variant/60">
                {allAvailableRoutes.map(route => {
                  const alreadyMonitored = monitoredRoutes.some(r => r.id === route.id);
                  return (
                    <div 
                      key={route.id} 
                      className="py-3 flex items-center justify-between hover:bg-slate-50 px-1.5 transition-colors rounded-xl"
                    >
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 bg-blue-100 text-blue-800 text-[10px] rounded-md font-bold">{route.id}</span>
                          <span className="text-xs font-bold text-on-surface">{route.name}</span>
                        </div>
                        <span className="text-[10px] text-slate-450 block mt-0.5">{route.subtitle}</span>
                      </div>

                      {alreadyMonitored ? (
                        <span className="text-[10px] bg-slate-100 font-bold px-2 py-1 rounded-lg text-slate-400 flex items-center gap-1">
                          <Check size={11} />
                          <span>Muted</span>
                        </span>
                      ) : (
                        <button 
                          onClick={() => handleAddRoute(route)}
                          className="bg-primary hover:bg-primary-hover text-white text-[10px] px-3 py-1 rounded-lg font-bold active:scale-95 transition-transform uppercase tracking-wider"
                        >
                          Mute
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="p-3 bg-slate-50 flex justify-end">
                <button 
                  onClick={() => setShowAddModal(false)}
                  className="bg-slate-200 text-slate-700 font-bold text-xs px-4 py-2 rounded-xl"
                >
                  Close Settings
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
