import React, { useState } from 'react';
import AppShell from './components/AppShell';
import DiscoverView from './views/DiscoverView';
import BuilderView from './views/BuilderView';
import ProfileView from './views/ProfileView';

function App() {
  const [currentView, setCurrentView] = useState('discover');

  const renderView = () => {
    switch (currentView) {
      case 'discover':
        return <DiscoverView />;
      case 'builder':
        return <BuilderView />;
      case 'profile':
        return <ProfileView />;
      default:
        return <DiscoverView />;
    }
  };

  return (
    <AppShell currentView={currentView} onViewChange={setCurrentView}>
      {renderView()}
    </AppShell>
  );
}

export default App;