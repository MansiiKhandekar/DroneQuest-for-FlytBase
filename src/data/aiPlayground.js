// Simulated Verkos AI Agent Playground scenarios
// Clearly labeled as simulated educational examples

export const AI_PLAYGROUND_TASKS = [
  {
    id: 'detect-intruder',
    title: 'Detect an Intruder',
    agentName: 'Verkos Security AI Agent',
    sourceFeed: 'Perimeter North · Optical + Thermal Cam · 22:14 UTC (Simulated)',
    rawDescription:
      'Raw continuous 1080p video feed of dark perimeter fenceline with moving foliage, security floodlights, and ambient noise.',
    aiSummary:
      'Identified 1 unauthorized person scaling Sector 3 West Fence. Correlated with ground motion sensor; wildlife false-positives filtered out.',
    confidence: 'Simulated Confidence: 94%',
    severity: 'warning',
    severityLabel: 'Security Alert',
    detections: [
      { id: 'd1', label: 'PERSON · Unauthorized Entry', x: 62, y: 46, w: 12, h: 28, kind: 'error' },
      { id: 'd2', label: 'FENCE BREACH ZONE S3-W', x: 54, y: 58, w: 28, h: 18, kind: 'warning' },
    ],
    workflowTrigger: 'Flinks → VMS Incident Bookmark + Security Guard Dispatch Alert',
    reportLines: [
      'Event Type: Perimeter Intrusion (Simulated)',
      'Location: Sector 3 West Gate · 37.4219° N, 122.0840° W',
      'Recommended Action: Hold drone spotlight hover & dispatch patrol unit B.',
    ],
  },
  {
    id: 'overheat-solar',
    title: 'Identify Overheating Solar Panel',
    agentName: 'Verkos Thermal Inspection Agent',
    sourceFeed: 'Solar Array Sector 4B · Radiometric Thermal · 13:05 UTC (Simulated)',
    rawDescription:
      'Raw thermal mosaic frames across 140 PV modules showing normal uniform heat distribution (41°C–44°C) and minor cloud glare.',
    aiSummary:
      'Detected localized +22°C thermal hotspot on String B15, Panel 08 (66°C vs 44°C neighbor average). Indicates probable junction-box or bypass-diode fault.',
    confidence: 'Simulated Confidence: 96%',
    severity: 'error',
    severityLabel: 'Thermal Anomaly',
    detections: [
      { id: 'd1', label: 'HOTSPOT +22°C · Panel B15-08', x: 48, y: 40, w: 16, h: 16, kind: 'error' },
      { id: 'd2', label: 'Baseline String 44°C', x: 20, y: 40, w: 18, h: 14, kind: 'info' },
    ],
    workflowTrigger: 'Flinks → Illustrative Maintenance Work Order #WO-4082 Created',
    reportLines: [
      'Asset ID: PV-ARRAY-4B / String B15 / Module 08 (Simulated)',
      'Delta-T: +22°C above adjacent module baseline',
      'Recommended Action: Dispatch O&M technician for thermal & diode inspection.',
    ],
  },
  {
    id: 'count-vehicles',
    title: 'Count Vehicles',
    agentName: 'Verkos Logistics & Yard Agent',
    sourceFeed: 'Port & Logistics Yard Gate 2 · Nadir RGB · 09:40 UTC (Simulated)',
    rawDescription:
      'Raw aerial sweep across loading bays, container lanes, and staging lots with mixed heavy trucks, service vans, and trailers.',
    aiSummary:
      'Counted 7 active vehicles in Staging Zone A (4 haul trucks, 2 service vans, 1 crane loader). Bay 03 flagged as obstructed beyond 20-min threshold.',
    confidence: 'Simulated Confidence: 92%',
    severity: 'info',
    severityLabel: 'Yard Count Complete',
    detections: [
      { id: 'd1', label: 'HAUL TRUCK #1', x: 18, y: 34, w: 18, h: 14, kind: 'info' },
      { id: 'd2', label: 'HAUL TRUCK #2', x: 18, y: 58, w: 18, h: 14, kind: 'info' },
      { id: 'd3', label: 'SERVICE VAN', x: 52, y: 28, w: 12, h: 12, kind: 'success' },
      { id: 'd4', label: 'BLOCKED BAY 03', x: 68, y: 56, w: 20, h: 16, kind: 'warning' },
    ],
    workflowTrigger: 'Flinks → Yard Management Telemetry Sync (7 Vehicles Logged)',
    reportLines: [
      'Zone Occupancy: 7/10 active staging slots (Simulated)',
      'Breakdown: 4 Trucks · 2 Vans · 1 Loader',
      'Recommended Action: Clear Bay 03 haul truck to restore lane flow.',
    ],
  },
  {
    id: 'unusual-event',
    title: 'Identify Unusual Event',
    agentName: 'Verkos General Physical AI Agent',
    sourceFeed: 'Substation & Corridor East · Dual EO/IR · 16:22 UTC (Simulated)',
    rawDescription:
      'Raw patrol stream along transformer bay and access road showing normal operational posture with unexpected smoke/vapor plume near Transformer T-2.',
    aiSummary:
      'Detected anomalous thermal & visual plume near Transformer T-2 cooling radiator alongside unscheduled service vehicle arrival.',
    confidence: 'Simulated Confidence: 89%',
    severity: 'error',
    severityLabel: 'Unusual Event',
    detections: [
      { id: 'd1', label: 'ANOMALOUS PLUME · T-2', x: 44, y: 32, w: 22, h: 24, kind: 'error' },
      { id: 'd2', label: 'UNSCHEDULED VEHICLE', x: 70, y: 60, w: 16, h: 14, kind: 'warning' },
    ],
    workflowTrigger: 'Flinks → Control Room Priority Escalation + Auto Hover Lock',
    reportLines: [
      'Anomaly: Abnormal vapor/thermal signature at Transformer T-2 (Simulated)',
      'Context: No maintenance permit scheduled in current window',
      'Recommended Action: Alert substation engineering & maintain safe standoff orbit.',
    ],
  },
  {
    id: 'inspection-report',
    title: 'Generate Inspection Report',
    agentName: 'Verkos Report Synthesizer',
    sourceFeed: 'Multi-Mission Batch · Industrial Facility North · (Simulated)',
    rawDescription:
      '142 raw aerial photos, 18 thermal clips, and 4 flight logs accumulated over a scheduled 22-minute automated facility sweep.',
    aiSummary:
      'Synthesized executive inspection brief: 98.6% assets nominal, 1 thermal hotspot (Roof Chiller C-4), 1 fence vegetation encroachment flagged.',
    confidence: 'Simulated Synthesis Complete',
    severity: 'success',
    severityLabel: 'Report Ready',
    detections: [
      { id: 'd1', label: 'CHILLER C-4 · +14°C', x: 30, y: 36, w: 18, h: 16, kind: 'warning' },
      { id: 'd2', label: 'FENCE VEG · CLEARANCE', x: 66, y: 62, w: 20, h: 16, kind: 'info' },
    ],
    workflowTrigger: 'Flinks → Facility Compliance Archive & Weekly O&M Digest',
    reportLines: [
      'Scope: 42 Rooftop Units · 1.8 km Perimeter · 4 Docks (Simulated)',
      'Findings: 2 Actionable Items · 0 Critical Safety Stops',
      'Export Format: Structured JSON + PDF Summary (Simulated)',
    ],
  },
];
