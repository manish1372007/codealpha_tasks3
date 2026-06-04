# Real-Time AI Detection & Tracking Platform Instructions

Use these instructions as system-level guidelines for the development and optimization of the Object Detection & Tracking platform.

---

## 1. Reliability & Performance System Guidelines

Build a production-grade AI Object Detection & Tracking platform that works both with and without external API keys.

### Core Requirement
The platform must never stop functioning because an API key is missing.

#### Mode 1: Local AI Mode (No API Key)
Automatically use local AI models:
* YOLOv11
* YOLOv8
* Deep SORT
* ByteTrack
* OpenCV

All object detection and tracking must run locally on the server or device.
Features available:
* Webcam Detection
* Video Upload Analysis
* Multi-Object Tracking
* Heatmaps
* Analytics
* Reports
* Alerts
* Zone Detection
* Path Prediction

No internet connection required.

#### Mode 2: Cloud AI Mode (API Available)
If an API key is configured:
* Use cloud inference
* Enable advanced AI analytics
* Enable LLM insights
* Enable AI summaries
* Enable natural language search

Automatically detect and switch modes.

---

### Auto Fallback System
If:
* API fails
* Internet disconnects
* Model endpoint crashes
* Rate limit exceeded

Then instantly switch to:
```txt
Cloud Mode → Local Mode
```
without:
* Page refresh
* User interruption
* Data loss

Show:
`Running in Local AI Mode` on the user interface status ribbons.

---

### Real-Time Performance Requirements
The system must operate in real time:
* Detection latency < 50ms
* Tracking latency < 20ms
* Dashboard updates < 100ms
* UI rendering at stable 60 FPS
* WebSocket updates in real time
* No freezing, no lag, and no blocking operations.

---

### Real-Time Monitoring Dashboard
Create live monitoring panels showing:
* **Detection Statistics**: Active Objects, Total Detections, Detection Rate, Confidence Average.
* **System Metrics**: CPU Usage, GPU Usage, RAM Usage, Network Usage.
* **AI Metrics**: FPS, Inference Time, Tracking Time, Model Status.
* Ensure all values update continuously in real time.

---

### Live Visualization
Show:
* **Real-Time Bounding Boxes**: Animated detection boxes.
* **Tracking Trails**: Movement history.
* **Confidence Bars**: Live confidence indicators.
* **Zone Monitoring**: Live zone entry/exit states.
* **Alert Feed**: Instant alerts appear in the feed.

---

### Accuracy Requirements
The detection system must:
* Filter false positives
* Apply confidence thresholding and object validation
* Use temporal consistency checks to smooth tracking results
* Target maximum possible accuracy, stable tracking IDs, and minimal flickering detections.

---

### Smart Optimization Engine
Automatically detect device profile:
* **High-End GPU**: Use TensorRT, CUDA, and Mixed Precision.
* **Mid-Range Device**: Use quantized models and efficient inference weights.
* **Low-End Device**: Use lightweight YOLO models and reduced processing resolutions.
* Maintain smooth operation on all devices.

---

### Enterprise Reliability
Implement absolute fault tolerance:
* Error recovery patterns, automatic reconnection, and retry mechanisms.
* Support background workers, queue processing, and session state recovery.
* The system must never crash from a single point of failure.

---

### Real-Time Monetization Dashboard
Display clear SaaS platform metrics:
* **Live Usage Metrics**: Active Users, Detection Sessions, Processed Frames, API Consumption.
* **Revenue Analytics**: Daily Revenue, Monthly Revenue, Subscription Revenue, Estimated Earnings.
* **Business Metrics**: Conversion Rate, Premium Users, Trial Users, User Growth rate.
* Update metrics dynamically in real time.

---

### Scalability & Security
* Architecture must support scales from 1 to 100+ concurrent cameras and multiple active sessions.
* Use WebSockets, background tasks, and resilient state handling.
* Implement robust authentication controls, secure uploads, audit logs, and rate limiting metrics.

---

## 2. Accurate Object Detection & Tracking Specifications

### Detection Pipeline
* Process continuous real-time video inputs from Webcams, USB cameras, CCTV, RTSP/HLS, or video uploads (MP4, AVI, MOV, MKV) without frame drops.
* Run YOLOv11 and YOLOv8 models supporting high detection accuracy (>95%) and latency lower than 50ms per frame.
* Detect classic COCO objects: Person, Car, Truck, Bus, Motorcycle, Bicycle, Animal, Bag, Mobile Phone, Laptop, and others.

### Advanced Tracking System
* Implement Deep SORT (Primary tracker), ByteTrack (Secondary tracker), and SORT (Fallback tracker). Allow users to switch trackers instantly.
* Maintain stable tracking IDs under high occlusion and temporary object loss (recovery upon visual re-entry). Use temporal consistency and motion consistency constraints to avoid tracking ID flickering or swapping.
* Support customizable Zone Intelligence (entry, exit, dwell time, restricted areas) and movement trail path plotting with future coordinate trajectory predictions.
