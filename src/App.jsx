import React from 'react';
import { DroneQuestProvider, useDroneQuest } from './context/DroneQuestContext';
import TopNav from './components/Navigation/TopNav';
import Home from './pages/Home';
import Explore from './pages/Explore';
import Play from './pages/Play';
import Industries from './pages/Industries';

function AppShell() {
  const { activePage } = useDroneQuest();

  return (
    <div className="industrial-grid-bg" style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <TopNav />
      <main style={{ flex: 1 }}>
        {activePage === 'home' && <Home />}
        {activePage === 'explore' && <Explore />}
        {activePage === 'play' && <Play />}
        {activePage === 'industries' && <Industries />}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <DroneQuestProvider>
      <AppShell />
    </DroneQuestProvider>
  );
}
