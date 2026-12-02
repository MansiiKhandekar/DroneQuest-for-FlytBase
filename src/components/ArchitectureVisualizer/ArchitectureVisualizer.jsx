import React, { useState, useEffect } from 'react';
import {
  Play,
  Pause,
  ArrowCounterClockwise,
  ArrowClockwise,
  Info,
  CaretDown,
  CaretUp,
} from '@phosphor-icons/react';
import { ARCHITECTURE_LAYERS, FLOW_TYPES } from '../../data/architecture';
import { useDroneQuest } from '../../context/DroneQuestContext';

/**
 * Interactive, animated exploded-view SVG of the 5-layer enterprise drone autonomy architecture.
 * Layers are stacked top-to-bottom (L5 Industry -> L1 Hardware) with animated flow channels between them.
 */
export default function ArchitectureVisualizer({ onSelectComponent }) {
  const {
    selectedLayerId,
    setSelectedLayerId,
    visualizerPlaying,
    setVisualizerPlaying,
    visualizerPulseLayers,
    setVisualizerPulseLayers,
    activeFlowFilter,
    setActiveFlowFilter,
    architectureSyncBanner,
    setArchitectureSyncBanner,
  } = useDroneQuest();

  const [journeyStep, setJourneyStep] = useState(0); // 0..4 when replaying journey, -1 idle
  const [replayingJourney, setReplayingJourney] = useState(false);

  // Journey sequence goes bottom-up: hardware -> core -> flinks -> ai -> industry
  const journeyOrder = ['hardware', 'core', 'flinks', 'ai', 'industry'];

  useEffect(() => {
    if (!replayingJourney || !visualizerPlaying) return;
    const timer = setInterval(() => {
      setJourneyStep((prev) => {
        const next = prev + 1;
        if (next >= journeyOrder.length) {
          setReplayingJourney(false);
          setVisualizerPulseLayers([]);
          return -1;
        }
        const activeLayer = journeyOrder[next];
        setSelectedLayerId(activeLayer);
        setVisualizerPulseLayers(journeyOrder.slice(0, next + 1));
        return next;
      });
    }, 1500);
    return () => clearInterval(timer);
  }, [replayingJourney, visualizerPlaying, setSelectedLayerId, setVisualizerPulseLayers]);

  const handlePlay = () => {
    setVisualizerPlaying(true);
  };

  const handlePause = () => {
    setVisualizerPlaying(false);
  };

  const handleReset = () => {
    setReplayingJourney(false);
    setJourneyStep(-1);
    setVisualizerPulseLayers([]);
    setActiveFlowFilter('all');
    setSelectedLayerId('core');
    setVisualizerPlaying(false);
  };

  const handleReplayJourney = () => {
    setActiveFlowFilter('all');
    setJourneyStep(0);
    setSelectedLayerId('hardware');
    setVisualizerPulseLayers(['hardware']);
    setVisualizerPlaying(true);
    setReplayingJourney(true);
  };

  // SVG layout geometry
  const SVG_W = 860;
  const LAYER_X = 36;
  const LAYER_W = 788;
  const LAYER_H = 82;
  const LAYER_GAP = 32;
  const TOP_PAD = 24;

  // Map layer id -> y position (L5 top .. L1 bottom)
  const layerIndexMap = {};
  ARCHITECTURE_LAYERS.forEach((layer, idx) => {
    layerIndexMap[layer.id] = idx;
  });

  const getLayerY = (id) => TOP_PAD + layerIndexMap[id] * (LAYER_H + LAYER_GAP);

  // Cross-layer vertical flow conduits
  const conduits = [
    {
      id: 'c-commands',
      flowType: 'commands',
      x: 150,
      from: 'core',
      to: 'hardware',
      label: 'Commands & Flight Plans',
    },
    {
      id: 'c-telemetry',
      flowType: 'telemetry',
      x: 310,
      from: 'hardware',
      to: 'core',
      label: 'Live Video & Telemetry',
    },
    {
      id: 'c-integrations',
      flowType: 'integrations',
      x: 470,
      from: 'core',
      to: 'flinks',
      label: 'Flinks APIs & Alarms',
    },
    {
      id: 'c-insights',
      flowType: 'insights',
      x: 615,
      from: 'core',
      to: 'ai',
      label: 'AI Analysis Stream',
    },
    {
      id: 'c-outcomes',
      flowType: 'outcomes',
      x: 740,
      from: 'ai',
      to: 'industry',
      label: 'Actionable Outcomes',
    },
    // Direct cross-links when a layer is highlighted
    {
      id: 'c-flinks-ind',
      flowType: 'integrations',
      x: 470,
      from: 'flinks',
      to: 'industry',
      label: 'Enterprise Sync',
    },
    {
      id: 'c-hw-ai',
      flowType: 'telemetry',
      x: 615,
      from: 'hardware',
      to: 'core',
      label: 'Thermal/RGB Frames',
    },
  ];

  const selectedLayer = ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId);
  const relatedLayerIds = new Set([
    selectedLayerId,
    ...(selectedLayer ? selectedLayer.relationships.map((r) => r.target) : []),
  ]);

  const svgHeight = TOP_PAD * 2 + ARCHITECTURE_LAYERS.length * LAYER_H + (ARCHITECTURE_LAYERS.length - 1) * LAYER_GAP;

  return (
    <div className="dq-panel" style={{ padding: 20, background: 'var(--bg-surface)' }}>
      {/* Header & Playback Controls */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 14,
          paddingBottom: 16,
          borderBottom: '1px solid var(--border-default)',
          marginBottom: 16,
        }}
      >
        <div>
          <div className="dq-eyebrow" style={{ marginBottom: 4 }}>
            <span className="dq-eyebrow-dot" />
            <span>EXPLODED-VIEW ARCHITECTURE VISUALIZER</span>
          </div>
          <h2 className="font-display" style={{ fontSize: 22 }}>
            Five-Layer Enterprise Autonomy Stack
          </h2>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <button
            className={`dq-btn ${visualizerPlaying ? 'dq-btn-primary' : ''}`}
            onClick={handlePlay}
            title="Play Data Flow"
          >
            <Play size={15} weight="fill" />
            <span>Play Data Flow</span>
          </button>
          <button className="dq-btn" onClick={handlePause} disabled={!visualizerPlaying} title="Pause Flow">
            <Pause size={15} weight="fill" />
            <span>Pause</span>
          </button>
          <button className="dq-btn" onClick={handleReset} title="Reset View">
            <ArrowCounterClockwise size={15} />
            <span>Reset</span>
          </button>
          <button className="dq-btn dq-btn-ghost" onClick={handleReplayJourney} title="Replay Full L1→L5 Journey">
            <ArrowClockwise size={15} color="#D95B28" />
            <span>Replay System Journey</span>
          </button>
        </div>
      </div>

      {/* Sync Notification Banner from Phaser Game */}
      {architectureSyncBanner && (
        <div
          className="dq-status dq-status-success"
          style={{
            width: '100%',
            justifyContent: 'space-between',
            padding: '8px 12px',
            marginBottom: 14,
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
            <Info size={15} weight="fill" />
            <span>{architectureSyncBanner.message}</span>
          </span>
          <button
            onClick={() => setArchitectureSyncBanner(null)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'inherit',
              fontFamily: 'var(--font-mono)',
              fontSize: 11,
            }}
          >
            DISMISS
          </button>
        </div>
      )}

      {/* Flow Legend / Filter Bar */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          gap: 8,
          marginBottom: 16,
        }}
      >
        <button
          onClick={() => setActiveFlowFilter('all')}
          className="font-mono"
          style={{
            fontSize: 11,
            padding: '5px 10px',
            borderRadius: 2,
            border: `1px solid ${activeFlowFilter === 'all' ? '#D95B28' : 'var(--border-default)'}`,
            background: activeFlowFilter === 'all' ? 'var(--signal-orange-soft)' : 'var(--bg-charcoal)',
            color: activeFlowFilter === 'all' ? '#F0F0F0' : 'var(--text-secondary)',
          }}
        >
          ALL FLOWS
        </button>

        {Object.values(FLOW_TYPES).map((flow) => {
          const isActive = activeFlowFilter === flow.id;
          return (
            <button
              key={flow.id}
              onClick={() => setActiveFlowFilter(isActive ? 'all' : flow.id)}
              title={flow.description}
              className="font-mono"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 7,
                fontSize: 11,
                padding: '5px 10px',
                borderRadius: 2,
                border: `1px solid ${isActive ? flow.color : 'var(--border-default)'}`,
                background: isActive ? 'var(--bg-elevated)' : 'var(--bg-charcoal)',
                color: isActive ? '#F0F0F0' : 'var(--text-secondary)',
              }}
            >
              <span style={{ width: 10, height: 3, background: flow.color, display: 'inline-block' }} />
              <span>{flow.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Interactive SVG Stack */}
      <div
        style={{
          background: '#161616',
          border: '1px solid var(--border-default)',
          overflowX: 'auto',
        }}
      >
        <svg
          viewBox={`0 0 ${SVG_W} ${svgHeight}`}
          style={{ width: '100%', minWidth: 680, height: 'auto', display: 'block' }}
          role="img"
          aria-label="Five-layer enterprise drone autonomy architecture diagram"
        >
          <defs>
            <pattern id="dqGrid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="#222222" strokeWidth="1" />
            </pattern>
            {Object.values(FLOW_TYPES).map((flow) => (
              <marker
                key={`arrow-${flow.id}`}
                id={`arrow-${flow.id}`}
                viewBox="0 0 10 10"
                refX="6"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 10 5 L 0 9 z" fill={flow.color} />
              </marker>
            ))}
          </defs>

          <rect x="0" y="0" width={SVG_W} height={svgHeight} fill="url(#dqGrid)" />

          {/* Vertical Inter-Layer Conduits (drawn behind layer cards) */}
          {conduits.map((c, idx) => {
            const flow = FLOW_TYPES[c.flowType];
            const y1 = getLayerY(c.from) + LAYER_H / 2;
            const y2 = getLayerY(c.to) + LAYER_H / 2;
            const dimmed = activeFlowFilter !== 'all' && activeFlowFilter !== c.flowType;
            const highlighted =
              selectedLayerId === c.from ||
              selectedLayerId === c.to ||
              visualizerPulseLayers.includes(c.from) ||
              visualizerPulseLayers.includes(c.to);

            const startY = y1 < y2 ? y1 + LAYER_H / 2 : y1 - LAYER_H / 2;
            const endY = y1 < y2 ? y2 - LAYER_H / 2 : y2 + LAYER_H / 2;

            return (
              <g key={c.id} opacity={dimmed ? 0.16 : highlighted ? 1 : 0.6}>
                <line
                  x1={c.x}
                  y1={startY}
                  x2={c.x}
                  y2={endY}
                  stroke={flow.color}
                  strokeWidth={highlighted ? 2.5 : 1.75}
                  strokeDasharray="6 5"
                  markerEnd={`url(#arrow-${c.flowType})`}
                >
                  {visualizerPlaying && (
                    <animate
                      attributeName="stroke-dashoffset"
                      from={y1 < y2 ? '22' : '0'}
                      to={y1 < y2 ? '0' : '22'}
                      dur={`${1.1 + (idx % 3) * 0.25}s`}
                      repeatCount="indefinite"
                    />
                  )}
                </line>

                {/* Animated Signal Packet */}
                {visualizerPlaying && !dimmed && (
                  <circle r={highlighted ? 4 : 3} fill={flow.color}>
                    <animateMotion
                      dur={`${1.8 + (idx % 3) * 0.35}s`}
                      repeatCount="indefinite"
                      path={`M ${c.x} ${startY} L ${c.x} ${endY}`}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Horizontal Architecture Layers */}
          {ARCHITECTURE_LAYERS.map((layer) => {
            const y = getLayerY(layer.id);
            const isSelected = selectedLayerId === layer.id;
            const isRelated = relatedLayerIds.has(layer.id);
            const isPulsed = visualizerPulseLayers.includes(layer.id);

            const borderColor = isSelected
              ? '#D95B28'
              : isPulsed
              ? '#3A7A65'
              : isRelated
              ? '#5C5C5C'
              : '#363636';

            const bgFill = isSelected ? '#282320' : isPulsed ? '#1D2925' : '#212121';

            return (
              <g
                key={layer.id}
                onClick={() => setSelectedLayerId(layer.id)}
                style={{ cursor: 'pointer' }}
              >
                {/* Selection / Pulse Accent Bar */}
                <rect
                  x={LAYER_X}
                  y={y}
                  width={LAYER_W}
                  height={LAYER_H}
                  fill={bgFill}
                  stroke={borderColor}
                  strokeWidth={isSelected || isPulsed ? 2 : 1}
                  rx="2"
                />
                <rect
                  x={LAYER_X}
                  y={y}
                  width={5}
                  height={LAYER_H}
                  fill={isSelected ? '#D95B28' : isPulsed ? '#3A7A65' : '#3E6F9E'}
                />

                {/* Layer Code & Name */}
                <text
                  x={LAYER_X + 18}
                  y={y + 24}
                  fill="#D95B28"
                  fontFamily="Geist Mono, monospace"
                  fontSize="11"
                  fontWeight="600"
                >
                  {layer.code} · LAYER {layer.order}
                </text>
                <text
                  x={LAYER_X + 18}
                  y={y + 45}
                  fill="#F0F0F0"
                  fontFamily="Lora, serif"
                  fontSize="16"
                  fontWeight="600"
                >
                  {layer.shortName}
                </text>
                <text
                  x={LAYER_X + 18}
                  y={y + 64}
                  fill="#999999"
                  fontFamily="Geist, sans-serif"
                  fontSize="11"
                >
                  {layer.subtitle.slice(0, 44)}
                  {layer.subtitle.length > 44 ? '…' : ''}
                </text>

                {/* Component Nodes Inside Layer */}
                {layer.components.map((comp, cIdx) => {
                  const boxW = 114;
                  const boxH = 54;
                  const startX = LAYER_X + 292;
                  const boxX = startX + cIdx * (boxW + 8);
                  const boxY = y + 14;

                  return (
                    <g
                      key={comp.id}
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedLayerId(layer.id);
                        if (onSelectComponent) onSelectComponent(layer.id, comp);
                      }}
                    >
                      <rect
                        x={boxX}
                        y={boxY}
                        width={boxW}
                        height={boxH}
                        fill={isSelected ? '#1A1A1A' : '#1B1B1B'}
                        stroke={isSelected ? '#D95B28' : '#3D3D3D'}
                        strokeWidth={1}
                        rx="2"
                      />
                      <text
                        x={boxX + 8}
                        y={boxY + 20}
                        fill="#F0F0F0"
                        fontFamily="Geist, sans-serif"
                        fontSize="10.5"
                        fontWeight="600"
                      >
                        {comp.name.length > 16 ? comp.name.slice(0, 15) + '…' : comp.name}
                      </text>
                      <text
                        x={boxX + 8}
                        y={boxY + 37}
                        fill="#999999"
                        fontFamily="Geist Mono, monospace"
                        fontSize="9"
                      >
                        {comp.badge ? comp.badge.split(' ')[0].toUpperCase() : 'INSPECT →'}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>

      {/* Footer Hint */}
      <div
        style={{
          marginTop: 10,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'space-between',
          gap: 10,
          fontSize: 12,
          color: 'var(--text-secondary)',
        }}
      >
        <span>
          Click any horizontal layer or internal component box to inspect its inputs, outputs, and cross-layer links.
        </span>
        {replayingJourney && (
          <span className="dq-status dq-status-info">
            <CaretUp size={13} weight="bold" />
            <span>REPLAYING JOURNEY: STEP {journeyStep + 1} / 5</span>
          </span>
        )}
      </div>
    </div>
  );
}
