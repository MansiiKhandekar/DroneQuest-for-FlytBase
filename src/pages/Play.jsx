import React, { useEffect, useRef, useState } from 'react';
import Phaser from 'phaser';
import HQScene from '../game/scenes/HQScene';
import { gameBridge } from '../game/systems/gameBridge';
import GameHUD from '../components/HUD/GameHUD';
import MissionPanel from '../components/MissionPanel/MissionPanel';
import DialogueModal from '../components/Dialogue/DialogueModal';

export default function Play() {
  const containerRef = useRef(null);
  const gameRef = useRef(null);
  const [nearestStation, setNearestStation] = useState(null);
  const [activeStation, setActiveStation] = useState(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const config = {
      type: Phaser.AUTO,
      parent: containerRef.current,
      width: 820,
      height: 540,
      backgroundColor: '#161616',
      pixelArt: true,
      roundPixels: true,
      physics: {
        default: 'arcade',
        arcade: {
          gravity: { y: 0 },
          debug: false,
        },
      },
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      scene: [HQScene],
    };

    const game = new Phaser.Game(config);
    gameRef.current = game;

    const unsubNearest = gameBridge.on('nearest-station', (st) => {
      setNearestStation(st);
    });
    const unsubInteract = gameBridge.on('interact-station', (st) => {
      setActiveStation(st);
      gameBridge.setModalOpen(true);
    });
    const unsubClose = gameBridge.on('close-modal', () => {
      setActiveStation(null);
      gameBridge.setModalOpen(false);
    });

    return () => {
      unsubNearest();
      unsubInteract();
      unsubClose();
      gameBridge.setModalOpen(false);
      game.destroy(true);
      gameRef.current = null;
    };
  }, []);

  const closeModal = () => {
    setActiveStation(null);
    gameBridge.setModalOpen(false);
  };

  return (
    <div className="dq-container" style={{ paddingTop: 20, paddingBottom: 40, display: 'flex', flexDirection: 'column', gap: 14 }}>
      {/* Persistent Top HUD */}
      <GameHUD
        nearestStation={nearestStation}
        onInteractClick={() => gameBridge.emit('trigger-interact')}
      />

      {/* Phaser Canvas + Side Mission & Architecture Sync Panel */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1.55fr) minmax(300px, 1fr)',
          gap: 16,
          alignItems: 'start',
        }}
        className="play-grid"
      >
        <div
          className="dq-panel"
          style={{
            background: '#121212',
            padding: 8,
            border: '1px solid var(--border-strong)',
          }}
        >
          <div
            ref={containerRef}
            className="pixelated"
            style={{ width: '100%', aspectRatio: '820 / 540', background: '#161616' }}
          />
        </div>

        <MissionPanel />
      </div>

      {/* Interactive Station / NPC Dialogue Modal */}
      <DialogueModal station={activeStation} onClose={closeModal} />

      <style>{`
        @media (max-width: 1080px) {
          .play-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
