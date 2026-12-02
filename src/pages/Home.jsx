import React from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  CubeTransparent,
  ShieldCheck,
  Stack,
  Cpu,
  PlugsConnected,
  ArrowRight,
} from '@phosphor-icons/react';
import { useDroneQuest } from '../context/DroneQuestContext';
import PixelFacilityBackdrop from '../components/PixelFacilityBackdrop/PixelFacilityBackdrop';

export default function Home() {
  const { setActivePage } = useDroneQuest();

  const pillars = [
    {
      icon: Stack,
      code: '01',
      title: '5-Layer Architecture',
      desc: 'From physical drones and docks to Core Platform, Flinks, Verkos AI, and vertical outcomes.',
    },
    {
      icon: Play,
      code: '02',
      title: 'Live Data-Flow Trace',
      desc: 'Watch commands, telemetry, integrations, and simulated AI insights move across every layer.',
    },
    {
      icon: Cpu,
      code: '03',
      title: '16-Bit Ops HQ Game',
      desc: 'Step in as a new autonomous operations manager and complete realistic enterprise missions.',
    },
    {
      icon: PlugsConnected,
      code: '04',
      title: '10 Industry Blueprints',
      desc: 'See how one hardware-agnostic platform adapts across solar, mining, security, ports, and more.',
    },
  ];

  return (
    <div style={{ position: 'relative', minHeight: 'calc(100vh - var(--nav-height))', display: 'flex', flexDirection: 'column' }}>
      {/* Cinematic Pixel-Art Industrial Facility Hero */}
      <section
        style={{
          position: 'relative',
          flex: 1,
          display: 'flex',
          alignItems: 'center',
          borderBottom: '1px solid var(--border-default)',
          overflow: 'hidden',
          padding: '64px 0',
        }}
      >
        <PixelFacilityBackdrop />
        {/* Gradient vignette so typography stays razor-sharp */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(90deg, rgba(26,26,26,0.95) 0%, rgba(26,26,26,0.82) 55%, rgba(26,26,26,0.62) 100%)',
            pointerEvents: 'none',
          }}
        />

        <div className="dq-container" style={{ position: 'relative', zIndex: 2 }}>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            style={{ maxWidth: 740 }}
          >
            <div className="dq-eyebrow" style={{ marginBottom: 16 }}>
              <span className="dq-eyebrow-dot" />
              <span>ENTERPRISE AUTONOMY SIMULATION · INSPIRED BY FLYTBASE</span>
            </div>

            <div
              className="font-mono"
              style={{
                fontSize: 13,
                letterSpacing: '0.28em',
                color: 'var(--text-secondary)',
                marginBottom: 8,
              }}
            >
              DRONEQUEST
            </div>

            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(2.4rem, 5vw, 4rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.02em',
                color: 'var(--text-heading)',
                marginBottom: 20,
              }}
            >
              THE FUTURE IS AUTONOMOUS
            </h1>

            <p
              style={{
                fontSize: 18,
                color: 'var(--text-body)',
                maxWidth: 600,
                margin: '0 0 32px 0',
              }}
            >
              Explore the technology behind autonomous drone operations. Walk the operations floor, inspect physical
              hardware, trace live telemetry across five architectural layers, and see how AI turns aerial feeds into
              enterprise action.
            </p>

            {/* Primary & Secondary CTAs */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginBottom: 32 }}>
              <button
                className="dq-btn dq-btn-primary"
                onClick={() => setActivePage('play')}
                style={{ padding: '13px 24px', fontSize: 13, fontWeight: 600, letterSpacing: '0.06em' }}
              >
                <Play size={16} weight="fill" />
                <span>START YOUR FIRST MISSION</span>
              </button>

              <button
                className="dq-btn dq-btn-ghost"
                onClick={() => setActivePage('explore')}
                style={{
                  padding: '13px 24px',
                  fontSize: 13,
                  fontWeight: 600,
                  letterSpacing: '0.06em',
                  background: 'rgba(36, 36, 36, 0.85)',
                }}
              >
                <CubeTransparent size={16} weight="regular" />
                <span>EXPLORE THE ARCHITECTURE</span>
              </button>
            </div>

            {/* Functional Status Strip */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <span className="dq-status dq-status-success">
                <ShieldCheck size={14} weight="fill" />
                <span>HARDWARE HQ READY</span>
              </span>
              <span className="dq-status dq-status-info">
                <CubeTransparent size={14} weight="fill" />
                <span>5-LAYER SVG VISUALIZER ONLINE</span>
              </span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Bottom Capabilities Strip */}
      <section style={{ background: 'var(--bg-surface)', padding: '28px 0' }}>
        <div className="dq-container">
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
              gap: 16,
            }}
          >
            {pillars.map((p) => {
              const Icon = p.icon;
              return (
                <div
                  key={p.code}
                  className="dq-panel"
                  style={{
                    padding: 18,
                    background: 'var(--bg-charcoal)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="font-mono" style={{ fontSize: 11, color: 'var(--signal-orange)' }}>
                      MODULE // {p.code}
                    </span>
                    <Icon size={18} color="#999999" />
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-heading)' }}>{p.title}</div>
                  <div style={{ fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{p.desc}</div>
                </div>
              );
            })}
          </div>

          <div
            style={{
              marginTop: 24,
              paddingTop: 18,
              borderTop: '1px solid var(--border-subtle)',
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 12,
              fontSize: 12,
              color: 'var(--text-muted)',
            }}
          >
            <span className="font-mono">An unofficial interactive product exploration.</span>
            <button
              onClick={() => setActivePage('industries')}
              style={{
                background: 'transparent',
                border: 'none',
                color: 'var(--text-body)',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
              }}
            >
              <span>Inspect Verkos AI Playground & 10 Industries</span>
              <ArrowRight size={14} color="#D95B28" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
