# DroneQuest
Try it here: https://drone-quest-for-flyt-base.vercel.app/
An unofficial, interactive product-education experience exploring enterprise drone autonomy, inspired by publicly available FlytBase materials.

DroneQuest combines a five-layer architecture explorer with a pixel-art operations HQ simulation and illustrative industry missions. It is an independent portfolio project and is not commissioned, endorsed, or affiliated with FlytBase.

## What is included

- **Five-layer architecture explorer:** Hardware & Infrastructure, Core Platform, Flinks & Integrations, AI & Intelligence (Verkos AI), and Industry Solutions.
- **Data-flow visualizer:** explores physical commands, video/telemetry, integrations, AI-generated insights, and business outcomes.
- **HQ simulation:** progressive missions covering hardware readiness, fleet orchestration, integrations, and AI-enabled inspection workflows.
- **Industry scenarios:** illustrative workflows across sectors such as solar, mining, security, public safety, and utilities.
- **AI playground:** simulated detections and reports to demonstrate how raw aerial data can become operational information.

## Important accuracy note

This project is an educational simulation. AI detections, confidence values, coordinates, mission outcomes, integrations, and workflow events shown in the experience are illustrative and simulated. They are not live FlytBase data, verified product integrations, or performance claims. Refer to FlytBase's official product documentation for current supported capabilities.

## Run locally

Requirements: Node.js (LTS recommended) and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (typically `http://localhost:5173`).

## Production build

```bash
npm run build
npm run preview
```

The production output is generated in `dist/`.

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repository into Vercel.
3. Vercel should detect Vite automatically. Use:
   - Build command: `npm run build`
   - Output directory: `dist`
   - Install command: `npm install`
4. Deploy.

No environment variables are required by the current frontend project.

## Tech stack

- React
- Vite
- Phaser
- Framer Motion
- Phosphor Icons
- SVG-based architecture visualizations

## Project status

Independent portfolio prototype. The current experience is frontend-only and uses local simulated mission and AI data; it does not connect to live drones, docks, enterprise systems, or FlytBase services.
