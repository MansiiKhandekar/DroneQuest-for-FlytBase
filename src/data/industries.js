// All 10 Enterprise Industries with scenario, business problem, and 5-layer breakdown

export const INDUSTRIES = [
  {
    id: 'solar',
    name: 'Solar Operations',
    tagline: 'Utility-scale PV thermal sweeps & rapid fault isolation',
    problem:
      'Manual thermal walkthroughs across hundreds of acres of solar panels take weeks, miss intermittent diode hotspots, and delay corrective maintenance while energy yield quietly degrades.',
    architectureFlow: {
      hardware: 'Thermal + RGB drone stationed in an on-site weatherproof dock.',
      core: 'Schedules recurring noon irradiance grid flights and supervises fleet safety.',
      flinks: 'Exports imagery to mapping/GIS platforms and sends illustrative work-order alerts to O&M queues.',
      ai: 'Verkos AI flags anomalous hotspot cells and filters harmless reflections or cloud shadows.',
      outcome: 'Maintenance teams receive exact string & panel coordinates within minutes of landing.',
    },
    scenarioType: 'solar-grid',
    accentTag: 'Thermal Inspection',
  },
  {
    id: 'mining',
    name: 'Mining',
    tagline: 'Repeatable stockpile surveys, haul-road checks & pit safety',
    problem:
      'Sending surveyors onto unstable benches, active haul roads, or blast zones exposes staff to severe safety risks and slows down volumetric inventory reporting.',
    architectureFlow: {
      hardware: 'RTK-equipped survey drone and ruggedized dock positioned near pit operations.',
      core: 'Executes repeatable corridor & volumetric grid routes across vast multi-bench terrain.',
      flinks: 'Pipes captured imagery directly into photogrammetry platforms (e.g., Strayos / Pix4D) via Flinks.',
      ai: 'Verkos AI monitors haul-road obstructions, slope anomalies, and equipment presence.',
      outcome: 'Safe, frequent stockpile reconciliations and hazard visibility without halting pit traffic.',
    },
    scenarioType: 'mining-pit',
    accentTag: 'Large-Scale Site Ops',
  },
  {
    id: 'security',
    name: 'Security Services',
    tagline: 'Alarm-triggered perimeter verification & autonomous patrols',
    problem:
      'Large industrial sites generate frequent fence and motion false alarms; dispatching guards to every distant alert is slow, costly, and leaves blind spots.',
    architectureFlow: {
      hardware: 'Zoom + thermal night-capable drone in rapid-launch docking stations.',
      core: 'Launches within seconds on alarm, streams live video to watchfloors under BVLOS safety rules.',
      flinks: 'Connects directly to VMS walls (Milestone / Genetec) and perimeter intrusion sensors.',
      ai: 'Verkos AI distinguishes intruders or vehicles from wildlife and generates incident clips.',
      outcome: 'Faster alarm verification, reduced guard fatigue, and documented incident evidence.',
    },
    scenarioType: 'perimeter-fence',
    accentTag: 'Alarm-to-Flight',
  },
  {
    id: 'public-safety',
    name: 'Public Safety',
    tagline: 'Drone as First Responder (DFR) situational awareness',
    problem:
      'First responders arriving at emergency scenes often lack immediate aerial visibility into traffic, hazards, or suspect movement.',
    architectureFlow: {
      hardware: 'Strategically staged rooftop docks with high-zoom optical and thermal drones.',
      core: 'Enables remote dispatchers to launch ahead of ground units and oversee airspace deconfliction.',
      flinks: 'Integrates with CAD/VMS tools and UTM/DAA airspace awareness feeds.',
      ai: 'Verkos AI highlights vehicles, crowd movement, or thermal heat signatures in real time.',
      outcome: 'Command teams gain eyes-on-scene before ground crews arrive, improving response safety.',
    },
    scenarioType: 'city-dfr',
    accentTag: 'Rapid Response',
  },
  {
    id: 'utilities',
    name: 'Electric Utilities',
    tagline: 'Substation thermography & transmission corridor monitoring',
    problem:
      'Substation transformers, insulators, and remote power lines are hazardous to inspect manually and vulnerable to undetected thermal degradation.',
    architectureFlow: {
      hardware: 'Precision thermal/optical drones stationed inside or near high-voltage substations.',
      core: 'Enforces strict electromagnetic/structure standoff geofences and scheduled sweeps.',
      flinks: 'Syncs inspection archives and thermal logs to utility asset health workflows.',
      ai: 'Verkos AI compares transformer bushing temperatures against baseline thresholds.',
      outcome: 'Proactive grid reliability and fewer unplanned outages without putting crews near live gear.',
    },
    scenarioType: 'substation',
    accentTag: 'Grid Reliability',
  },
  {
    id: 'oil-gas',
    name: 'Oil & Gas',
    tagline: 'Refinery, tank farm & pipeline corridor integrity',
    problem:
      'Expansive refineries and remote pipelines require constant monitoring for leaks, flare anomalies, and unauthorized encroachment across hazardous environments.',
    architectureFlow: {
      hardware: 'Industrial drones with thermal/gas-sensing payloads operating from perimeter docks.',
      core: 'Coordinates multi-kilometer linear corridor patrols and automated safety abort logic.',
      flinks: 'Routes alerts into SCADA/plant monitoring dashboards and maintenance trackers.',
      ai: 'Verkos AI detects unusual thermal plumes, perimeter vehicles, or pipeline anomalies.',
      outcome: 'Continuous asset integrity checks with minimal human exposure in classified zones.',
    },
    scenarioType: 'refinery',
    accentTag: 'Corridor & Flare Ops',
  },
  {
    id: 'maritime-ports',
    name: 'Maritime Ports',
    tagline: 'Berth security, yard logistics & coastal perimeter oversight',
    problem:
      'Busy container terminals span miles of waterfront where ground vehicles face bottlenecks and blind spots between stacked containers.',
    architectureFlow: {
      hardware: 'Marine-grade corrosion-resistant docks and optical/thermal drones along port berths.',
      core: 'Runs scheduled yard sweeps and coordinated multi-dock coverage across terminals.',
      flinks: 'Streams aerial feeds into port security VMS and terminal operations tools.',
      ai: 'Verkos AI counts container-yard vehicles, flags restricted-zone entry, and tracks unusual events.',
      outcome: 'Unified aerial visibility over cargo yards, gates, and waterside perimeters.',
    },
    scenarioType: 'port-terminal',
    accentTag: 'Terminal Oversight',
  },
  {
    id: 'railroads',
    name: 'Railroads',
    tagline: 'Track corridor patrols, yard security & obstruction checks',
    problem:
      'Rail yards and right-of-way corridors suffer from trespassing, cargo theft, and weather-related track obstructions that are costly to patrol manually.',
    architectureFlow: {
      hardware: 'Dock-based drones positioned at rail yards and key corridor junctions.',
      core: 'Executes linear trackside patrols and alarm-triggered dispatches managed centrally.',
      flinks: 'Connects trackside sensor triggers and streams video to rail security centers.',
      ai: 'Verkos AI spots unauthorized yard intrusion, railcar anomalies, or debris on tracks.',
      outcome: 'Safer rail corridors, faster incident verification, and reduced operational delays.',
    },
    scenarioType: 'rail-yard',
    accentTag: 'Linear Corridor Ops',
  },
  {
    id: 'construction',
    name: 'Construction',
    tagline: 'Automated site progress capture & safety compliance checks',
    problem:
      'Manual site walks and ad-hoc drone flights produce inconsistent progress records, delaying stakeholder updates and earthwork verification.',
    architectureFlow: {
      hardware: 'Portable dock stationed on site for automated weekly or daily capture flights.',
      core: 'Schedules identical repeatable photo/mapping trajectories across project phases.',
      flinks: 'Automatically pushes raw imagery to DroneDeploy/Pix4D and project dashboards.',
      ai: 'Verkos AI tracks vehicle counts, zone activity, and unusual site events.',
      outcome: 'Consistent, audit-ready visual timelines and faster earthwork verification.',
    },
    scenarioType: 'construction-site',
    accentTag: 'Progress Tracking',
  },
  {
    id: 'data-centres',
    name: 'Data Centres',
    tagline: 'High-security campus patrol, rooftop HVAC & perimeter defense',
    problem:
      'Hyperscale data centre campuses require strict 24/7 physical security and continuous rooftop chiller/generator inspections under tight data-sovereignty rules.',
    architectureFlow: {
      hardware: 'On-site docks running over private or on-prem networks with thermal/zoom drones.',
      core: 'Deploys via On-Premise or Private Cloud so sensitive campus footage stays strictly local.',
      flinks: 'Integrates with campus access control, fence alarms, and facility VMS.',
      ai: 'Verkos AI verifies fence alerts and spots overheating rooftop cooling or power units.',
      outcome: 'Sovereign, round-the-clock campus protection and proactive facility uptime.',
    },
    scenarioType: 'data-centre',
    accentTag: 'Sovereign Security',
  },
];
