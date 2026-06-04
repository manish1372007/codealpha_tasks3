export interface DetectedObject {
  id: string; // Unique Tracking ID
  class: string; // e.g. "person", "car", "bike", "truck", "backpack"
  bbox: [number, number, number, number]; // [x, y, w, h] - percentages (0-100) or absolute pixels depending on context
  confidence: number; // 0.0 to 1.0
  speed?: number; // km/h
  direction?: 'North' | 'South' | 'East' | 'West' | 'Stationary';
  history: { x: number; y: number; t: number }[]; // Movement trail coordinates
  predictedPath?: { x: number; y: number }[]; // Splined future path prediction
  color: string; // Tailored neon colors for boundaries
  isRestrictedViolator?: boolean;
  isLoitering?: boolean;
  isSuddenRunning?: boolean;
  age?: number; // frames alive
}

export interface IntelligenceAlert {
  id: string;
  timestamp: string; // ISO string or human formatted
  type: 'intrusion' | 'loitering' | 'running' | 'abandoned' | 'speed';
  severity: 'low' | 'medium' | 'high' | 'critical';
  camera: string; // Camera name
  message: string;
  objectId?: string;
  objectClass: string;
  snapshotUrl?: string;
  acknowledged: boolean;
}

export type VisionModel = 'YOLOv11' | 'YOLOv10' | 'YOLOv9' | 'YOLOv8' | 'Faster R-CNN';
export type TrackingAlgorithm = 'SORT' | 'Deep SORT' | 'ByteTrack';

export interface CameraStream {
  id: string;
  name: string;
  status: 'online' | 'offline' | 'searching' | 'connecting';
  resolution: string;
  fps: number;
  activeObjectsCount: number;
  feedType: 'webcam' | 'simulated-traffic' | 'simulated-restricted' | 'simulated-city' | 'upload';
  isMuted: boolean;
  restrictedZones: Zone[];
}

export interface Zone {
  id: string;
  name: string;
  points: { x: number; y: number }[]; // Coordinates in % (0 - 100)
  color: string;
}

export interface HeatmapPoint {
  x: number;
  y: number;
  value: number;
}

export interface SpeedMetric {
  timestamp: string;
  averageSpeed: number;
  maxSpeed: number;
  count: number;
}

export interface AIReport {
  id: string;
  timestamp: string;
  title: string;
  summary: string;
  modelUsed: VisionModel;
  trackerUsed: TrackingAlgorithm;
  stats: {
    totalObjects: number;
    peopleCount: number;
    vehicleCount: number;
    restrictedViolations: number;
    averageConfidence: string;
    criticalAlertsCount: number;
  };
}
