import React from 'react';
import {
  CheckCircle,
  Circle,
  Crosshair,
  CubeTransparent,
  ArrowRight,
  Trophy,
  Lightning,
} from '@phosphor-icons/react';
import { useDroneQuest } from '../../context/DroneQuestContext';
import { MISSIONS } from '../../data/missions';
import { ARCHITECTURE_LAYERS } from '../../data/architecture';
import { gameBridge } from '../../game/systems/gameBridge';

export default function MissionPanel() {
  const {
    currentMission,
    currentMissionIndex,
    selectMissionLevel,
    advanceToNextMission,
    acceptedMissions,
    acceptMission,
    completedObjectives,
    completedMissions,
    lastMissionReport,
    setLastMissionReport,
    visualizerPulseLayers,
    setActivePage,
  } = useDroneQuest();

  const doneObjs = completedObjectives[currentMission.id] || [];
  const isAccepted = acceptedMissions[currentMission.id];
  const isMissionDone = completedMissions.includes(currentMission.id);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Active Mission Card */}
      <div className="dq-panel" style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="dq-eyebrow">
            <span className="dq-eyebrow-dot" />
            <span>MISSION L{currentMission.level} · {currentMission.zoneName.toUpperCase()}</span>
          </span>
          <span className="font-mono" style={{ fontSize: 11, color: '#7CE0BE' }}>
            +{currentMission.xpReward} XP
          </span>
        </div>

        <h3 className="font-display" style={{ fontSize: 19 }}>
          {currentMission.title}
        </h3>

        <p style={{ margin: 0, fontSize: 13, color: 'var(--text-secondary)', lineHeight: 1.5 }}>
          {currentMission.briefing}
        </p>

        {!isAccepted && (
          <button
            className="dq-btn dq-btn-primary"
            onClick={() => acceptMission(currentMission.id)}
            style={{ width: '100%' }}
          >
            <Lightning size={15} weight="fill" />
            <span>Accept Mission Briefing</span>
          </button>
        )}

        {/* Objectives Checklist (click to teleport nearby in HQ if desired) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-muted)' }}>
            MISSION OBJECTIVES (CLICK TO LOCATE STATION)
          </div>
          {currentMission.objectives.map((obj) => {
            const done = doneObjs.includes(obj.id);
            return (
              <button
                key={obj.id}
                onClick={() => gameBridge.emit('teleport-station', obj.station)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 8,
                  padding: '8px 10px',
                  background: done ? 'rgba(58, 122, 101, 0.14)' : 'var(--bg-charcoal)',
                  border: `1px solid ${done ? '#3A7A65' : 'var(--border-subtle)'}`,
                  color: done ? '#7CE0BE' : 'var(--text-body)',
                  textAlign: 'left',
                  fontSize: 12.5,
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  {done ? (
                    <CheckCircle size={15} weight="fill" color="#3A7A65" />
                  ) : (
                    <Circle size={15} color="#D95B28" />
                  )}
                  <span>{obj.label}</span>
                </span>
                <Crosshair size={13} color="#767676" title="Move operator near station" />
              </button>
            );
          })}
        </div>

        {/* Next Mission Button when cleared */}
        {isMissionDone && currentMissionIndex < MISSIONS.length - 1 && (
          <button className="dq-btn dq-btn-primary" onClick={advanceToNextMission}>
            <span>Proceed to Level {currentMission.level + 1}</span>
            <ArrowRight size={15} weight="bold" />
          </button>
        )}
      </div>

      {/* Live Connected Architecture Sync Panel */}
      <div className="dq-panel" style={{ padding: 14, background: 'var(--bg-charcoal)', display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span className="font-mono" style={{ fontSize: 11, color: 'var(--text-heading)', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            <CubeTransparent size={15} color="#D95B28" />
            <span>ARCHITECTURE SYNC</span>
          </span>
          <button
            onClick={() => setActivePage('explore')}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'var(--signal-orange)',
              fontFamily: 'var(--font-mono)',
              fontSize: 10.5,
            }}
          >
            OPEN FULL VIEW →
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {ARCHITECTURE_LAYERS.map((layer) => {
            const active =
              visualizerPulseLayers.includes(layer.id) ||
              currentMission.focusLayers.includes(layer.id);
            const pulsed = visualizerPulseLayers.includes(layer.id);
            return (
              <div
                key={layer.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '5px 8px',
                  fontSize: 11.5,
                  background: pulsed ? '#1D2925' : active ? '#28221E' : '#181818',
                  border: `1px solid ${pulsed ? '#3A7A65' : active ? '#D95B28' : '#2C2C2C'}`,
                }}
              >
                <span className="font-mono" style={{ color: active ? '#F0F0F0' : '#767676' }}>
                  {layer.code} · {layer.shortName}
                </span>
                <span className="font-mono" style={{ fontSize: 10, color: pulsed ? '#7CE0BE' : active ? '#D95B28' : '#555' }}>
                  {pulsed ? 'SYNCED' : active ? 'TARGET' : 'IDLE'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Simulated Outcome Report Banner */}
      {lastMissionReport && (
        <div className="dq-panel" style={{ padding: 14, borderColor: '#3A7A65', background: '#192420' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
            <span className="dq-status dq-status-success">
              <Trophy size={13} weight="fill" />
              <span>SIMULATED REPORT · +{lastMissionReport.xpEarned} XP</span>
            </span>
            <button
              onClick={() => setLastMissionReport(null)}
              style={{ background: 'transparent', border: 'none', color: '#999999', fontFamily: 'var(--font-mono)', fontSize: 10 }}
            >
              HIDE
            </button>
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: '#F0F0F0', marginBottom: 4 }}>
            {lastMissionReport.headline}
          </div>
          <div style={{ fontSize: 12.5, color: '#D6D6D6', marginBottom: 6 }}>{lastMissionReport.details}</div>
          <div className="font-mono" style={{ fontSize: 11, color: '#7CE0BE' }}>
            {lastMissionReport.layerImpact}
          </div>
        </div>
      )}

      {/* Quick Level Switcher */}
      <div className="dq-panel" style={{ padding: 12 }}>
        <div className="font-mono" style={{ fontSize: 10.5, color: 'var(--text-muted)', marginBottom: 8 }}>
          ALL 8 ENTERPRISE LEVELS
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6 }}>
          {MISSIONS.map((m, idx) => {
            const active = idx === currentMissionIndex;
            const cleared = completedMissions.includes(m.id);
            return (
              <button
                key={m.id}
                onClick={() => selectMissionLevel(idx)}
                title={`L${m.level}: ${m.zoneName}`}
                className="font-mono"
                style={{
                  padding: '6px 4px',
                  fontSize: 11,
                  background: active ? '#D95B28' : cleared ? '#1D2925' : 'var(--bg-charcoal)',
                  border: `1px solid ${active ? '#D95B28' : cleared ? '#3A7A65' : 'var(--border-default)'}`,
                  color: '#F0F0F0',
                }}
              >
                L{m.level}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
