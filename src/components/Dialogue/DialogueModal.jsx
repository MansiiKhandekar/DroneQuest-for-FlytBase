import React, { useState, useEffect } from 'react';
import {
  X,
  CheckCircle,
  Play,
  SlidersHorizontal,
  PlugsConnected,
  Sparkle,
  Warning,
  ArrowRight,
  CubeTransparent,
} from '@phosphor-icons/react';
import { useDroneQuest } from '../../context/DroneQuestContext';
import { MISSIONS } from '../../data/missions';

export default function DialogueModal({ station, onClose }) {
  const {
    currentMission,
    acceptedMissions,
    acceptMission,
    completedObjectives,
    completeObjective,
    selectMissionLevel,
    triggerArchitecturePulse,
    unlockedZones,
    setActivePage,
  } = useDroneQuest();

  const [configState, setConfigState] = useState({
    airframeCheck: true,
    rtkCheck: true,
    dockPaired: true,
    payloadType: 'Radiometric Thermal + 20x Zoom',
    scheduleWindow: '09:00 & 15:00 Daily',
    rthBattery: '25%',
    flinksTarget: 'Illustrative Maintenance Queue (CMMS)',
    aiThreshold: '+15°C Above Panel Baseline',
  });

  useEffect(() => {
    if (station?.layerId) {
      triggerArchitecturePulse([station.layerId]);
    }
  }, [station, triggerArchitecturePulse]);

  if (!station) return null;

  const isAccepted = acceptedMissions[currentMission.id];
  const doneObjs = completedObjectives[currentMission.id] || [];
  const matchingObj = currentMission.objectives.find((o) => o.station === station.id);
  const objDone = matchingObj ? doneObjs.includes(matchingObj.id) : false;

  const handleConfirmAction = () => {
    if (!isAccepted) {
      acceptMission(currentMission.id);
    }
    if (matchingObj) {
      completeObjective(currentMission.id, matchingObj.id);
    }
    triggerArchitecturePulse(
      [station.layerId],
      `Interacted with ${station.name} (${station.role})`
    );
    onClose();
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 80,
        background: 'rgba(12, 12, 12, 0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: 16,
      }}
      onClick={onClose}
    >
      <div
        className="dq-panel-elevated"
        style={{
          width: '100%',
          maxWidth: 620,
          background: 'var(--bg-surface)',
          border: '1px solid var(--signal-orange)',
          padding: 22,
          display: 'flex',
          flexDirection: 'column',
          gap: 16,
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
          <div>
            <div className="dq-eyebrow" style={{ marginBottom: 4 }}>
              <span className="dq-eyebrow-dot" />
              <span>{station.role.toUpperCase()}</span>
            </div>
            <h3 className="font-display" style={{ fontSize: 22 }}>
              {station.name}
            </h3>
          </div>

          <button
            onClick={onClose}
            className="dq-btn"
            style={{ padding: '6px 10px', fontSize: 12 }}
            aria-label="Close modal"
          >
            <X size={15} />
            <span>ESC</span>
          </button>
        </div>

        <p style={{ margin: 0, fontSize: 14, color: 'var(--text-body)' }}>{station.summary}</p>

        {/* NPC Briefing View */}
        {station.kind === 'npc' && (
          <div style={{ padding: 14, background: 'var(--bg-charcoal)', borderLeft: '3px solid var(--signal-orange)' }}>
            <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--signal-orange)', marginBottom: 6 }}>
              MISSION BRIEFING · LEVEL {currentMission.level} ({currentMission.zoneName})
            </div>
            <p style={{ margin: '0 0 12px 0', fontSize: 14, color: 'var(--text-heading)', lineHeight: 1.55 }}>
              “{currentMission.briefing}”
            </p>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              Required Stations: {currentMission.objectives.map((o) => o.station).join(' → ')}
            </div>
          </div>
        )}

        {/* Interactive System Controls based on Station */}
        {station.id === 'drone-bay' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#8FC2F0', display: 'flex', alignItems: 'center', gap: 6 }}>
              <SlidersHorizontal size={14} />
              <span>HARDWARE PRE-FLIGHT DIAGNOSTICS</span>
            </div>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={configState.airframeCheck}
                onChange={(e) => setConfigState({ ...configState, airframeCheck: e.target.checked })}
              />
              <span>Verify propulsion, obstacle vision sensors & propeller locks</span>
            </label>
            <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
              <input
                type="checkbox"
                checked={configState.rtkCheck}
                onChange={(e) => setConfigState({ ...configState, rtkCheck: e.target.checked })}
              />
              <span>Confirm LTE/5G + RF redundant telemetry link & RTK pose</span>
            </label>
          </div>
        )}

        {station.id === 'dock-station' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#7CE0BE' }}>
              DOCK PAD A-01 TELEMETRY (SIMULATED)
            </div>
            <div className="font-mono" style={{ fontSize: 12, color: 'var(--text-body)' }}>
              • Hatch Mechanism: Sealed / Ready · Weather: 9 kt Wind, Dry · Battery Charge: 98%
            </div>
          </div>
        )}

        {station.id === 'payload-rack' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--signal-orange)' }}>
              SELECT SENSOR PAYLOAD MODULE
            </div>
            <select
              value={configState.payloadType}
              onChange={(e) => setConfigState({ ...configState, payloadType: e.target.value })}
              style={{
                padding: '8px 10px',
                background: 'var(--bg-surface)',
                border: '1px solid var(--border-default)',
                color: 'var(--text-heading)',
                fontFamily: 'var(--font-sans)',
              }}
            >
              <option>Radiometric Thermal + 20x Zoom</option>
              <option>High-Accuracy Photogrammetry RGB</option>
              <option>Night Security Spotlight + Thermal EO/IR</option>
            </select>
          </div>
        )}

        {(station.id === 'control-console' || station.id === 'telemetry-wall') && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#8FC2F0' }}>
              CORE PLATFORM FLIGHT & SAFETY CONFIGURATION
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
              <div>
                <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  AUTOMATED SCHEDULE
                </div>
                <select
                  value={configState.scheduleWindow}
                  onChange={(e) => setConfigState({ ...configState, scheduleWindow: e.target.value })}
                  style={{ width: '100%', padding: 7, background: 'var(--bg-surface)', border: '1px solid var(--border-default)', color: '#F0F0F0' }}
                >
                  <option>09:00 & 15:00 Daily</option>
                  <option>Hourly Perimeter Loop</option>
                  <option>Alarm-Triggered On-Demand</option>
                </select>
              </div>
              <div>
                <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-secondary)', marginBottom: 4 }}>
                  FAILSAFE RTH THRESHOLD
                </div>
                <select
                  value={configState.rthBattery}
                  onChange={(e) => setConfigState({ ...configState, rthBattery: e.target.value })}
                  style={{ width: '100%', padding: 7, background: 'var(--bg-surface)', border: '1px solid var(--border-default)', color: '#F0F0F0' }}
                >
                  <option>25%</option>
                  <option>30%</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {station.id === 'flinks-terminal' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#F2C977', display: 'flex', alignItems: 'center', gap: 6 }}>
              <PlugsConnected size={14} />
              <span>FLINKS INTEGRATION BRIDGE</span>
            </div>
            <select
              value={configState.flinksTarget}
              onChange={(e) => setConfigState({ ...configState, flinksTarget: e.target.value })}
              style={{ padding: 8, background: 'var(--bg-surface)', border: '1px solid var(--border-default)', color: '#F0F0F0' }}
            >
              <option>Illustrative Maintenance Queue (CMMS)</option>
              <option>VMS Live Stream Wall (Milestone / Genetec Category)</option>
              <option>Photogrammetry Pipeline (Pix4D / DroneDeploy Category)</option>
            </select>
            <div style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
              Enterprises keep their existing software stack while Flinks handles triggers and structured data delivery.
            </div>
          </div>
        )}

        {station.id === 'ai-terminal' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div className="font-mono" style={{ fontSize: 11, color: '#7CE0BE', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkle size={14} />
              <span>VERKOS AI AGENT PROFILE (SIMULATED)</span>
            </div>
            <select
              value={configState.aiThreshold}
              onChange={(e) => setConfigState({ ...configState, aiThreshold: e.target.value })}
              style={{ padding: 8, background: 'var(--bg-surface)', border: '1px solid var(--border-default)', color: '#F0F0F0' }}
            >
              <option>+15°C Above Panel Baseline</option>
              <option>Unauthorized Person / Vehicle Intrusion</option>
              <option>Haul-Road Obstruction & Count</option>
            </select>
            <div className="dq-status dq-status-warning" style={{ whiteSpace: 'normal' }}>
              <Warning size={14} weight="fill" />
              <span>Detections generated inside DroneQuest are simulated for training.</span>
            </div>
          </div>
        )}

        {station.id === 'solar-array' && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--signal-orange)' }}>
              SOLAR FARM SECTOR 4B · FULL 5-LAYER TRACE
            </div>
            <div style={{ fontSize: 13, color: 'var(--text-body)' }}>
              Executing sweep launches the thermal drone from Dock A-01, streams telemetry via Core Platform, passes
              asset context through Flinks, flags simulated Panel #B15-08 via Verkos AI, and creates an illustrative
              maintenance alert.
            </div>
          </div>
        )}

        {(station.id === 'mission-board' || station.id === 'industry-map') && (
          <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div className="font-mono" style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
              SELECT ACTIVE MISSION LEVEL ({unlockedZones.length}/{MISSIONS.length} UNLOCKED)
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 6 }}>
              {MISSIONS.map((m, idx) => {
                const isSelected = m.id === currentMission.id;
                return (
                  <button
                    key={m.id}
                    onClick={() => {
                      selectMissionLevel(idx);
                      acceptMission(m.id);
                    }}
                    style={{
                      textAlign: 'left',
                      padding: '8px 10px',
                      background: isSelected ? 'var(--bg-elevated)' : 'var(--bg-surface)',
                      border: `1px solid ${isSelected ? '#D95B28' : 'var(--border-default)'}`,
                      color: 'var(--text-heading)',
                      fontSize: 12,
                    }}
                  >
                    <div className="font-mono" style={{ fontSize: 10, color: '#D95B28' }}>
                      L{m.level} · {m.zoneName}
                    </div>
                    <div style={{ fontWeight: 500, marginTop: 2 }}>{m.title}</div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, paddingTop: 6, borderTop: '1px solid var(--border-default)' }}>
          <button
            className="dq-btn dq-btn-ghost"
            onClick={() => {
              triggerArchitecturePulse([station.layerId], `Inspecting ${station.name} layer in Visualizer`);
              onClose();
              setActivePage('explore');
            }}
            style={{ fontSize: 12 }}
          >
            <CubeTransparent size={15} color="#D95B28" />
            <span>Open Layer in Architecture Visualizer</span>
          </button>

          <div style={{ display: 'flex', gap: 8 }}>
            {matchingObj ? (
              <button className="dq-btn dq-btn-primary" onClick={handleConfirmAction}>
                {objDone ? <CheckCircle size={15} weight="fill" /> : <Play size={15} weight="fill" />}
                <span>
                  {objDone
                    ? 'Objective Completed (Sync Again)'
                    : !isAccepted
                    ? 'Accept Mission & Complete Step'
                    : `Complete: ${matchingObj.label.split(' ')[0]} Step`}
                </span>
              </button>
            ) : !isAccepted ? (
              <button
                className="dq-btn dq-btn-primary"
                onClick={() => {
                  acceptMission(currentMission.id);
                  onClose();
                }}
              >
                <ArrowRight size={15} weight="bold" />
                <span>Accept Level {currentMission.level} Mission</span>
              </button>
            ) : (
              <button className="dq-btn dq-btn-primary" onClick={onClose}>
                <CheckCircle size={15} />
                <span>Done Inspecting</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
