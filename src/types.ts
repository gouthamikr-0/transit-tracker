export interface Stop {
  id: string;
  name: string;
  distance: string;
  distanceValue: number; // in meters
  zone: string;
  routes: string[];
  nextArrivalMin: number;
  nextArrivalStatus: 'Next Bus' | 'Delayed' | 'Estimated' | 'Scheduled';
  latOffset: number; // custom mapping offset from -100 to 100
  lngOffset: number; // custom mapping offset from -100 to 100
  favorite?: boolean;
  shelter: boolean;
  seating: boolean;
  litStop: boolean;
}

export interface Route {
  id: string;
  name: string;
  subtitle: string;
  minutesAway: number;
  status: 'Arriving' | 'Scheduled' | 'Live' | 'Delayed';
  type: 'Limited' | 'Local' | 'Express';
  delayText?: string;
  upcomingStops: { name: string; minutes: number }[];
  trackBus?: boolean;
}

export interface Arrival {
  id: string;
  routeId: string;
  routeType: string;
  destination: string;
  minutes: number;
  dueTime: string;
  accessible: boolean;
  statusText?: string;
  notified?: boolean;
}

export interface MonitoredRoute {
  id: string;
  name: string;
  status: 'active' | 'quiet';
}
