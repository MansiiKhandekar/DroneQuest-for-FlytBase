import React, { useState } from 'react';
import ArchitectureVisualizer from '../components/ArchitectureVisualizer/ArchitectureVisualizer';
import LayerExplorer from '../components/LayerExplorer/LayerExplorer';
import EnterpriseCapabilitiesPanel from '../components/LayerExplorer/EnterpriseCapabilitiesPanel';
import DataFlowSimulator from '../components/DataFlow/DataFlowSimulator';

export default function Explore() {
  const [selectedComponent, setSelectedComponent] = useState(null);

  const handleSelectComponent = (_layerId, comp) => {
    setSelectedComponent(comp);
  };

  return (
    <div className="dq-container" style={{ paddingTop: 28, paddingBottom: 56, display: 'flex', flexDirection: 'column', gap: 24 }}>
      {/* Page Intro */}
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
        <div>
          <div className="dq-eyebrow" style={{ marginBottom: 6 }}>
            <span className="dq-eyebrow-dot" />
            <span>SYSTEM ARCHITECTURE & DATA FLOW</span>
          </div>
          <h1 className="font-display" style={{ fontSize: 'clamp(1.75rem, 3vw, 2.4rem)' }}>
            How the Complete Autonomy Ecosystem Works Together
          </h1>
        </div>
        <p style={{ margin: 0, maxWidth: 460, fontSize: 13.5, color: 'var(--text-secondary)' }}>
          Explore the five connected layers from physical drones and docks at the edge to Verkos AI insights and
          industry outcomes—then run the simulated solar anomaly trace below.
        </p>
      </div>

      {/* Main Two-Column Visualizer + Layer Inspector */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.35fr) minmax(320px, 1fr)',
          gap: 20,
          alignItems: 'start',
        }}
        className="explore-grid"
      >
        <ArchitectureVisualizer onSelectComponent={handleSelectComponent} />
        <LayerExplorer selectedComponent={selectedComponent} onSelectComponent={handleSelectComponent} />
      </div>

      {/* Cross-Cutting Enterprise Capabilities Expandable Panel */}
      <EnterpriseCapabilitiesPanel />

      {/* Interactive Mission Data-Flow Simulator */}
      <DataFlowSimulator />

      <style>{`
        @media (max-width: 1120px) {
          .explore-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
