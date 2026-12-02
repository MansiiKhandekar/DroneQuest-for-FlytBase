// 8 Progressive Enterprise Missions for DroneQuest
// Level 1 (Hardware HQ) is the flagship complete start; Levels 2–8 extend through the facility & field sites.

export const MISSIONS = [
  {
    id: 'level-1-hardware-hq',
    level: 1,
    zoneName: 'Hardware HQ',
    title: 'Prepare First Autonomous Inspection',
    npcName: 'Cmdr. Aria Patel',
    npcRole: 'Head of Autonomous Operations',
    xpReward: 150,
    focusLayers: ['hardware'],
    briefing:
      'Welcome to FlytBase-inspired Autonomous Ops HQ! Before a single autonomous flight can run, physical hardware must be inspected and paired. Walk to the Drone Hangar, Docking Station, and Thermal Payload Rack to verify readiness and prep your first aircraft.',
    objectives: [
      { id: 'talk-aria', label: 'Speak with Cmdr. Aria Patel at Ops Desk', station: 'npc-aria' },
      { id: 'inspect-drone', label: 'Inspect Enterprise Drone at Hangar Bay', station: 'drone-bay' },
      { id: 'inspect-dock', label: 'Check Weatherproof Docking Station', station: 'dock-station' },
      { id: 'equip-payload', label: 'Mount Thermal Payload at Sensor Rack', station: 'payload-rack' },
    ],
    requiredOrder: false,
    simulatedOutcome: {
      headline: 'Hardware Pre-Flight Readiness Verified',
      details:
        'Enterprise Drone paired with Dock Pad A-01. Radiometric thermal payload calibrated, local wind sensor nominal (9 kt), and battery at 98%.',
      layerImpact: 'Layer 1 (Hardware & Infrastructure) is now online and streaming telemetry to the Core Platform.',
    },
  },
  {
    id: 'level-2-control-centre',
    level: 2,
    zoneName: 'Control Centre',
    title: 'Schedule & Monitor One-to-Many Flight',
    npcName: 'Marcus Chen',
    npcRole: 'Fleet Flight Supervisor',
    xpReward: 175,
    focusLayers: ['hardware', 'core'],
    briefing:
      'Now that hardware is ready, step into the Control Centre. Here the Core Platform coordinates flight automation, safety geofences, and one-to-many fleet supervision. Configure a scheduled corridor route and verify BVLOS safety checks.',
    objectives: [
      { id: 'talk-marcus', label: 'Brief with Marcus at the Control Centre', station: 'npc-marcus' },
      { id: 'config-route', label: 'Set Flight Schedule & Geofence at Console', station: 'control-console' },
      { id: 'verify-fleet', label: 'Confirm Multi-Dock Telemetry Wall', station: 'telemetry-wall' },
    ],
    simulatedOutcome: {
      headline: 'Autonomous Route & Safety Envelope Active',
      details:
        'Core Platform scheduled recurring 09:00 & 15:00 inspection loops across 2 docks with automated RTH battery thresholds and live video relay.',
      layerImpact: 'Layer 2 (Core Platform) now orchestrates physical hardware without manual piloting.',
    },
  },
  {
    id: 'level-3-integration-lab',
    level: 3,
    zoneName: 'Integration Lab',
    title: 'Connect Maintenance System via Flinks',
    npcName: 'Priya Nair',
    npcRole: 'Solutions Integration Lead',
    xpReward: 200,
    focusLayers: ['core', 'flinks'],
    briefing:
      'Enterprises already rely on VMS, GIS, and maintenance trackers—they shouldn’t have to replace them. Visit the Integration Lab to wire a Flinks bridge between drone telemetry and an illustrative maintenance workflow.',
    objectives: [
      { id: 'talk-priya', label: 'Meet Priya at the Integration Lab', station: 'npc-priya' },
      { id: 'link-flinks', label: 'Configure Flinks Webhook Bridge', station: 'flinks-terminal' },
    ],
    simulatedOutcome: {
      headline: 'Bi-Directional Flinks Pipeline Connected',
      details:
        'Configured event hook: ground sensor alarms trigger drone dispatch, and post-flight anomaly metadata routes to the illustrative maintenance queue.',
      layerImpact: 'Layer 3 (Flinks & Integrations) links aerial robotics into existing enterprise software.',
    },
  },
  {
    id: 'level-4-intelligence-lab',
    level: 4,
    zoneName: 'Intelligence Lab',
    title: 'Configure Verkos AI Inspection Agent',
    npcName: 'Dr. Kenji Sato',
    npcRole: 'Physical AI Architect',
    xpReward: 225,
    focusLayers: ['core', 'flinks', 'ai'],
    briefing:
      'Raw video hours overwhelm operators. In the Intelligence Lab, configure a Verkos AI agent to scan simulated thermal and optical feeds so only verified, actionable findings surface.',
    objectives: [
      { id: 'talk-kenji', label: 'Consult Dr. Kenji at the AI Lab', station: 'npc-kenji' },
      { id: 'arm-verkos', label: 'Activate Verkos AI Anomaly Profile', station: 'ai-terminal' },
    ],
    simulatedOutcome: {
      headline: 'Verkos AI Agent Deployed on Live Stream',
      details:
        'Agent calibrated to detect thermal hotspots (+15°C delta) and unauthorized perimeter entries, producing geo-tagged briefs automatically.',
      layerImpact: 'Layer 4 (AI & Intelligence) transforms raw pixels into structured decisions.',
    },
  },
  {
    id: 'level-5-solar-farm',
    level: 5,
    zoneName: 'Solar Farm Sector 4B',
    title: 'Find Overheating Solar Panel (End-to-End)',
    npcName: 'Elena Vance',
    npcRole: 'Solar O&M Director',
    xpReward: 300,
    focusLayers: ['hardware', 'core', 'flinks', 'ai', 'industry'],
    briefing:
      'All five layers converge in the field! Step through the North Gate to Solar Farm Sector 4B, launch the thermal dock sweep, and trace an overheating panel finding all the way to a maintenance dispatch.',
    objectives: [
      { id: 'visit-solar', label: 'Deploy to Solar Array Field Zone', station: 'solar-array' },
      { id: 'run-solar-sweep', label: 'Execute Full 5-Layer Thermal Trace', station: 'mission-board' },
    ],
    simulatedOutcome: {
      headline: 'Simulated Fault Isolated: Panel #B15-08 (+22°C)',
      details:
        'Thermal drone swept Sector 4B, Core Platform supervised BVLOS return, Verkos AI flagged hotspot #B15-08, and Flinks logged illustrative Work Order #WO-4082.',
      layerImpact: 'All 5 Layers executed seamlessly to solve a real solar maintenance bottleneck.',
    },
  },
  {
    id: 'level-6-mining-site',
    level: 6,
    zoneName: 'Mining Pit Alpha',
    title: 'Large-Scale Haul & Stockpile Automation',
    npcName: 'Cmdr. Aria Patel',
    npcRole: 'Head of Autonomous Operations',
    xpReward: 275,
    focusLayers: ['hardware', 'core', 'flinks', 'industry'],
    briefing:
      'Mining pits span miles of rugged benches. Use repeatable corridor routes and photogrammetry Flinks to automate safe stockpile surveys without halting haul trucks.',
    objectives: [
      { id: 'survey-mine', label: 'Inspect Mining Sector Map & Route', station: 'industry-map' },
      { id: 'dispatch-mine', label: 'Launch Multi-Bench Survey Schedule', station: 'control-console' },
    ],
    simulatedOutcome: {
      headline: 'Stockpile Volumetric Loop Completed',
      details:
        'RTK survey flight captured 3.2 sq km pit bench; Flinks pushed frames to 3D mapping pipeline with zero crew exposure.',
      layerImpact: 'Demonstrated repeatable large-site orchestration across Core Platform + Flinks.',
    },
  },
  {
    id: 'level-7-security-perimeter',
    level: 7,
    zoneName: 'Security Perimeter',
    title: 'Alarm-Driven Autonomous Patrol',
    npcName: 'Marcus Chen',
    npcRole: 'Fleet Flight Supervisor',
    xpReward: 300,
    focusLayers: ['hardware', 'core', 'flinks', 'ai', 'industry'],
    briefing:
      'A fence sensor alert just fired at Sector 3 West! Connect the alarm trigger, launch a night-capable drone from its dock, and let Verkos AI verify whether it is an intruder or wildlife.',
    objectives: [
      { id: 'check-alarm', label: 'Acknowledge Perimeter Alarm at VMS Link', station: 'flinks-terminal' },
      { id: 'verify-intruder', label: 'Run Verkos AI Perimeter Verification', station: 'ai-terminal' },
    ],
    simulatedOutcome: {
      headline: 'Intrusion Verified & Guard Team Guided',
      details:
        'Drone arrived overhead in simulated rapid response; Verkos AI confirmed unauthorized person at Gate 3W and streamed live clip to VMS.',
      layerImpact: 'Alarm-to-flight loop turned passive sensors into active aerial verification.',
    },
  },
  {
    id: 'level-8-ops-network',
    level: 8,
    zoneName: 'Global Ops Network',
    title: 'One-to-Many Multi-Site Supervision',
    npcName: 'Cmdr. Aria Patel',
    npcRole: 'Head of Autonomous Operations',
    xpReward: 400,
    focusLayers: ['hardware', 'core', 'flinks', 'ai', 'industry'],
    briefing:
      'Final certification: supervise Solar, Mining, Port, and Data Centre docks simultaneously from HQ—showing how one enterprise operator scales autonomous operations across regions.',
    objectives: [
      { id: 'sync-network', label: 'Synchronize All 4 Regional Sites at Map', station: 'industry-map' },
      { id: 'complete-network', label: 'Confirm Multi-Site Autonomous Cadence', station: 'telemetry-wall' },
    ],
    simulatedOutcome: {
      headline: 'Enterprise Multi-Site Network Certified',
      details:
        'A single remote operations lead now oversees 4 distributed sites with unified safety rules, sovereign/cloud flexibility, and AI-filtered alerts.',
      layerImpact: 'Complete 5-layer enterprise autonomy architecture mastered across sites.',
    },
  },
];
