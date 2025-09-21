import React, { useState } from 'react';
import AppShell from './components/AppShell';
import Header from './components/Header';
import DiscoverPage from './pages/DiscoverPage';
import SearchPage from './pages/SearchPage';
import CreatePage from './pages/CreatePage';
import ProfilePage from './pages/ProfilePage';

function App() {
  const [activeTab, setActiveTab] = useState('discover');

  const getPageTitle = () => {
    switch (activeTab) {
      case 'discover': return 'TipSpark';
      case 'search': return 'Search';
      case 'create': return 'Create';
      case 'profile': return 'Profile';
      default: return 'TipSpark';
    }
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'discover': return <DiscoverPage />;
      case 'search': return <SearchPage />;
      case 'create': return <CreatePage />;
      case 'profile': return <ProfilePage />;
      default: return <DiscoverPage />;
    }
  };

  return (
    <AppShell activeTab={activeTab} onTabChange={setActiveTab}>
      <Header title={getPageTitle()} />
      {renderPage()}
    </AppShell>
  );
}

export default App;