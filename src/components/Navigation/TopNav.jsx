import React from 'react';
import {
  Compass,
  CubeTransparent,
  GameController,
  Buildings,
  Trophy,
  Lightning,
} from '@phosphor-icons/react';
import { useDroneQuest } from '../../context/DroneQuestContext';
import { MISSIONS } from '../../data/missions';

export default function TopNav() {
  const { activePage, setActivePage, xp, completedMissions, currentMission } = useDroneQuest();

  const navItems = [
    { id: 'home', label: 'Launch', icon: Compass },
    { id: 'explore', label: 'Architecture & Data Flow', icon: CubeTransparent },
    { id: 'play', label: 'HQ Simulation Game', icon: GameController },
    { id: 'industries', label: 'Industries & Verkos AI', icon: Buildings },
  ];

  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        height: 'var(--nav-height)',
        background: 'rgba(26, 26, 26, 0.96)',
        borderBottom: '1px solid var(--border-default)',
        backdropFilter: 'blur(8px)',
      }}
    >
      <div
        className="dq-container"
        style={{
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        {/* Brand Emblem */}
        <button
          onClick={() => setActivePage('home')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            color: 'var(--text-heading)',
          }}
        >
          <span
            style={{
              width: 28,
              height: 28,
              background: 'var(--signal-orange)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#FFFFFF',
              fontWeight: 700,
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              letterSpacing: '0.05em',
            }}
          >
            DQ
          </span>
          <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', lineHeight: 1.1 }}>
            <span
              className="font-mono"
              style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.14em', color: 'var(--text-heading)' }}
            >
              DRONEQUEST
            </span>
            <span className="font-mono" style={{ fontSize: 10, color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
              UNOFFICIAL FLYTBASE EXPLORATION
            </span>
          </span>
        </button>

        {/* Primary Navigation Tabs */}
        <nav style={{ display: 'flex', alignItems: 'center', gap: 4, flexWrap: 'wrap' }}>
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActivePage(item.id)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '7px 12px',
                  fontSize: 13,
                  fontWeight: active ? 600 : 400,
                  background: active ? 'var(--bg-elevated)' : 'transparent',
                  color: active ? 'var(--text-heading)' : 'var(--text-secondary)',
                  border: active ? '1px solid var(--border-strong)' : '1px solid transparent',
                  borderBottom: active ? '2px solid var(--signal-orange)' : '1px solid transparent',
                  borderRadius: 'var(--radius-xs)',
                  transition: 'all 120ms ease',
                }}
              >
                <Icon size={16} weight={active ? 'fill' : 'regular'} color={active ? '#D95B28' : 'currentColor'} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Operator Progress Readout */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div
            className="dq-panel"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '5px 10px',
              fontSize: 11,
            }}
          >
            <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--text-body)' }}>
              <Lightning size={13} weight="fill" color="#D95B28" />
              <span>L{currentMission.level}</span>
            </span>
            <span style={{ width: 1, height: 14, background: 'var(--border-default)' }} />
            <span className="font-mono" style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: '#7CE0BE' }}>
              <Trophy size={13} weight="fill" color="#3A7A65" />
              <span>{xp} XP</span>
            </span>
            <span style={{ width: 1, height: 14, background: 'var(--border-default)' }} />
            <span className="font-mono" style={{ color: 'var(--text-secondary)' }}>
              {completedMissions.length}/{MISSIONS.length}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
