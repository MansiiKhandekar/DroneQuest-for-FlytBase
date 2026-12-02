// Five-Layer Enterprise Drone Autonomy Architecture Data
// Grounded in FlytBase Platform Architecture & Brand Guidelines

export const FLOW_TYPES = {
  commands: {
    id: 'commands',
    label: 'Physical Actions & Commands',
    color: '#D95B28', // Signal Orange
    direction: 'Top → Down',
    description: 'Flight schedules, mission waypoints, dock hatch commands, gimbal slews, and automated safety overrides.',
  },
  telemetry: {
    id: 'telemetry',
    label: 'Video & Telemetry Data',
    color: '#3E6F9E', // Blue / Info
    direction: 'Bottom → Up',
    description: 'Live RTSP/WebRTC video streams, thermal frames, GPS/RTK pose, battery health, and dock weather telemetry.',
  },
  integrations: {
    id: 'integrations',
    label: 'Integrations & External Workflows',
    color: '#D9A441', // Amber / Warning-accented flow line
    direction: 'Bi-directional',
    description: 'Sensor/alarm triggers entering the platform and media, flight logs, or work-order payloads flowing to enterprise tools.',
  },
  insights: {
    id: 'insights',
    label: 'AI-Generated Insights',
    color: '#3A7A65', // Eucalyptus / Success
    direction: 'Intelligence → Action',
    description: 'Annotated detections, anomaly confidence scores, structured inspection reports, and automated dispatch triggers.',
  },
  outcomes: {
    id: 'outcomes',
    label: 'Business Outcomes',
    color: '#F0F0F0', // High-contrast heading
    direction: 'Vertical Delivery',
    description: 'Faster fault resolution, reduced manual patrol risk, verified compliance logs, and multi-site operational scale.',
  },
};

export const ARCHITECTURE_LAYERS = [
  {
    id: 'industry',
    order: 5,
    code: 'L5',
    name: 'Industry Solutions',
    shortName: 'Industry Solutions',
    subtitle: 'Vertical operational outcomes across physical infrastructure',
    summary:
      'Brings hardware, Core Platform orchestration, Flinks integrations, and Verkos AI together to deliver repeatable, measurable workflows for specific industrial sectors.',
    analogy: 'The mission outcome the enterprise actually buys: safer sites, faster maintenance, and continuous visibility.',
    inputs: [
      'AI-verified anomaly alerts and structured inspection reports',
      'Synchronized enterprise work orders and compliance archives',
      'Multi-site fleet availability and mission completion logs',
    ],
    outputs: [
      'Prioritized field maintenance dispatches',
      'Automated perimeter security response',
      'Operational KPIs and regulatory audit records',
    ],
    relationships: [
      { target: 'ai', label: 'Receives ranked detections, summaries, and recommended actions from Verkos AI' },
      { target: 'flinks', label: 'Updates ERP, CMMS, GIS, and VMS dashboards without replacing existing software' },
      { target: 'core', label: 'Defines repeatable mission schedules, patrol zones, and SLA priorities' },
    ],
    customerOutcomes: [
      'Solar operators isolate failing strings before energy yield drops',
      'Security teams verify fence alarms within minutes from a central command room',
      'Mining & utility teams inspect hazardous assets without sending crews into danger',
    ],
    components: [
      {
        id: 'solar-ops',
        name: 'Solar Operations',
        role: 'Thermal string & inverter fault detection across utility-scale PV arrays.',
        detail: 'Automates radiometric thermal sweeps after peak irradiance and routes defective panel coordinates to O&M teams.',
      },
      {
        id: 'security-perimeter',
        name: 'Security & Public Safety',
        role: 'Alarm-triggered autonomous patrol and Drone as First Responder (DFR).',
        detail: 'Pairs perimeter fence/radar alerts with instant dock launch to verify intrusions before dispatching personnel.',
      },
      {
        id: 'mining-utilities',
        name: 'Mining, Oil & Gas, Utilities',
        role: 'Stockpile volumetrics, corridor patrols, and high-voltage thermal checks.',
        detail: 'Executes repeatable BVLOS routes over remote terrain and feeds 3D models into engineering workflows.',
      },
      {
        id: 'ports-rail-dc',
        name: 'Ports, Rail, Construction & Data Centres',
        role: 'Yard logistics, trackside security, progress tracking, and campus patrol.',
        detail: 'Standardizes autonomous aerial oversight across distributed multi-acre industrial campuses.',
      },
    ],
  },
  {
    id: 'ai',
    order: 4,
    code: 'L4',
    name: 'AI & Intelligence (Verkos AI)',
    shortName: 'AI & Intelligence',
    subtitle: 'Physical AI agents turning raw footage into actionable decisions',
    summary:
      'Verkos AI agents analyze live video streams, thermal feeds, and connected site signals to detect objects, spot anomalies, generate structured reports, and trigger downstream workflows.',
    analogy: 'An always-on specialist analyst watching every feed and raising only verified, context-rich findings.',
    inputs: [
      'Live RGB/thermal video streams and captured inspection frames',
      'Flight telemetry, GPS coordinates, and asset metadata',
      'Cross-system signals from ground cameras, radars, and alarms',
    ],
    outputs: [
      'Visual object detections and bounding annotations',
      'Thermal and structural anomaly classifications (simulated in DroneQuest)',
      'Structured inspection reports and automated workflow triggers',
    ],
    relationships: [
      { target: 'core', label: 'Reads live video/telemetry and can trigger automated re-tasking or hover commands' },
      { target: 'flinks', label: 'Pushes structured alerts, incident clips, and reports into external enterprise systems' },
      { target: 'industry', label: 'Translates raw pixels into domain-specific findings for operators' },
    ],
    customerOutcomes: [
      'Operators review a 1-page verified anomaly brief instead of hours of raw drone video',
      'False alarms drop by correlating aerial views with ground sensor context',
      'Continuous 24/7 monitoring becomes feasible without scaling human watchfloor headcount',
    ],
    components: [
      {
        id: 'visual-detection',
        name: 'Visual & Object Detection',
        role: 'Identifies people, vehicles, PPE compliance, and perimeter breaches.',
        detail: 'Processes optical video frames in real time to flag unauthorized presence or count fleet vehicles.',
      },
      {
        id: 'anomaly-engine',
        name: 'Thermal & Anomaly Recognition',
        role: 'Flags hotspots, equipment overheating, and unusual physical events.',
        detail: 'Compares thermal gradients and scene baselines to highlight panels, transformers, or pipes outside safe thresholds.',
      },
      {
        id: 'report-agent',
        name: 'Inspection Report Synthesizer',
        role: 'Compiles geo-tagged imagery, severity tags, and next-step summaries.',
        detail: 'Packages findings into human-readable briefs ready for maintenance or compliance review.',
      },
      {
        id: 'workflow-trigger',
        name: 'Agentic Workflow Triggers',
        role: 'Dispatches alerts, creates tickets, or requests follow-up drone passes.',
        detail: 'Bridges insight to execution by notifying teams or initiating secondary platform rules.',
      },
    ],
  },
  {
    id: 'flinks',
    order: 3,
    code: 'L3',
    name: 'Flinks & Integrations',
    shortName: 'Flinks & Integrations',
    subtitle: 'Connective bridge between drone operations and existing enterprise software',
    summary:
      'Flinks (FlytBase Links) connect autonomous drone workflows to external applications, sensors, and custom enterprise backends—so organizations do not need to rip and replace existing software.',
    analogy: 'Standardized industrial adapters that plug aerial robotics cleanly into the software stack your teams already trust.',
    inputs: [
      'Alarm webhooks and IoT/SCADA sensor events from site infrastructure',
      'Approved mission media, flight logs, and AI-tagged incident records',
      'API/SDK requests from custom enterprise backends',
    ],
    outputs: [
      'Automated drone dispatch triggers from ground alarms',
      'Synced imagery to mapping/photogrammetry tools and VMS walls',
      'Structured work orders and audit records in external systems (illustrative or verified)',
    ],
    relationships: [
      { target: 'core', label: 'Receives flight logs, RTSP streams, and mission events; injects alarm-driven launch triggers' },
      { target: 'ai', label: 'Routes Verkos AI findings to ticketing, alerting, and analytics tools' },
      { target: 'industry', label: 'Ensures insights land inside the tools field teams already use daily' },
    ],
    customerOutcomes: [
      'Enterprises adopt drone autonomy without replacing their VMS, CMMS, or GIS stack',
      'Ground perimeter alarms automatically launch aerial verification with zero manual copy-paste',
      'Aerial captures flow straight into 3D mapping pipelines after landing',
    ],
    components: [
      {
        id: 'vms-links',
        name: 'VMS & Live Streaming Links',
        role: 'Verified pattern: Milestone, Genetec, and RTSP video wall feeds.',
        detail: 'Streams live drone and dock camera feeds directly into existing security operations centers.',
        badge: 'Verified Category',
      },
      {
        id: 'mapping-links',
        name: 'Photogrammetry & GIS Pipelines',
        role: 'Verified pattern: Pix4D, DroneDeploy, Strayos, and Esri workflows.',
        detail: 'Automatically pushes post-flight imagery to create orthomosaics, elevation models, and inspection layers.',
        badge: 'Verified Category',
      },
      {
        id: 'sensor-utm',
        name: 'Alarms, Sensors & UTM / DAA',
        role: 'Verified pattern: Ground radar/fence triggers, AirData logs, airspace DAA.',
        detail: 'Connects site sensors to trigger flights and integrates airspace awareness feeds for safe operations.',
        badge: 'Verified Category',
      },
      {
        id: 'enterprise-cmms',
        name: 'Enterprise Maintenance & Custom APIs',
        role: 'Illustrative pattern: Asset management, CMMS work orders, custom ERP webhooks.',
        detail: 'Demonstrates how organizations use REST APIs and webhooks to connect drone findings into internal maintenance queues.',
        badge: 'Illustrative Example',
      },
    ],
  },
  {
    id: 'core',
    order: 2,
    code: 'L2',
    name: 'FlytBase Core Platform',
    shortName: 'Core Platform',
    subtitle: 'Centralized flight automation, fleet orchestration, and safety supervision',
    summary:
      'The central operating layer that coordinates drones, docks, payloads, and remote operators across sites—managing scheduling, live telemetry, automated fleet safety, and BVLOS-ready one-to-many operations.',
    analogy: 'Think of the Core Platform as the air-traffic and fleet coordination layer that turns individual aircraft into a reliable, remotely supervised system.',
    inputs: [
      'Operator mission plans, schedules, and geofence/corridor definitions',
      'Real-time drone & dock telemetry, battery status, and weather sensors',
      'External dispatch triggers arriving via Flinks',
    ],
    outputs: [
      'Deterministic flight commands, RTH overrides, and dock hatch control',
      'Low-latency multi-feed video & telemetry streams to operators',
      'Automated safety interventions and structured mission logs',
    ],
    relationships: [
      { target: 'hardware', label: 'Commands drones, docks, and payloads while ingesting continuous telemetry & video' },
      { target: 'flinks', label: 'Exposes APIs, RTSP streams, and event hooks to external applications' },
      { target: 'ai', label: 'Feeds live video and operational context to Verkos AI agents' },
    ],
    customerOutcomes: [
      'One remote operator can safely supervise multiple docks across distributed sites',
      'Pre-flight weather, battery, and airspace checks enforce consistent safety',
      'Repeatable scheduled missions run 24/7 with minimal manual stick-time',
    ],
    components: [
      {
        id: 'flight-automation',
        name: 'Flight Automation & Scheduling',
        role: 'Waypoint missions, grid surveys, corridor patrols, and recurring calendars.',
        detail: 'Executes repeatable precision flights with automated takeoff, payload capture, and dock return.',
      },
      {
        id: 'fleet-one-to-many',
        name: 'One-to-Many Fleet Control',
        role: 'Supervise multiple drones and docking stations from a single command view.',
        detail: 'Coordinates multi-site fleets with unified telemetry, deconfliction zones, and shared video walls.',
      },
      {
        id: 'safety-bvlos',
        name: 'Automated Safety & BVLOS Readiness',
        role: 'Geofences, failsafe RTH, low-battery handling, and weather/airspace checks.',
        detail: 'Applies deterministic safety rules and emergency landing protocols for Beyond Visual Line of Sight readiness.',
      },
      {
        id: 'remote-telemetry',
        name: 'Live Video & Remote Monitoring',
        role: 'Low-latency multi-camera feeds, gimbal control, and health diagnostics.',
        detail: 'Gives remote supervisors real-time situational awareness over cellular, LTE/5G, or private networks.',
      },
    ],
  },
  {
    id: 'hardware',
    order: 1,
    code: 'L1',
    name: 'Hardware & Infrastructure',
    shortName: 'Hardware & Infra',
    subtitle: 'Physical drones, automated docks, sensors, and field payloads',
    summary:
      'The physical equipment deployed at the edge: autonomous drones, weatherproof docking stations, optical/thermal cameras, environmental sensors, and compatible ground robotics that capture reality and execute physical actions.',
    analogy: 'The eyes, wings, and charging bases stationed on site—performing physical work so humans stay out of harm’s way.',
    inputs: [
      'Mission commands, waypoint trajectories, and gimbal/payload instructions',
      'Dock open/close, charging, and pre-flight readiness checks',
      'Emergency Return-to-Home (RTH) or pause commands',
    ],
    outputs: [
      'High-resolution RGB, zoom, radiometric thermal, and LiDAR data',
      'Live positional telemetry (GPS/RTK), battery state, and link quality',
      'Local weather station readings (wind, rain, temperature) from docks',
    ],
    relationships: [
      { target: 'core', label: 'Receives encrypted flight commands and streams video/telemetry up to Core Platform' },
      { target: 'ai', label: 'Supplies raw optical and thermal frames that Verkos AI converts into detections' },
      { target: 'industry', label: 'Physically traverses solar fields, mines, ports, and perimeters' },
    ],
    customerOutcomes: [
      'Hardware-agnostic compatibility avoids vendor lock-in across drone & dock models',
      'Weatherproof docks enable automated charging and rapid 24/7 deployment',
      'Interchangeable payloads adapt one fleet to thermal, mapping, or security tasks',
    ],
    components: [
      {
        id: 'drone',
        name: 'Autonomous Enterprise Drone',
        role: 'Hardware-agnostic aircraft executing autonomous takeoff, flight, and precision landing.',
        detail: 'Carries dual/multi-sensor gimbals, obstacle sensing, and redundant links for industrial BVLOS missions.',
      },
      {
        id: 'dock',
        name: 'Automated Docking Station',
        role: 'Weatherproof hangar with automated hatch, rapid charging, and edge telemetry.',
        detail: 'Houses the drone on-site, monitors local wind/rain, and relays high-bandwidth data back to the platform.',
      },
      {
        id: 'camera-payload',
        name: 'Thermal & Optical Payloads',
        role: 'Radiometric thermal sensors, high-zoom RGB cameras, spotlights, and speakers.',
        detail: 'Captures fine-grained visual and thermal signatures required for panel inspection or night security.',
      },
      {
        id: 'sensors-robots',
        name: 'Ground Sensors & Compatible Robots',
        role: 'Weather stations, perimeter radars, acoustic sensors, and companion UGVs.',
        detail: 'Extends situational awareness across air and ground assets within a unified site footprint.',
      },
    ],
  },
];

export const ENTERPRISE_CAPABILITIES = [
  {
    id: 'hardware-compat',
    title: 'Hardware Compatibility',
    category: 'Ecosystem',
    summary: 'Supports heterogeneous fleets across major enterprise drones, automated docks, and payloads—avoiding single-vendor lock-in.',
  },
  {
    id: 'data-security',
    title: 'Data Security & Compliance',
    category: 'Security',
    summary: 'End-to-end encryption, role-based access control (RBAC), audit trails, and strict media governance aligned with enterprise security standards.',
  },
  {
    id: 'on-prem',
    title: 'On-Premise Deployment',
    category: 'Deployment',
    summary: 'Run the platform on local bare-metal servers or VMs (such as FlytBase On-Prem X2) so video, maps, and telemetry never leave the facility.',
  },
  {
    id: 'private-cloud',
    title: 'Private Cloud',
    category: 'Deployment',
    summary: 'Dedicated single-tenant cloud environments isolated for regulated enterprises requiring strict network boundaries.',
  },
  {
    id: 'hyperscaler',
    title: 'Hyperscaler Cloud',
    category: 'Deployment',
    summary: 'Managed global cloud deployment for rapid multi-region rollouts, elastic storage, and low-latency remote operations.',
  },
  {
    id: 'sovereign',
    title: 'Fully Sovereign Deployment',
    category: 'Deployment',
    summary: 'Air-gapped or national-sovereign hosting architectures designed for defense, critical infrastructure, and public sector mandates.',
  },
  {
    id: 'apis',
    title: 'Enterprise APIs & SDKs',
    category: 'Extensibility',
    summary: 'Programmatic REST APIs, webhooks, and developer interfaces to embed autonomous fleet control into custom enterprise applications.',
  },
  {
    id: 'flex-addons',
    title: 'Flex Add-Ons',
    category: 'Modularity',
    summary: 'Modular capability extensions allowing teams to activate specialized workflows, compliance packs, or AI modules as operations mature.',
  },
  {
    id: 'multi-site',
    title: 'Multi-Site Scalability',
    category: 'Scale',
    summary: 'Expand seamlessly from one pilot dock to dozens of synchronized sites managed by centralized remote operations teams.',
  },
];

// Mission Data-Flow Simulator trace: "Find an overheating solar panel"
export const SOLAR_DATA_FLOW_TRACE = {
  id: 'solar-overheat-trace',
  title: 'MISSION: Find an overheating solar panel',
  disclaimer:
    'Conceptual simulation for educational walkthroughs. Telemetry values, detections, and maintenance actions below are simulated—not live production metrics.',
  steps: [
    {
      stepNumber: 1,
      layerId: 'hardware',
      layerLabel: 'Layer 1 · Hardware & Infrastructure',
      flowType: 'commands',
      droneLocation: 'Dock Pad A-01 → Array Sector 4B (Alt 35m)',
      missionState: 'LAUNCHING & CAPTURING THERMAL SWEEP',
      dataTransmitted: 'Radiometric Thermal Frames (640×512) + RTK Pose + Battery 96%',
      layerProcessing: 'Dock hatch opens; thermal gimbal locks 85° nadir across PV rows 12–18.',
      aiDetection: 'Pending — raw thermal frames streaming upward.',
      businessAction: 'Automated inspection flight underway without on-site pilot travel.',
      packetLabel: 'Thermal Stream + GPS Telemetry',
    },
    {
      stepNumber: 2,
      layerId: 'core',
      layerLabel: 'Layer 2 · FlytBase Core Platform',
      flowType: 'telemetry',
      droneLocation: 'Array Sector 4B · Waypoint 14/24',
      missionState: 'SUPERVISING FLIGHT & SAFETY ENVELOPE',
      dataTransmitted: 'Low-Latency Video Feed + Wind Check (11 kt) + Geofence OK',
      layerProcessing: 'Core Platform enforces corridor geofence, monitors battery margin, and routes live stream.',
      aiDetection: 'Stream forwarded to Verkos AI pipeline in real time.',
      businessAction: 'Remote operator oversees multi-dock status from central command screen.',
      packetLabel: 'Validated Telemetry & Video Feed',
    },
    {
      stepNumber: 3,
      layerId: 'flinks',
      layerLabel: 'Layer 3 · Flinks & Integrations',
      flowType: 'integrations',
      droneLocation: 'Array Sector 4B · Row 15 Complete',
      missionState: 'BRIDGING ASSET CONTEXT & WORKFLOWS',
      dataTransmitted: 'Asset IDs (PV-INV-04 / String 15) ↔ Illustrative Maintenance Workflow',
      layerProcessing: 'Flinks correlates flight coordinates with site asset registry and prepares external webhook.',
      aiDetection: 'Contextual asset tags attached to thermal inspection frames.',
      businessAction: 'Existing enterprise maintenance system stays connected—no software replacement needed.',
      packetLabel: 'Asset Metadata & Webhook Bridge',
    },
    {
      stepNumber: 4,
      layerId: 'ai',
      layerLabel: 'Layer 4 · AI & Intelligence (Verkos AI)',
      flowType: 'insights',
      droneLocation: 'Returning to Dock Pad A-01 (Battery 74%)',
      missionState: 'ANALYZING THERMAL SIGNATURE',
      dataTransmitted: 'Simulated Anomaly Box: Panel #B15-08 (+22°C delta above baseline)',
      layerProcessing: 'Verkos AI agent isolates hotspot, filters cloud-shadow false positives, and drafts inspection brief.',
      aiDetection: 'SIMULATED DETECTION: Hotspot Anomaly on String B15, Panel 08 (High Confidence).',
      businessAction: 'Raw thermal video distilled into one verified, geo-tagged fault record.',
      packetLabel: 'Verified Anomaly & Inspection Brief',
    },
    {
      stepNumber: 5,
      layerId: 'industry',
      layerLabel: 'Layer 5 · Industry Solution (Solar Operations)',
      flowType: 'outcomes',
      droneLocation: 'Docked & Charging at Pad A-01',
      missionState: 'ACTIONABLE FINDING DELIVERED',
      dataTransmitted: 'Illustrative Work Order #WO-4082 · Geo-Pin + Thermal Snapshot',
      layerProcessing: 'Maintenance workflow logs the verified anomaly and routes technician instructions.',
      aiDetection: 'Confirmed Hotspot · String B15-08 · Recommended Junction Box Check.',
      businessAction: 'Solar O&M crew dispatches directly to Panel #B15-08, preventing yield loss and fire risk.',
      packetLabel: 'Actionable Maintenance Dispatch',
    },
  ],
};
