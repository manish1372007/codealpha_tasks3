import { CameraStream, DetectedObject, IntelligenceAlert, VisionModel, TrackingAlgorithm } from "./types";

export const MOT_MODELS: { id: VisionModel; name: string; type: string; parameters: string }[] = [
  { id: "YOLOv11", name: "YOLOv11 Nano Plus", type: "Core Real-time", parameters: "2.6M params, FP16 optimized" },
  { id: "YOLOv10", name: "YOLOv10 Deep-End", type: "Low Latency", parameters: "12.4M params, End-To-End NMS" },
  { id: "YOLOv9", name: "YOLOv9 Programmable", type: "High Accuracy", parameters: "51.2M params, GELU Dynamic" },
  { id: "YOLOv8", name: "YOLOv8 Edge Matrix", type: "Embedded Deploy", parameters: "3.2M params, INT8 Quantized" },
  { id: "Faster R-CNN", name: "Faster R-CNN ResNet", type: "Legacy Anchor", parameters: "114M params, Two-Stage Region" }
];

export const TRACKING_ALGORITHMS: { id: TrackingAlgorithm; name: string; description: string }[] = [
  { id: "Deep SORT", name: "Deep SORT with Kalman Filter", description: "Association metrics guided by high-tier appearance embeddings & Hungarian match vectors." },
  { id: "SORT", name: "SORT (Simple Online Realtime)", description: "Low latency frame-to-frame association matching using target intersection-over-union (IoU) metrics." },
  { id: "ByteTrack", name: "ByteTrack (Highly Robust)", description: "Flagship tracking module utilizing low-confidence detection box matching to preserve trajectories." }
];

export const INITIAL_CAMERAS: CameraStream[] = [
  {
    id: "cam-alpha",
    name: "CAM Alpha - Core Hub",
    status: "online",
    resolution: "3840x2160 @ 60 FPS",
    fps: 60,
    activeObjectsCount: 4,
    feedType: "simulated-restricted",
    isMuted: false,
    restrictedZones: [
      {
        id: "zone-1",
        name: "Security Vault Boundary",
        points: [
          { x: 15, y: 35 },
          { x: 45, y: 35 },
          { x: 45, y: 75 },
          { x: 15, y: 75 }
        ],
        color: "#FF4D6D"
      }
    ]
  },
  {
    id: "cam-beta",
    name: "CAM Beta - Outer Gantry",
    status: "online",
    resolution: "1920x1080 @ 60 FPS",
    fps: 59,
    activeObjectsCount: 6,
    feedType: "simulated-traffic",
    isMuted: false,
    restrictedZones: [
      {
        id: "zone-2",
        name: "Restricted Transit Lane",
        points: [
          { x: 50, y: 10 },
          { x: 90, y: 10 },
          { x: 90, y: 90 },
          { x: 50, y: 90 }
        ],
        color: "#FACC15"
      }
    ]
  },
  {
    id: "cam-gamma",
    name: "CAM Gamma - Inner Lab",
    status: "online",
    resolution: "1920x1080 @ 60 FPS",
    fps: 60,
    activeObjectsCount: 3,
    feedType: "simulated-city",
    isMuted: true,
    restrictedZones: []
  },
  {
    id: "cam-delta",
    name: "CAM Delta - Perimeter Grid",
    status: "online",
    resolution: "1280x720 @ 30 FPS",
    fps: 30,
    activeObjectsCount: 5,
    feedType: "webcam",
    isMuted: false,
    restrictedZones: []
  }
];

export const INITIAL_ALERTS: IntelligenceAlert[] = [
  {
    id: "alt-101",
    timestamp: "13:42:10",
    type: "intrusion",
    severity: "critical",
    camera: "CAM Alpha - Core Hub",
    message: "Critical intrusion detected! Object ID #409 crossed Security Vault Boundary.",
    objectId: "409",
    objectClass: "person",
    acknowledged: false
  },
  {
    id: "alt-102",
    timestamp: "13:43:12",
    type: "abandoned",
    severity: "medium",
    camera: "CAM Alpha - Core Hub",
    message: "Stale object alert: Backpack ID #112 is left stationary in lobbies for > 15s.",
    objectId: "112",
    objectClass: "backpack",
    acknowledged: false
  },
  {
    id: "alt-103",
    timestamp: "13:45:01",
    type: "running",
    severity: "high",
    camera: "CAM Gamma - Inner Lab",
    message: "Speed anomaly trigger: Person ID #204 detected running (26 km/h) in hazards corridor.",
    objectId: "204",
    objectClass: "person",
    acknowledged: false
  }
];

// Helper function to simulate coordinates movement along natural trajectories
export function createSimulatedObjects(
  feedType: "simulated-traffic" | "simulated-restricted" | "simulated-city" | "upload" | "webcam",
  ticks: number,
  isBlurOn: boolean
): DetectedObject[] {
  const t = ticks / 30; // seconds approx
  const objects: DetectedObject[] = [];

  if (feedType === "simulated-traffic") {
    // Generate simulated cars and trucks crossing the screen
    // Car 1 (Southbound lane right side)
    const car1Y = ((t * 22) % 110) - 10;
    const car1X = 65 + Math.sin(t * 0.5) * 1.5;
    const speed1 = Math.round(52 + Math.sin(t * 1.2) * 4);
    const car1History = Array.from({ length: 6 }, (_, idx) => {
      const histY = car1Y - idx * 6;
      return { x: 65 + Math.sin((t - idx * 0.4) * 0.5) * 1.5, y: histY, t: ticks - idx * 10 };
    }).filter(h => h.y >= 0);

    objects.push({
      id: "TRK-201",
      class: "car",
      bbox: [car1X, car1Y, 15, 12],
      confidence: 0.96,
      speed: speed1,
      direction: "South",
      history: car1History,
      color: "#00E5FF", // Cyan
      predictedPath: [
        { x: car1X, y: car1Y + 15 },
        { x: car1X, y: car1Y + 30 }
      ]
    });

    // Truck 1 (Northbound lane left side)
    const truck1Y = 100 - (((t * 14) % 110) - 10);
    const truck1X = 53;
    const speed2 = Math.round(41 + Math.cos(t * 0.8) * 3);
    const truckHistory = Array.from({ length: 5 }, (_, idx) => {
      const histY = truck1Y + idx * 8;
      return { x: 53, y: histY, t: ticks - idx * 10 };
    }).filter(h => h.y <= 100);

    objects.push({
      id: "TRK-202",
      class: "truck",
      bbox: [truck1X, truck1Y, 18, 16],
      confidence: 0.93,
      speed: speed2,
      direction: "North",
      history: truckHistory,
      color: "#A855F7", // Purple
      predictedPath: [
        { x: 50, y: truck1Y - 20 }
      ]
    });

    // Bike 1 (Anomalous filter crossing)
    const bikeY = 40 + Math.sin(t) * 15;
    const bikeX = ((t * 15) % 120) - 10;
    const bikeHistory = Array.from({ length: 8 }, (_, idx) => {
      const hX = bikeX - idx * 4;
      return { x: hX, y: 40 + Math.sin(t - idx * 0.4) * 15, t: ticks - idx * 10 };
    }).filter(h => h.x >= 0);

    objects.push({
      id: "TRK-203",
      class: "motorcycle",
      bbox: [bikeX, bikeY, 10, 8],
      confidence: 0.87,
      speed: 34,
      direction: "East",
      history: bikeHistory,
      color: "#39FF14", // Green
      predictedPath: [
        { x: bikeX + 10, y: bikeY + Math.sin(t + 0.5) * 5 }
      ]
    });
  } else if (feedType === "simulated-restricted") {
    // Intrusion lobby simulator
    // Person 1: Enters Restricted Zone and stays (Loitering)
    const person1X = 25 + Math.cos(t * 0.6) * 8;
    const person1Y = 40 + Math.sin(t * 0.4) * 8;
    const isInsideSecBoundary = person1X >= 15 && person1X <= 45 && person1Y >= 35 && person1Y <= 75;

    const person1History = Array.from({ length: 8 }, (_, idx) => {
      const hX = 25 + Math.cos((t - idx * 0.4) * 0.6) * 8;
      const hY = 40 + Math.sin((t - idx * 0.4) * 0.4) * 8;
      return { x: hX, y: hY, t: ticks - idx * 10 };
    });

    objects.push({
      id: "TRK-409",
      class: "person",
      bbox: [person1X, person1Y, 10, 20],
      confidence: 0.94,
      speed: 4,
      direction: "Stationary",
      history: person1History,
      color: isInsideSecBoundary ? "#FF4D6D" : "#39FF14",
      isRestrictedViolator: isInsideSecBoundary,
      isLoitering: ticks > 120, // Mark loitering after few seconds
      predictedPath: [
        { x: person1X + Math.cos(t + 0.5) * 4, y: person1Y + Math.sin(t + 0.5) * 4 }
      ]
    });

    // Person 2: Moving outside vault quickly
    const person2X = 65 + Math.sin(t) * 12;
    const person2Y = 60;
    const person2History = Array.from({ length: 5 }, (_, idx) => {
      return { x: 65 + Math.sin(t - idx * 0.3) * 12, y: 60, t: ticks - idx * 10 };
    });

    objects.push({
      id: "TRK-410",
      class: "person",
      bbox: [person2X, person2Y, 10, 18],
      confidence: 0.91,
      speed: 7,
      direction: Math.cos(t) > 0 ? "East" : "West",
      history: person2History,
      color: "#00E5FF",
      predictedPath: [
        { x: person2X + 10, y: 60 }
      ]
    });

    // Abandoned suitcase / backpack
    objects.push({
      id: "TRK-112",
      class: "backpack",
      bbox: [75, 78, 6, 8],
      confidence: 0.88,
      speed: 0,
      direction: "Stationary",
      history: [{ x: 75, y: 78, t: 0 }],
      color: "#FACC15",
      isLoitering: true // Fixed static loiter
    });
  } else if (feedType === "simulated-city" || feedType === "upload") {
    // Crowded public space representation
    const numPeople = 5;
    for (let i = 0; i < numPeople; i++) {
      const ampX = 12 + i * 4;
      const ampY = 10 + i * 5;
      const speedOffset = 1 + i * 0.5;
      const x = 15 + i * 15 + Math.sin(t * speedOffset) * ampX;
      const y = 30 + i * 8 + Math.cos(t * speedOffset * 0.7) * ampY;

      const history = Array.from({ length: 6 }, (_, idx) => {
        const hX = 15 + i * 15 + Math.sin((t - idx * 0.4) * speedOffset) * ampX;
        const hY = 30 + i * 8 + Math.cos((t - idx * 0.4) * speedOffset * 0.7) * ampY;
        return { x: hX, y: hY, t: ticks - idx * 10 };
      });

      // Frame person 204 as custom running alert
      const isRunning = i === 2 && ticks % 180 > 60;

      objects.push({
        id: `TRK-20${i}`,
        class: "person",
        bbox: [x, y, 9, 18],
        confidence: Number((0.85 + Math.sin(ticks * 0.05 + i) * 0.1).toFixed(2)),
        speed: isRunning ? 26 : Math.round(1.5 * speedOffset * 2),
        direction: Math.cos(t * speedOffset) > 0 ? "East" : "West",
        history,
        color: isRunning ? "#FF4D6D" : i % 2 === 0 ? "#39FF14" : "#C084FC",
        isSuddenRunning: isRunning,
        predictedPath: [
          { x: x + Math.sin(t + 0.6) * 5, y: y + Math.cos(t + 0.6) * 5 }
        ]
      });
    }
  } else {
    // Webcam feed - tracks simulated heads around the center web frame
    const centerHeadX = 50 + Math.sin(t * 1.5) * 6;
    const centerHeadY = 45 + Math.cos(t * 1.2) * 4;

    objects.push({
      id: "USER-CAM-01",
      class: "person",
      bbox: [centerHeadX - 10, centerHeadY - 15, 20, 30],
      confidence: 0.98,
      speed: 1,
      direction: "Stationary",
      history: [{ x: centerHeadX, y: centerHeadY, t: ticks }],
      color: "#00E5FF",
      predictedPath: [
        { x: centerHeadX, y: centerHeadY + 2 }
      ]
    });

    objects.push({
      id: "TRK-009",
      class: "cup / object",
      bbox: [18 + Math.sin(t * 0.2) * 2, 70, 8, 12],
      confidence: 0.79,
      speed: 0,
      history: [{ x: 18, y: 70, t: ticks }],
      color: "#A855F7"
    });
  }

  // Adjust for blur privacy setting: face bounds is simulated inside the bounding boxes
  // UI layer handles drawing the blur box directly.

  return objects;
}
