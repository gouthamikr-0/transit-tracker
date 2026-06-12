import { Stop, Route, Arrival, MonitoredRoute } from './types';

export const INITIAL_STOPS: Stop[] = [
  {
    id: '#4829',
    name: 'Lexington & 53rd St',
    distance: '150m',
    distanceValue: 150,
    zone: 'Zone 1',
    routes: ['M101', 'M102', 'M103'],
    nextArrivalMin: 3,
    nextArrivalStatus: 'Next Bus',
    latOffset: 12,
    lngOffset: -10,
    favorite: true,
    shelter: true,
    seating: false,
    litStop: true,
  },
  {
    id: '#1204',
    name: 'Main St & 4th Ave',
    distance: '240m',
    distanceValue: 240,
    zone: 'Zone 1',
    routes: ['42', 'M15'],
    nextArrivalMin: 3,
    nextArrivalStatus: 'Next Bus',
    latOffset: -25,
    lngOffset: -30,
    favorite: false,
    shelter: true,
    seating: false,
    litStop: true,
  },
  {
    id: '#7721',
    name: 'Broad St Station',
    distance: '480m',
    distanceValue: 480,
    zone: 'Zone 2',
    routes: ['7'],
    nextArrivalMin: 12,
    nextArrivalStatus: 'Delayed',
    latOffset: 25,
    lngOffset: 35,
    favorite: false,
    shelter: true,
    seating: true,
    litStop: true,
  },
  {
    id: '#3015',
    name: 'University Plaza',
    distance: '650m',
    distanceValue: 650,
    zone: 'Zone 1',
    routes: ['EX9'],
    nextArrivalMin: 8,
    nextArrivalStatus: 'Estimated',
    latOffset: -10,
    lngOffset: 45,
    favorite: false,
    shelter: false,
    seating: false,
    litStop: true,
  }
];

export const INITIAL_ROUTES: Route[] = [
  {
    id: '101',
    name: 'North Station via Central',
    subtitle: 'Every 8 mins',
    minutesAway: 2,
    status: 'Arriving',
    type: 'Limited',
    upcomingStops: [
      { name: 'Park Street Station', minutes: 6 },
      { name: 'City Hall Plaza', minutes: 12 }
    ],
    trackBus: true,
  },
  {
    id: '42',
    name: 'Airport Express',
    subtitle: 'Via Harbor Tunnel',
    minutesAway: 14,
    status: 'Scheduled',
    type: 'Express',
    upcomingStops: [
      { name: 'Maverick Sq', minutes: 5 },
      { name: 'Terminal A', minutes: 10 },
      { name: 'Terminal C', minutes: 14 }
    ],
    delayText: 'Expect 15-minute delays due to tunnel maintenance.',
    trackBus: false,
  },
  {
    id: '88',
    name: 'Lakeside Loop',
    subtitle: 'East & West Bound',
    minutesAway: 5,
    status: 'Live',
    type: 'Local',
    upcomingStops: [
      { name: 'Lakeside Library', minutes: 3 },
      { name: 'High School', minutes: 5 }
    ],
    trackBus: true,
  },
  {
    id: 'M15',
    name: 'Select Avenue Local',
    subtitle: 'Every 10 mins',
    minutesAway: 3,
    status: 'Arriving',
    type: 'Local',
    upcomingStops: [
      { name: '23rd St', minutes: 4 },
      { name: '34th St', minutes: 8 }
    ],
    trackBus: false,
  },
  {
    id: 'Q60',
    name: 'Queens Blvd / 60th St',
    subtitle: 'Every 15 mins',
    minutesAway: 7,
    status: 'Scheduled',
    type: 'Limited',
    upcomingStops: [
      { name: 'Queensboro Plaza', minutes: 3 },
      { name: '67th Ave', minutes: 7 }
    ],
    trackBus: false,
  },
  {
    id: '7',
    name: 'Broad St Shuttle',
    subtitle: 'Every 12 mins',
    minutesAway: 12,
    status: 'Delayed',
    type: 'Express',
    upcomingStops: [
      { name: 'Exchange Place', minutes: 8 },
      { name: 'Fulton St', minutes: 12 }
    ],
    trackBus: false,
  }
];

export const INITIAL_ARRIVALS: Record<string, Arrival[]> = {
  '#4829': [
    {
      id: 'a1',
      routeId: 'M101',
      routeType: 'Limited',
      destination: 'Harlem - 193 St',
      minutes: 3,
      dueTime: '14:42',
      accessible: true,
      statusText: 'Full accessibility'
    },
    {
      id: 'a2',
      routeId: 'M102',
      routeType: 'Delayed',
      destination: 'East Village',
      minutes: 12,
      dueTime: '14:51',
      accessible: true,
      statusText: 'Heavy traffic'
    },
    {
      id: 'a3',
      routeId: 'M103',
      routeType: 'Local',
      destination: 'City Hall',
      minutes: 18,
      dueTime: '14:57',
      accessible: false
    }
  ],
  '#1204': [
    {
      id: 'b1',
      routeId: '42',
      routeType: 'Express',
      destination: 'Airport Terminal B',
      minutes: 3,
      dueTime: '14:42',
      accessible: true,
      statusText: 'Tunnel Detour'
    },
    {
      id: 'b2',
      routeId: 'M15',
      routeType: 'Local',
      destination: 'Select Avenue Local',
      minutes: 7,
      dueTime: '14:46',
      accessible: true,
      statusText: 'Full accessibility'
    }
  ],
  '#7721': [
    {
      id: 'c1',
      routeId: '7',
      routeType: 'Express',
      destination: 'Broad St Shuttle',
      minutes: 12,
      dueTime: '14:51',
      accessible: true,
      statusText: 'Heavy traffic'
    }
  ],
  '#3015': [
    {
      id: 'd1',
      routeId: 'EX9',
      routeType: 'Express',
      destination: 'University Plaza Loop',
      minutes: 8,
      dueTime: '14:47',
      accessible: true,
      statusText: 'Estimated'
    }
  ]
};

export const INITIAL_MONITORED_ROUTES: MonitoredRoute[] = [
  { id: 'M15', name: 'Select Avenue Local', status: 'active' },
  { id: 'Q60', name: 'Queens Blvd / 60th St', status: 'quiet' }
];
