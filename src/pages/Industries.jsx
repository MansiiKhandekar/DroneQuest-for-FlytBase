import React, { useState } from 'react';
import {
  Buildings,
  ArrowRight,
  Cpu,
  HardDrive,
  PlugsConnected,
  Sparkle,
  CheckCircle,
} from '@phosphor-icons/react';
import { INDUSTRIES } from '../data/industries';
import AIPlayground from '../components/AIPlayground/AIPlayground';
import { useDroneQuest } from '../context/DroneQuestContext';

function IndustryScenarioGraphic({ industry }) {
  // Crisp minimalist industrial schematic SVG tailored to the industry category
  return (
    <svg
      viewBox="0 0 360 140"
      style={{
        width: '100%',
        height: 150,
        background: '#14171B',
        border: '1px solid var(--border-default)',
        display: 'block',
      }}
    >
      <defs>
        <pattern id="indGrid" width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#1E232A" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="360" height="140" fill="url(#indGrid)" />

      {/* Ground / Site Base */}
      <rect x="20" y="96" width="320" height="24" fill="#1F242B" stroke="#323842" />
      {/* Dock Station */}
      <rect x="34" y="80" width="34" height="16" fill="#2A2D32" stroke="#D95B28" />
      <text x="38" y="91" fill="#F0F0F0" fontFamily="Geist Mono, monospace" fontSize="7">
        DOCK-01
      </text>

      {/* Site Asset Silhouette */}
      <rect x="115" y="64" width="44" height="32" fill="#24384E" stroke="#3E6F9E" />
      <rect x="170" y="54" width="52" height="42" fill="#212E3C" stroke="#3E6F9E" />
      <rect x="235" y="68" width="60" height="28" fill="#2A2724" stroke="#D9A441" />

      {/* Autonomous Flight Path Arc */}
      <path
        d="M 51 78 Q 160 16 265 62"
        fill="none"
        stroke="#D95B28"
        strokeWidth="1.6"
        strokeDasharray="5 4"
      />

      {/* Drone Icon */}
      <g transform="translate(154, 30)">
        <rect x="0" y="0" width="16" height="7" fill="#F0F0F0" />
        <rect x="5" y="7" width="6" height="4" fill="#D95B28" />
        <line x1="-5" y1="0" x2="4" y2="0" stroke="#999999" strokeWidth="2" />
        <line x1="12" y1="0" x2="21" y2="0" stroke="#999999" strokeWidth="2" />
        <polygon points="8,11 -6,58 22,58" fill="rgba(217, 91, 40, 0.14)" />
      </g>

      <text x="20" y="20" fill="#999999" fontFamily="Geist Mono, monospace" fontSize="9">
        SCENARIO // {industry.name.toUpperCase()}
      </text>
      <text x="20" y="133" fill="#7CE0BE" fontFamily="Geist Mono, monospace" fontSize="8">
        AUTONOMOUS ROUTE ACTIVE · {industry.accentTag.toUpperCase()}
      </text>
    </svg>
  );
}

export default function Industries() {
  const [selectedId, setSelectedId] = useState(INDUSTRIES[0].id);
  const { setActivePage, setSelectedLayerId } = useDroneQuest();

  const selected = INDUSTRIES.find((i) => i.id === selectedId) || INDUSTRIES[0];

  const layerSteps = [
    { key: 'hardware', label: 'L1 · Hardware & Infrastructure', icon: HardDrive, color: '#D95B28' },
    { key: 'core', label: 'L2 · Core Platform', icon: Cpu, color: '#3E6F9E' },
    { key: 'flinks', label: 'L3 · Flinks & Integrations', icon: PlugsConnected, color: '#D9A441' },
    { key: 'ai', label: 'L4 · Verkos AI Intelligence', icon: Sparkle, color: '#3A7A65' },
    { key: 'outcome', label: 'L5 · Operational Outcome', icon: CheckCircle, color: '#F0F0F0' },
  ];

  return (
    <div className="dq-container" style={{ paddingTop: 28, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 28 }}>
      {/* Page Header */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div>
          <div className="dq-eyebrow" style={{ marginBottom: 6 }}>
            <span className="dq-eyebrow-dot" />
            <span>INDUSTRY SOLUTIONS & VERKOS AI</span>
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}>
            One Autonomy Architecture Across Ten Industries
          </h1>
        </div>
        <button
          className="dq-btn"
          onClick={() => {
            setSelectedLayerId('industry');
            setActivePage('explore');
          }}
        >
          <span>Inspect Layer 5 in Architecture</span>
          <ArrowRight size={15} color="#D95B28" />
        </button>
      </div>

      {/* 10 Industry Selector + Detail Blueprint */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '280px minmax(0, 1fr)',
          gap: 18,
          alignItems: 'start',
        }}
        className="industries-grid"
      >
        {/* Left: 10 Industry List */}
        <div className="dq-panel" style={{ padding: 10, display: 'flex', flexDirection: 'column', gap: 4 }}>
          <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-muted)', padding: '6px 8px' }}>
            SELECT SECTOR ({INDUSTRIES.length})
          </div>
          {INDUSTRIES.map((ind) => {
            const active = ind.id === selected.id;
            return (
              <button
                key={ind.id}
                onClick={() => setSelectedId(ind.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '9px 10px',
                  textAlign: 'left',
                  background: active ? 'var(--bg-elevated)' : 'transparent',
                  border: `1px solid ${active ? '#D95B28' : 'transparent'}`,
                  borderRadius: 2,
                  color: active ? 'var(--text-heading)' : 'var(--text-secondary)',
                  fontSize: 13.5,
                  fontWeight: active ? 600 : 400,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Buildings size={15} color={active ? '#D95B28' : '#767676'} />
                  <span>{ind.name}</span>
                </span>
                {active && <ArrowRight size={13} color="#D95B28" />}
              </button>
            );
          })}
        </div>

        {/* Right: Selected Industry Blueprint */}
        <div className="dq-panel" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
            <div>
              <span className="dq-status dq-status-info" style={{ marginBottom: 8 }}>
                <span>{selected.accentTag}</span>
              </span>
              <h2 className="font-display" style={{ fontSize: 26 }}>
                {selected.name}
              </h2>
              <p style={{ margin: '4px 0 0 0', color: 'var(--text-secondary)', fontSize: 14 }}>{selected.tagline}</p>
            </div>
          </div>

          <IndustryScenarioGraphic industry={selected} />

          {/* Business Problem */}
          <div
            style={{
              padding: 14,
              background: 'var(--bg-charcoal)',
              borderLeft: '3px solid var(--signal-orange)',
            }}
          >
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--signal-orange)', marginBottom: 4 }}>
              ENTERPRISE BUSINESS PROBLEM
            </div>
            <div style={{ fontSize: 14, color: 'var(--text-body)' }}>{selected.problem}</div>
          </div>

          {/* 5-Layer Architecture Breakdown */}
          <div>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 10 }}>
              HOW THE FIVE LAYERS SOLVE IT
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {layerSteps.map((st) => {
                const Icon = st.icon;
                return (
                  <div
                    key={st.key}
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '210px 1fr',
                      gap: 12,
                      padding: '10px 12px',
                      background: 'var(--bg-charcoal)',
                      border: '1px solid var(--border-subtle)',
                      alignItems: 'center',
                    }}
                    className="ind-step-row"
                  >
                    <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: st.color }}>
                      <Icon size={15} />
                      <span>{st.label}</span>
                    </div>
                    <div style={{ fontSize: 13, color: 'var(--text-body)' }}>{selected.architectureFlow[st.key]}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Simulated Verkos AI Playground */}
      <AIPlayground />

      <style>{`
        @media (max-width: 900px) {
          .industries-grid {
            grid-template-columns: 1fr !important;
          }
          .ind-step-row {
            grid-template-columns: 1fr !important;
            gap: 4px !important;
          }
        }
      `}</style>
    </div>
  );
}
