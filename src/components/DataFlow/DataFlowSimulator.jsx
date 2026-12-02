import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  ArrowClockwise,
  MapPin,
  Broadcast,
  Cpu,
  CheckCircle,
  Warning,
  ArrowRight,
} from '@phosphor-icons/react';
import { SOLAR_DATA_FLOW_TRACE, FLOW_TYPES } from '../../data/architecture';
import { useDroneQuest } from '../../context/DroneQuestContext';

/**
 * Interactive Mission Data-Flow Simulator:
 * "MISSION: Find an overheating solar panel"
 * Steps through L1 Hardware -> L2 Core Platform -> L3 Flinks -> L4 Verkos AI -> L5 Industry Solution
 * and syncs active layer highlighting back to the Architecture Visualizer.
 */
export default function DataFlowSimulator() {
  const { setSelectedLayerId, setVisualizerPulseLayers } = useDroneQuest();
  const [stepIdx, setStepIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const steps = SOLAR_DATA_FLOW_TRACE.steps;
  const activeStep = steps[stepIdx];

  useEffect(() => {
    setSelectedLayerId(activeStep.layerId);
    setVisualizerPulseLayers(steps.slice(0, stepIdx + 1).map((s) => s.layerId));
  }, [stepIdx, activeStep.layerId, setSelectedLayerId, setVisualizerPulseLayers, steps]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= steps.length - 1) {
          setIsPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 2400);
    return () => clearInterval(timer);
  }, [isPlaying, steps.length]);

  const handlePlayPause = () => {
    if (!isPlaying && stepIdx === steps.length - 1) {
      setStepIdx(0);
    }
    setIsPlaying((prev) => !prev);
  };

  const handleReplay = () => {
    setStepIdx(0);
    setIsPlaying(true);
  };

  const flowMeta = FLOW_TYPES[activeStep.flowType];

  return (
    <div className="dq-panel" style={{ padding: 22, background: 'var(--bg-surface)' }}>
      {/* Simulator Header */}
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
            <span>INTERACTIVE MISSION DATA-FLOW SIMULATOR</span>
          </div>
          <h3 className="font-display" style={{ fontSize: 22 }}>
            {SOLAR_DATA_FLOW_TRACE.title}
          </h3>
        </div>

        <div style={{ display: 'flex', gap: 8 }}>
          <button className="dq-btn dq-btn-primary" onClick={handlePlayPause}>
            {isPlaying ? <Pause size={15} weight="fill" /> : <Play size={15} weight="fill" />}
            <span>{isPlaying ? 'Pause Trace' : stepIdx === steps.length - 1 ? 'Replay Trace' : 'Play Trace'}</span>
          </button>
          <button className="dq-btn" onClick={handleReplay}>
            <ArrowClockwise size={15} />
            <span>Full Replay</span>
          </button>
        </div>
      </div>

      {/* Conceptual Disclaimer */}
      <div
        className="dq-status dq-status-warning"
        style={{ width: '100%', whiteSpace: 'normal', padding: '7px 12px', marginBottom: 16 }}
      >
        <Warning size={15} weight="fill" style={{ flexShrink: 0 }} />
        <span>{SOLAR_DATA_FLOW_TRACE.disclaimer}</span>
      </div>

      {/* Stepper Bar */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
          gap: 8,
          marginBottom: 18,
        }}
      >
        {steps.map((s, idx) => {
          const isCurrent = idx === stepIdx;
          const isDone = idx < stepIdx;
          return (
            <button
              key={s.stepNumber}
              onClick={() => {
                setIsPlaying(false);
                setStepIdx(idx);
              }}
              style={{
                textAlign: 'left',
                padding: '10px 12px',
                background: isCurrent ? '#2A221E' : isDone ? '#1F2B27' : 'var(--bg-charcoal)',
                border: `1px solid ${isCurrent ? '#D95B28' : isDone ? '#3A7A65' : 'var(--border-default)'}`,
                borderRadius: 2,
                color: 'var(--text-heading)',
              }}
            >
              <div className="font-mono" style={{ fontSize: 10.5, color: isCurrent ? '#D95B28' : '#999999' }}>
                STEP {s.stepNumber} / {steps.length}
              </div>
              <div style={{ fontSize: 12.5, fontWeight: 600, marginTop: 2 }}>{s.layerLabel.split('·')[1]?.trim()}</div>
              <div className="font-mono" style={{ fontSize: 10, color: '#7CE0BE', marginTop: 4 }}>
                {isDone ? 'PROCESSED' : isCurrent ? 'ACTIVE' : 'QUEUED'}
              </div>
            </button>
          );
        })}
      </div>

      {/* Live Telemetry & Signal Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
          gap: 12,
        }}
      >
        {/* Drone Location & State */}
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#999999' }}>
            <MapPin size={14} color="#D95B28" />
            <span>DRONE LOCATION & STATE</span>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-heading)', marginTop: 8 }}>
            {activeStep.droneLocation}
          </div>
          <div className="dq-status dq-status-info" style={{ marginTop: 8 }}>
            <span>{activeStep.missionState}</span>
          </div>
        </div>

        {/* Data Being Transmitted */}
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#999999' }}>
            <Broadcast size={14} color={flowMeta.color} />
            <span>DATA TRANSMITTED ({flowMeta.label.toUpperCase()})</span>
          </div>
          <div style={{ fontSize: 13.5, color: 'var(--text-body)', marginTop: 8 }}>{activeStep.dataTransmitted}</div>
          <div className="font-mono" style={{ fontSize: 11, color: flowMeta.color, marginTop: 8 }}>
            PACKET: {activeStep.packetLabel}
          </div>
        </div>

        {/* Layer Currently Processing */}
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#999999' }}>
            <Cpu size={14} color="#3E6F9E" />
            <span>ACTIVE LAYER PROCESSING</span>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#D95B28', marginTop: 8 }}>{activeStep.layerLabel}</div>
          <div style={{ fontSize: 13, color: 'var(--text-body)', marginTop: 4 }}>{activeStep.layerProcessing}</div>
        </div>

        {/* Simulated AI Detection & Business Action */}
        <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)' }}>
          <div className="font-mono" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#999999' }}>
            <CheckCircle size={14} color="#3A7A65" />
            <span>SIMULATED AI & BUSINESS ACTION</span>
          </div>
          <div style={{ fontSize: 13, color: '#7CE0BE', marginTop: 8 }}>{activeStep.aiDetection}</div>
          <div
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: 6,
              marginTop: 8,
              paddingTop: 8,
              borderTop: '1px solid var(--border-subtle)',
              fontSize: 12.5,
              color: 'var(--text-body)',
            }}
          >
            <ArrowRight size={14} color="#D95B28" style={{ flexShrink: 0, marginTop: 3 }} />
            <span>{activeStep.businessAction}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
