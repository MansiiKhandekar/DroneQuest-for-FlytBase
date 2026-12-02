// HQ Facility Map Definition (Tiled-compatible grid layout: 32x22 tiles @ 32px = 1024x704)
// 0 = Main Floor, 1 = Wall, 2 = Lab Floor, 3 = Hazard Apron, 4 = Outdoor Field Apron

export const TILE_SIZE = 32;
export const MAP_COLS = 32;
export const MAP_ROWS = 22;

export function buildHQTileGrid() {
  const grid = Array.from({ length: MAP_ROWS }, () => Array(MAP_COLS).fill(0));

  // Outer perimeter walls
  for (let c = 0; c < MAP_COLS; c++) {
    grid[0][c] = 1;
    grid[MAP_ROWS - 1][c] = 1;
  }
  for (let r = 0; r < MAP_ROWS; r++) {
    grid[r][0] = 1;
    grid[r][MAP_COLS - 1] = 1;
  }

  // Outdoor Solar Test Yard (top-right section, cols 21..30, rows 1..8)
  for (let r = 1; r <= 8; r++) {
    for (let c = 21; c <= 30; c++) {
      grid[r][c] = 4;
    }
  }
  // Wall dividing indoor HQ from outdoor yard with wide gate at rows 4..6
  for (let r = 1; r <= 8; r++) {
    if (r < 4 || r > 6) grid[r][20] = 1;
    else grid[r][20] = 3; // Gate threshold
  }
  for (let c = 20; c <= 30; c++) {
    if (c < 24 || c > 26) grid[9][c] = 1;
    else grid[9][c] = 3;
  }

  // Hardware Hangar Floor Accent (top-left cols 2..10, rows 2..8)
  for (let r = 2; r <= 8; r++) {
    for (let c = 2; c <= 10; c++) {
      grid[r][c] = r === 2 || r === 8 ? 3 : 0;
    }
  }

  // Control Centre & Labs Floor (bottom half rows 12..20)
  for (let r = 12; r <= 19; r++) {
    for (let c = 2; c <= 29; c++) {
      grid[r][c] = 2;
    }
  }

  // Internal room dividers with generous doorways
  for (let r = 13; r <= 20; r++) {
    if (r > 15 && r < 18) continue; // doorway
    grid[r][11] = 1;
    grid[r][21] = 1;
  }

  return grid;
}

export const HQ_ZONES = [
  { label: 'HARDWARE HQ & HANGAR', x: 6 * 32, y: 2 * 32 - 8 },
  { label: 'OPS LOBBY', x: 15 * 32, y: 2 * 32 - 8 },
  { label: 'FIELD GATE & SOLAR ARRAY', x: 25.5 * 32, y: 2 * 32 - 8 },
  { label: 'CONTROL CENTRE', x: 6 * 32, y: 12 * 32 - 8 },
  { label: 'INTEGRATION LAB (FLINKS)', x: 16 * 32, y: 12 * 32 - 8 },
  { label: 'INTELLIGENCE LAB (VERKOS AI)', x: 26 * 32, y: 12 * 32 - 8 },
];

export const HQ_STATIONS = [
  // Ops Lobby
  {
    id: 'npc-aria',
    name: 'Cmdr. Aria Patel',
    role: 'Head of Autonomous Operations',
    texture: 'npc-aria',
    tx: 14,
    ty: 5,
    kind: 'npc',
    layerId: 'core',
    summary: 'Your Operations Commander. Briefs missions and explains how the autonomy stack fits together.',
  },
  {
    id: 'mission-board',
    name: 'Mission Dispatch Board',
    role: 'Operations Hub',
    texture: 'station-board',
    tx: 17,
    ty: 4,
    kind: 'station',
    layerId: 'industry',
    summary: 'Review active enterprise missions, switch sectors, and launch end-to-end traces.',
  },
  {
    id: 'industry-map',
    name: 'Global Industry Map',
    role: 'Multi-Site Network Table',
    texture: 'station-board',
    tx: 16,
    ty: 9,
    kind: 'station',
    layerId: 'industry',
    summary: 'Shows how one autonomy platform scales across Solar, Mining, Security, Ports, and 6 more sectors.',
  },

  // Hardware HQ (Level 1)
  {
    id: 'drone-bay',
    name: 'Enterprise Drone Bay',
    role: 'Layer 1 · Physical Aircraft',
    texture: 'station-drone',
    tx: 4,
    ty: 4,
    kind: 'station',
    layerId: 'hardware',
    summary: 'Inspect the hardware-agnostic autonomous drone chassis, redundant links, and obstacle sensing.',
  },
  {
    id: 'dock-station',
    name: 'Automated Dock Pad A-01',
    role: 'Layer 1 · Weatherproof Base',
    texture: 'station-dock',
    tx: 8,
    ty: 4,
    kind: 'station',
    layerId: 'hardware',
    summary: 'Verify automated hatch, rapid battery charging, and local dock weather telemetry.',
  },
  {
    id: 'payload-rack',
    name: 'Thermal & Optical Payload Rack',
    role: 'Layer 1 · Sensors & Payloads',
    texture: 'station-payload',
    tx: 6,
    ty: 7,
    kind: 'station',
    layerId: 'hardware',
    summary: 'Mount the radiometric thermal + zoom camera gimbal for automated inspection sweeps.',
  },

  // Control Centre (Level 2)
  {
    id: 'npc-marcus',
    name: 'Marcus Chen',
    role: 'Fleet Flight Supervisor',
    texture: 'npc-marcus',
    tx: 4,
    ty: 14,
    kind: 'npc',
    layerId: 'core',
    summary: 'Leads remote one-to-many fleet supervision and BVLOS safety workflows.',
  },
  {
    id: 'control-console',
    name: 'Core Platform Flight Console',
    role: 'Layer 2 · Scheduling & Safety',
    texture: 'station-console',
    tx: 7,
    ty: 15,
    kind: 'station',
    layerId: 'core',
    summary: 'Configure automated flight schedules, geofences, and Return-to-Home failsafes.',
  },
  {
    id: 'telemetry-wall',
    name: 'Multi-Dock Telemetry Wall',
    role: 'Layer 2 · One-to-Many Ops',
    texture: 'station-console',
    tx: 6,
    ty: 18,
    kind: 'station',
    layerId: 'core',
    summary: 'Supervise live video feeds and multi-site dock status from one central interface.',
  },

  // Integration Lab (Level 3)
  {
    id: 'npc-priya',
    name: 'Priya Nair',
    role: 'Solutions Integration Lead',
    texture: 'npc-priya',
    tx: 14,
    ty: 14,
    kind: 'npc',
    layerId: 'flinks',
    summary: 'Connects autonomous operations to existing VMS, GIS, and maintenance tools via Flinks.',
  },
  {
    id: 'flinks-terminal',
    name: 'Flinks Integration Rack',
    role: 'Layer 3 · Enterprise Links',
    texture: 'station-flinks',
    tx: 17,
    ty: 16,
    kind: 'station',
    layerId: 'flinks',
    summary: 'Connect drone events and imagery to external apps without replacing existing enterprise software.',
  },

  // Intelligence Lab (Level 4)
  {
    id: 'npc-kenji',
    name: 'Dr. Kenji Sato',
    role: 'Physical AI Architect',
    texture: 'npc-kenji',
    tx: 24,
    ty: 14,
    kind: 'npc',
    layerId: 'ai',
    summary: 'Designs Verkos AI agents that turn raw aerial video into verified alerts and reports.',
  },
  {
    id: 'ai-terminal',
    name: 'Verkos AI Compute Node',
    role: 'Layer 4 · Physical AI Agents',
    texture: 'station-ai',
    tx: 27,
    ty: 16,
    kind: 'station',
    layerId: 'ai',
    summary: 'Calibrate simulated object detection, thermal anomaly flags, and automated inspection briefs.',
  },

  // Outdoor Solar Field Yard (Level 5)
  {
    id: 'solar-array',
    name: 'Solar Array Sector 4B',
    role: 'Layer 5 · Field Test Zone',
    texture: 'station-solar',
    tx: 26,
    ty: 4,
    kind: 'station',
    layerId: 'industry',
    summary: 'Live outdoor PV array testbed for running the 5-layer overheating solar panel sweep.',
  },
];
