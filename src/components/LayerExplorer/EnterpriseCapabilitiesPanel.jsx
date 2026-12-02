import React, { useState } from 'react';
import { CaretDown, CaretUp, ShieldCheck, Cloud, Plug, Stack } from '@phosphor-icons/react';
import { ENTERPRISE_CAPABILITIES } from '../../data/architecture';

export default function EnterpriseCapabilitiesPanel() {
  const [expanded, setExpanded] = useState(false);

  const iconForCategory = (cat) => {
    if (cat === 'Security') return ShieldCheck;
    if (cat === 'Deployment') return Cloud;
    if (cat === 'Extensibility') return Plug;
    return Stack;
  };

  return (
    <div className="dq-panel" style={{ background: 'var(--bg-surface)' }}>
      <button
        onClick={() => setExpanded((prev) => !prev)}
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          padding: '16px 20px',
          background: 'transparent',
          border: 'none',
          color: 'var(--text-heading)',
          textAlign: 'left',
        }}
      >
        <div>
          <div className="dq-eyebrow" style={{ marginBottom: 4 }}>
            <span className="dq-eyebrow-dot" />
            <span>CROSS-CUTTING ENTERPRISE CAPABILITIES</span>
          </div>
          <div style={{ fontSize: 16, fontWeight: 600 }}>
            Security, Deployment Models, Hardware Compatibility, APIs & Multi-Site Scale
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)', marginTop: 2 }}>
            Not sequential layers—these foundational capabilities support every layer of the architecture simultaneously.
          </div>
        </div>

        <span
          className="dq-btn"
          style={{ padding: '7px 12px', fontSize: 12, flexShrink: 0 }}
        >
          <span>{expanded ? 'Collapse Panel' : 'Expand 9 Capabilities'}</span>
          {expanded ? <CaretUp size={14} /> : <CaretDown size={14} />}
        </span>
      </button>

      {expanded && (
        <div
          style={{
            padding: '0 20px 20px 20px',
            borderTop: '1px solid var(--border-default)',
            paddingTop: 18,
          }}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
              gap: 12,
            }}
          >
            {ENTERPRISE_CAPABILITIES.map((cap) => {
              const Icon = iconForCategory(cap.category);
              return (
                <div
                  key={cap.id}
                  className="dq-panel"
                  style={{
                    padding: 14,
                    background: 'var(--bg-charcoal)',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 8,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span className="font-mono" style={{ fontSize: 10.5, color: 'var(--signal-orange)' }}>
                      {cap.category.toUpperCase()}
                    </span>
                    <Icon size={16} color="#999999" />
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-heading)' }}>{cap.title}</div>
                  <div style={{ fontSize: 12.5, color: 'var(--text-secondary)', lineHeight: 1.5 }}>{cap.summary}</div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
