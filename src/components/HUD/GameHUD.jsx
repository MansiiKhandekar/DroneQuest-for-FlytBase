import React from 'react';
import {
  Crosshair,
  Trophy,
  Compass,
  CheckCircle,
  Keyboard,
  MapPin,
} from '@phosphor-icons/react';
import { useDroneQuest } from '../../context/DroneQuestContext';
import { MISSIONS } from '../../data/missions';

export default function GameHUD({ nearestStation, onInteractClick }) {
  const {
    xp,
    currentMission,
    completedObjectives,
    completedMissions,
    unlockedZones,
    acceptedMissions,
  } = useDroneQuest();

  const doneObjs = completedObjectives[currentMission.id] || [];
  const totalObjs = currentMission.objectives.length;
  const isAccepted = acceptedMissions[currentMission.id];
  const isComplete = completedMissions.includes(currentMission.id);

  return (
    <div
      className="dq-panel"
      style={{
        padding: '10px 14px',
        background: 'var(--bg-surface)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      {/* Left: Active Mission & Progress */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 14 }}>
        <div>
          <div className="font-mono" style={{ fontSize: 10, color: 'var(--signal-orange)', letterSpacing: '0.08em' }}>
            LEVEL {currentMission.level} · {currentMission.zoneName.toUpperCase()}
          </div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-heading)' }}>
            {currentMission.title}
          </div>
        </div>

        <span
          className={`dq-status ${
            isComplete ? 'dq-status-success' : isAccepted ? 'dq-status-info' : 'dq-status-warning'
          }`}
        >
          <CheckCircle size={13} weight="fill" />
          <span>
            {isComplete
              ? 'MISSION COMPLETE'
              : isAccepted
              ? `OBJECTIVES ${doneObjs.length}/${totalObjs}`
              : 'BRIEFING REQUIRED'}
          </span>
        </span>
      </div>

      {/* Center: Proximity Interact Button */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {nearestStation ? (
          <button className="dq-btn dq-btn-primary" onClick={onInteractClick} style={{ padding: '7px 14px', fontSize: 12 }}>
            <Crosshair size={15} weight="bold" />
            <span>[E] Interact: {nearestStation.name}</span>
          </button>
        ) : (
          <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontSize: 11, color: 'var(--text-muted)' }}>
            <Keyboard size={14} />
            <span>WASD / ARROWS MOVE · E INTERACT · ESC CLOSE</span>
          </span>
        )}
      </div>

      {/* Right: XP & Unlocked Sites */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text-body)' }}>
          <MapPin size={14} color="#3E6F9E" />
          <span>Zones: {unlockedZones.length}/{MISSIONS.length}</span>
        </span>
        <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, color: '#7CE0BE' }}>
          <Trophy size={14} weight="fill" color="#3A7A65" />
          <span>{xp} XP</span>
        </span>
        <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, color: 'var(--text-secondary)' }}>
          <Compass size={14} color="#D95B28" />
          <span>{completedMissions.length}/{MISSIONS.length} Cleared</span>
        </span>
      </div>
    </div>
  );
}
