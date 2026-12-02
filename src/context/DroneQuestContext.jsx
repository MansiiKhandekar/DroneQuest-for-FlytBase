import React, { createContext, useContext, useState, useCallback } from 'react';
import { MISSIONS } from '../data/missions';

const DroneQuestContext = createContext(null);

export function DroneQuestProvider({ children }) {
  const [activePage, setActivePage] = useState('home'); // 'home' | 'explore' | 'play' | 'industries'
  const [selectedLayerId, setSelectedLayerId] = useState('core');
  const [visualizerPlaying, setVisualizerPlaying] = useState(true);
  const [visualizerPulseLayers, setVisualizerPulseLayers] = useState([]);
  const [activeFlowFilter, setActiveFlowFilter] = useState('all');

  // Game & mission progression state
  const [xp, setXp] = useState(0);
  const [currentMissionIndex, setCurrentMissionIndex] = useState(0);
  const [acceptedMissions, setAcceptedMissions] = useState({ 'level-1-hardware-hq': false });
  const [completedObjectives, setCompletedObjectives] = useState({});
  const [completedMissions, setCompletedMissions] = useState([]);
  const [unlockedZones, setUnlockedZones] = useState(['Hardware HQ']);
  const [lastMissionReport, setLastMissionReport] = useState(null);
  const [architectureSyncBanner, setArchitectureSyncBanner] = useState(null);

  const currentMission = MISSIONS[currentMissionIndex] || MISSIONS[MISSIONS.length - 1];

  const triggerArchitecturePulse = useCallback((layerIds, reason) => {
    setVisualizerPulseLayers(layerIds);
    setVisualizerPlaying(true);
    if (layerIds?.length > 0) {
      setSelectedLayerId(layerIds[layerIds.length - 1]);
    }
    if (reason) {
      setArchitectureSyncBanner({
        layers: layerIds,
        message: reason,
        timestamp: Date.now(),
      });
    }
  }, []);

  const acceptMission = useCallback((missionId) => {
    setAcceptedMissions((prev) => ({ ...prev, [missionId]: true }));
  }, []);

  const completeObjective = useCallback(
    (missionId, objectiveId) => {
      const mission = MISSIONS.find((m) => m.id === missionId);
      if (!mission) return { newlyCompletedMission: false };

      let newlyCompletedMission = false;

      setCompletedObjectives((prev) => {
        const existing = prev[missionId] || [];
        if (existing.includes(objectiveId)) return prev;
        const updated = [...existing, objectiveId];

        const allDone = mission.objectives.every((obj) => updated.includes(obj.id));
        if (allDone && !completedMissions.includes(missionId)) {
          newlyCompletedMission = true;
        }
        return { ...prev, [missionId]: updated };
      });

      // Check synchronously with current state if this finishes the mission
      const currentDone = completedObjectives[missionId] || [];
      const nextDone = currentDone.includes(objectiveId) ? currentDone : [...currentDone, objectiveId];
      const willFinish =
        mission.objectives.every((obj) => nextDone.includes(obj.id)) &&
        !completedMissions.includes(missionId);

      if (willFinish) {
        setCompletedMissions((prev) => (prev.includes(missionId) ? prev : [...prev, missionId]));
        setXp((prev) => prev + mission.xpReward);
        setLastMissionReport({
          missionId: mission.id,
          level: mission.level,
          title: mission.title,
          xpEarned: mission.xpReward,
          ...mission.simulatedOutcome,
        });

        const nextMission = MISSIONS.find((m) => m.level === mission.level + 1);
        if (nextMission) {
          setUnlockedZones((prev) =>
            prev.includes(nextMission.zoneName) ? prev : [...prev, nextMission.zoneName]
          );
        }

        triggerArchitecturePulse(
          mission.focusLayers,
          `Mission L${mission.level} (${mission.zoneName}) synced to Architecture Visualizer`
        );
      }

      return { newlyCompletedMission: willFinish };
    },
    [completedObjectives, completedMissions, triggerArchitecturePulse]
  );

  const selectMissionLevel = useCallback((index) => {
    if (index >= 0 && index < MISSIONS.length) {
      setCurrentMissionIndex(index);
    }
  }, []);

  const advanceToNextMission = useCallback(() => {
    setCurrentMissionIndex((prev) => Math.min(prev + 1, MISSIONS.length - 1));
  }, []);

  return (
    <DroneQuestContext.Provider
      value={{
        activePage,
        setActivePage,
        selectedLayerId,
        setSelectedLayerId,
        visualizerPlaying,
        setVisualizerPlaying,
        visualizerPulseLayers,
        setVisualizerPulseLayers,
        activeFlowFilter,
        setActiveFlowFilter,
        triggerArchitecturePulse,
        xp,
        currentMission,
        currentMissionIndex,
        selectMissionLevel,
        advanceToNextMission,
        acceptedMissions,
        acceptMission,
        completedObjectives,
        completedMissions,
        completeObjective,
        unlockedZones,
        lastMissionReport,
        setLastMissionReport,
        architectureSyncBanner,
        setArchitectureSyncBanner,
      }}
    >
      {children}
    </DroneQuestContext.Provider>
  );
}

export function useDroneQuest() {
  const ctx = useContext(DroneQuestContext);
  if (!ctx) throw new Error('useDroneQuest must be used inside DroneQuestProvider');
  return ctx;
}
