export const EMERGENCY_TYPES = [
  { id: 'medical', label: 'Medical Emergency', icon: '🏥', color: '#ff5252' },
  { id: 'fire', label: 'Fire', icon: '🔥', color: '#ff793f' },
  { id: 'police', label: 'Police', icon: '👮', color: '#34ace0' },
  { id: 'accident', label: 'Accident', icon: '🚗', color: '#82589F' },
  { id: 'natural', label: 'Natural Disaster', icon: '🌊', color: '#25CCF7' },
  { id: 'rescue', label: 'Rescue', icon: '⛑️', color: '#ffb142' },
];

export type EmergencyType = typeof EMERGENCY_TYPES[number]['id'];

export interface EmergencyMarker {
  id: string;
  type: EmergencyType;
  coordinates: [number, number];
  timestamp: Date;
}

// touch: 2025-12-19T13:19:58

// touch: 2025-12-19T13:50:18

// touch: 2025-12-19T14:50:02

// touch: 2025-12-19T15:36:04

// touch: 2025-12-19T16:27:50

// touch: 2025-12-19T16:59:30

// touch: 2025-12-19T17:40:04

// touch: 2025-12-19T18:38:26

// touch: 2025-12-19T19:00:04

// touch: 2025-12-19T15:02:44

// touch: 2025-12-19T15:40:28

// touch: 2025-12-19T17:52:46

// touch: 2025-12-19T21:22:32

// touch: 2025-12-20T02:40:52

// touch: 2025-12-20T07:41:37
