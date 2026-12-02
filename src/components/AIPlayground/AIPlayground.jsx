import React, { useState } from 'react';
import {
  Eye,
  Warning,
  CheckCircle,
  Sparkle,
  FileText,
  ArrowRight,
  VideoCamera,
} from '@phosphor-icons/react';
import { AI_PLAYGROUND_TASKS } from '../../data/aiPlayground';

/**
 * Simulated Verkos AI Agent Playground
 * Demonstrates the difference between raw aerial footage and actionable enterprise intelligence.
 * All detections and outputs are explicitly labeled as simulated.
 */
export default function AIPlayground() {
  const [selectedTaskId, setSelectedTaskId] = useState(AI_PLAYGROUND_TASKS[1].id);
  const [showOverlay, setShowOverlay] = useState(true);

  const task = AI_PLAYGROUND_TASKS.find((t) => t.id === selectedTaskId) || AI_PLAYGROUND_TASKS[0];

  const colorForKind = (kind) => {
    if (kind === 'error') return '#F43F5E';
    if (kind === 'warning') return '#D9A441';
    if (kind === 'success') return '#3A7A65';
    return '#3E6F9E';
  };

  return (
    <div className="dq-panel" style={{ padding: 22, background: 'var(--bg-surface)' }}>
      {/* Header */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 12,
          paddingBottom: 16,
          borderBottom: '1px solid var(--border-default)',
          marginBottom: 16,
        }}
      >
        <div>
          <div className="dq-eyebrow" style={{ marginBottom: 4 }}>
            <span className="dq-eyebrow-dot" />
            <span>VERKOS AI AGENT PLAYGROUND · SIMULATED</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 22 }}>
            From Raw Drone Footage to Actionable Intelligence
          </h2>
        </div>

        <span className="dq-status dq-status-warning">
          <Warning size={14} weight="fill" />
          <span>ALL DETECTIONS SIMULATED</span>
        </span>
      </div>

      {/* Task Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 18 }}>
        {AI_PLAYGROUND_TASKS.map((t) => {
          const active = t.id === task.id;
          return (
            <button
              key={t.id}
              onClick={() => setSelectedTaskId(t.id)}
              className={`dq-btn ${active ? 'dq-btn-primary' : ''}`}
              style={{ padding: '8px 14px', fontSize: 12.5 }}
            >
              <Sparkle size={14} weight={active ? 'fill' : 'regular'} />
              <span>{t.title}</span>
            </button>
          );
        })}
      </div>

      {/* Raw vs Actionable Comparison */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.1fr) minmax(0, 1fr)',
          gap: 16,
          alignItems: 'stretch',
        }}
        className="ai-compare-grid"
      >
        {/* Left: Simulated Visual Frame (Raw vs AI Overlay Toggle) */}
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)' }}>
              <VideoCamera size={14} color="#3E6F9E" />
              <span>{task.sourceFeed}</span>
            </span>

            <button
              onClick={() => setShowOverlay((v) => !v)}
              className="font-mono"
              style={{
                padding: '4px 9px',
                fontSize: 10.5,
                background: showOverlay ? 'var(--signal-orange-soft)' : 'var(--bg-elevated)',
                border: `1px solid ${showOverlay ? '#D95B28' : 'var(--border-default)'}`,
                color: '#F0F0F0',
                borderRadius: 2,
              }}
            >
              {showOverlay ? 'VIEWING: AI ANNOTATED' : 'VIEWING: RAW FOOTAGE'}
            </button>
          </div>

          {/* Crisp SVG Simulated Aerial Scene */}
          <div style={{ position: 'relative', border: '1px solid var(--border-default)', background: '#121519', aspectRatio: '16 / 9', overflow: 'hidden' }}>
            <svg viewBox="0 0 320 180" style={{ width: '100%', height: '100%', display: 'block' }}>
              <rect width="320" height="180" fill="#13171C" />
              {/* Subtle sensor scanlines */}
              {[0, 30, 60, 90, 120, 150].map((y) => (
                <line key={y} x1="0" y1={y} x2="320" y2={y} stroke="#1D2229" strokeWidth="1" />
              ))}

              {/* Scenario Geometry */}
              {task.id === 'overheat-solar' && (
                <g>
                  {[0, 1, 2, 3].map((r) =>
                    [0, 1, 2, 3, 4].map((c) => {
                      const hot = r === 1 && c === 2;
                      return (
                        <rect
                          key={`${r}-${c}`}
                          x={34 + c * 52}
                          y={26 + r * 34}
                          width="44"
                          height="26"
                          fill={hot ? (showOverlay ? '#8F2D14' : '#4E3127') : '#1E344B'}
                          stroke={hot ? '#D95B28' : '#2E4F70'}
                          strokeWidth="1"
                        />
                      );
                    })
                  )}
                </g>
              )}

              {task.id === 'detect-intruder' && (
                <g>
                  <rect x="0" y="95" width="320" height="85" fill="#181C18" />
                  {/* Fence line */}
                  <line x1="20" y1="100" x2="300" y2="100" stroke="#5C5C5C" strokeWidth="2" strokeDasharray="6 4" />
                  {/* Intruder silhouette */}
                  <rect x="208" y="92" width="12" height="22" fill="#D9A441" />
                  <circle cx="214" cy="86" r="5" fill="#D9A441" />
                </g>
              )}

              {task.id === 'count-vehicles' && (
                <g>
                  <rect x="24" y="24" width="272" height="132" fill="#1C1E22" stroke="#2F333A" />
                  <rect x="64" y="65" width="46" height="20" fill="#3E6F9E" />
                  <rect x="64" y="106" width="46" height="20" fill="#3E6F9E" />
                  <rect x="170" y="54" width="28" height="16" fill="#3A7A65" />
                  <rect x="224" y="104" width="50" height="22" fill="#D9A441" />
                </g>
              )}

              {task.id === 'unusual-event' && (
                <g>
                  <rect x="115" y="72" width="84" height="58" fill="#2A2D32" stroke="#454A52" />
                  <circle cx="164" cy="64" r="18" fill="rgba(244,63,94,0.28)" />
                  <circle cx="174" cy="54" r="14" fill="rgba(217,91,40,0.28)" />
                  <rect x="230" y="112" width="36" height="18" fill="#D9A441" />
                </g>
              )}

              {task.id === 'inspection-report' && (
                <g>
                  <rect x="44" y="34" width="232" height="112" fill="#1B1F24" stroke="#333942" />
                  <rect x="96" y="64" width="48" height="24" fill="#3C3222" stroke="#D9A441" />
                  <rect x="210" y="110" width="54" height="24" fill="#1D2E3B" stroke="#3E6F9E" />
                </g>
              )}

              {/* AI Detection Bounding Boxes when Overlay ON */}
              {showOverlay &&
                task.detections.map((d) => {
                  const bx = (d.x / 100) * 320;
                  const by = (d.y / 100) * 180;
                  const bw = (d.w / 100) * 320;
                  const bh = (d.h / 100) * 180;
                  const col = colorForKind(d.kind);
                  return (
                    <g key={d.id}>
                      <rect
                        x={bx}
                        y={by}
                        width={bw}
                        height={bh}
                        fill="none"
                        stroke={col}
                        strokeWidth="1.8"
                      />
                      <rect x={bx} y={Math.max(2, by - 13)} width={Math.min(148, d.label.length * 5.2 + 8)} height="12" fill={col} />
                      <text
                        x={bx + 4}
                        y={Math.max(10, by - 4)}
                        fill="#FFFFFF"
                        fontFamily="Geist Mono, monospace"
                        fontSize="7.5"
                        fontWeight="600"
                      >
                        {d.label}
                      </text>
                    </g>
                  );
                })}

              {/* HUD Crosshair */}
              <text x="10" y="16" fill="#767676" fontFamily="Geist Mono, monospace" fontSize="8">
                {showOverlay ? 'VERKOS AI OVERLAY ACTIVE [SIMULATED]' : 'RAW OPTICAL/THERMAL FEED'}
              </text>
            </svg>
          </div>

          <div style={{ fontSize: 12.5, color: 'var(--text-secondary)' }}>
            <strong style={{ color: 'var(--text-heading)' }}>Raw Footage Baseline: </strong>
            {task.rawDescription}
          </div>
        </div>

        {/* Right: Actionable Intelligence Output */}
        <div className="dq-panel" style={{ padding: 16, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
            <span className="font-mono" style={{ fontSize: 11, color: 'var(--signal-orange)' }}>
              {task.agentName.toUpperCase()}
            </span>
            <span className={`dq-status dq-status-${task.severity}`}>
              {task.severity === 'success' ? <CheckCircle size={13} weight="fill" /> : <Eye size={13} weight="fill" />}
              <span>{task.severityLabel}</span>
            </span>
          </div>

          <div>
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-muted)', marginBottom: 4 }}>
              ACTIONABLE INTELLIGENCE SUMMARY
            </div>
            <p style={{ margin: 0, fontSize: 14, color: 'var(--text-heading)', lineHeight: 1.5 }}>{task.aiSummary}</p>
            <div className="font-mono" style={{ fontSize: 11, color: '#7CE0BE', marginTop: 6 }}>
              {task.confidence}
            </div>
          </div>

          {/* Workflow Trigger */}
          <div
            style={{
              padding: '10px 12px',
              background: 'var(--bg-surface)',
              borderLeft: '3px solid var(--signal-orange)',
              fontSize: 12.5,
            }}
          >
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--text-secondary)', marginBottom: 3 }}>
              DOWNSTREAM WORKFLOW TRIGGER
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-heading)', fontWeight: 500 }}>
              <ArrowRight size={14} color="#D95B28" />
              <span>{task.workflowTrigger}</span>
            </div>
          </div>

          {/* Structured Inspection Brief */}
          <div style={{ marginTop: 'auto', padding: 12, background: '#141414', border: '1px solid var(--border-subtle)' }}>
            <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 10.5, color: 'var(--text-secondary)', marginBottom: 6 }}>
              <FileText size={14} color="#3E6F9E" />
              <span>GENERATED BRIEF PREVIEW (SIMULATED)</span>
            </div>
            {task.reportLines.map((line, i) => (
              <div key={i} className="font-mono" style={{ fontSize: 11.5, color: 'var(--text-body)', marginBottom: 3 }}>
                • {line}
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 960px) {
          .ai-compare-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
