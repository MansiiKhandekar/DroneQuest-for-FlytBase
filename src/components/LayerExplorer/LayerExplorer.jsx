import React from 'react';
import {
  ArrowRight,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle,
  GitBranch,
  WarningCircle,
  Cube,
} from '@phosphor-icons/react';
import { ARCHITECTURE_LAYERS } from '../../data/architecture';
import { useDroneQuest } from '../../context/DroneQuestContext';

export default function LayerExplorer({ selectedComponent, onSelectComponent }) {
  const { selectedLayerId, setSelectedLayerId } = useDroneQuest();
  const layer = ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) || ARCHITECTURE_LAYERS[0];

  const activeComp =
    (selectedComponent && layer.components.find((c) => c.id === selectedComponent.id)) ||
    layer.components[0];

  return (
    <div className="dq-panel" style={{ padding: 22, display: 'flex', flexDirection: 'column', gap: 18 }}>
      {/* Layer Tabs */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
        {[...ARCHITECTURE_LAYERS].reverse().map((l) => {
          const active = l.id === layer.id;
          return (
            <button
              key={l.id}
              onClick={() => setSelectedLayerId(l.id)}
              className="font-mono"
              style={{
                padding: '6px 11px',
                fontSize: 11,
                borderRadius: 2,
                border: `1px solid ${active ? '#D95B28' : 'var(--border-default)'}`,
                background: active ? 'var(--signal-orange-soft)' : 'var(--bg-charcoal)',
                color: active ? '#F0F0F0' : 'var(--text-secondary)',
              }}
            >
              {l.code} · {l.shortName}
            </button>
          );
        })}
      </div>

      {/* Layer Header */}
      <div style={{ borderBottom: '1px solid var(--border-default)', paddingBottom: 14 }}>
        <div className="dq-eyebrow" style={{ marginBottom: 6 }}>
          <span className="dq-eyebrow-dot" />
          <span>{layer.code} ARCHITECTURE SPECIFICATION</span>
        </div>
        <h3 className="font-display" style={{ fontSize: 24, marginBottom: 8 }}>
          {layer.name}
        </h3>
        <p style={{ margin: '0 0 12px 0', color: 'var(--text-body)', fontSize: 14 }}>{layer.summary}</p>
        <div
          style={{
            padding: '10px 12px',
            background: 'var(--bg-charcoal)',
            borderLeft: '3px solid var(--signal-orange)',
            fontSize: 13,
            color: 'var(--text-secondary)',
          }}
        >
          <strong style={{ color: 'var(--text-heading)' }}>Mental Model: </strong>
          {layer.analogy}
        </div>
      </div>

      {/* Interactive Component Selector inside this Layer */}
      <div>
        <div
          className="font-mono"
          style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.08em' }}
        >
          COMPONENTS IN {layer.code} (CLICK TO INSPECT)
        </div>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(175px, 1fr))',
            gap: 8,
            marginBottom: 12,
          }}
        >
          {layer.components.map((comp) => {
            const isCompActive = activeComp?.id === comp.id;
            return (
              <button
                key={comp.id}
                onClick={() => onSelectComponent && onSelectComponent(layer.id, comp)}
                style={{
                  textAlign: 'left',
                  padding: '10px 12px',
                  background: isCompActive ? 'var(--bg-elevated)' : 'var(--bg-charcoal)',
                  border: `1px solid ${isCompActive ? '#D95B28' : 'var(--border-default)'}`,
                  borderRadius: 2,
                  color: 'var(--text-heading)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <Cube size={14} color={isCompActive ? '#D95B28' : '#999999'} />
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{comp.name}</span>
                </div>
                {comp.badge && (
                  <span
                    className={`dq-status ${
                      comp.badge.includes('Verified') ? 'dq-status-success' : 'dq-status-warning'
                    }`}
                    style={{ fontSize: 10, padding: '2px 6px' }}
                  >
                    {comp.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Selected Component Detail Box */}
        {activeComp && (
          <div
            style={{
              padding: 14,
              background: '#161616',
              border: '1px solid var(--border-strong)',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
              <span style={{ fontWeight: 600, color: 'var(--text-heading)', fontSize: 14 }}>{activeComp.name}</span>
              <span className="font-mono" style={{ fontSize: 11, color: 'var(--signal-orange)' }}>
                COMPONENT ROLE
              </span>
            </div>
            <p style={{ margin: '0 0 6px 0', fontSize: 13, color: 'var(--text-body)' }}>{activeComp.role}</p>
            <p style={{ margin: 0, fontSize: 12.5, color: 'var(--text-secondary)' }}>{activeComp.detail}</p>
          </div>
        )}
      </div>

      {/* Inputs & Outputs */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 12 }}>
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div
            className="font-mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              color: '#8FC2F0',
              marginBottom: 8,
            }}
          >
            <ArrowDownLeft size={14} />
            <span>INPUTS INTO {layer.code}</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: 'var(--text-body)' }}>
            {layer.inputs.map((inp, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {inp}
              </li>
            ))}
          </ul>
        </div>

        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div
            className="font-mono"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 6,
              fontSize: 11,
              color: '#7CE0BE',
              marginBottom: 8,
            }}
          >
            <ArrowUpRight size={14} />
            <span>OUTPUTS FROM {layer.code}</span>
          </div>
          <ul style={{ margin: 0, paddingLeft: 16, fontSize: 12.5, color: 'var(--text-body)' }}>
            {layer.outputs.map((out, i) => (
              <li key={i} style={{ marginBottom: 4 }}>
                {out}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Layer Relationships */}
      <div>
        <div
          className="font-mono"
          style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-secondary)', marginBottom: 8 }}
        >
          <GitBranch size={14} color="#D95B28" />
          <span>CROSS-LAYER RELATIONSHIPS</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {layer.relationships.map((rel, idx) => {
            const targetLayer = ARCHITECTURE_LAYERS.find((x) => x.id === rel.target);
            return (
              <button
                key={idx}
                onClick={() => setSelectedLayerId(rel.target)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 10,
                  padding: '8px 12px',
                  background: 'var(--bg-charcoal)',
                  border: '1px solid var(--border-subtle)',
                  color: 'var(--text-body)',
                  textAlign: 'left',
                  fontSize: 12.5,
                }}
              >
                <span>
                  <strong className="font-mono" style={{ color: 'var(--signal-orange)', marginRight: 8 }}>
                    → {targetLayer?.code} {targetLayer?.shortName}:
                  </strong>
                  {rel.label}
                </span>
                <ArrowRight size={14} color="#999999" />
              </button>
            );
          })}
        </div>
      </div>

      {/* Customer Outcomes */}
      <div style={{ borderTop: '1px solid var(--border-default)', paddingTop: 14 }}>
        <div
          className="font-mono"
          style={{ fontSize: 11, color: 'var(--text-secondary)', marginBottom: 8, letterSpacing: '0.08em' }}
        >
          CUSTOMER OUTCOMES ENABLED
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {layer.customerOutcomes.map((outcome, idx) => (
            <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: 8, fontSize: 13 }}>
              <CheckCircle size={16} weight="fill" color="#3A7A65" style={{ flexShrink: 0, marginTop: 2 }} />
              <span>{outcome}</span>
            </div>
          ))}
        </div>
      </div>

      {layer.id === 'flinks' && (
        <div className="dq-status dq-status-info" style={{ whiteSpace: 'normal', padding: '8px 12px' }}>
          <WarningCircle size={15} weight="fill" style={{ flexShrink: 0 }} />
          <span>
            Enterprises do not need to replace existing VMS, GIS, or CMMS tools. Verified categories reflect documented
            Flinks patterns; custom maintenance/ERP examples are illustrative.
          </span>
        </div>
      )}
    </div>
  );
}
