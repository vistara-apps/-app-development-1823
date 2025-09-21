import React from 'react';
import { Home, Search, User, Plus } from 'lucide-react';

const AppShell = ({ children, activeTab, onTabChange }) => {
  const tabs = [
    { id: 'discover', icon: Home, label: 'Discover' },
    { id: 'search', icon: Search, label: 'Search' },
    { id: 'create', icon: Plus, label: 'Create' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="min-h-screen bg-bg text-text">
      <main className="pb-20">
        {children}
      </main>
      
      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface">
        <div className="max-w-screen-md mx-auto px-6">
          <div className="flex justify-around py-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex flex-col items-center justify-center p-2 min-w-0 transition-colors duration-150 ${
                    isActive 
                      ? 'text-primary' 
                      : 'text-text/60 hover:text-text'
                  }`}
                >
                  <Icon size={24} className="mb-1" />
                  <span className="text-xs font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default AppShell;