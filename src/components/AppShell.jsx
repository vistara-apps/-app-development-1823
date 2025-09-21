import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap, Search, User, Plus } from 'lucide-react';

const AppShell = ({ children, currentView, onViewChange }) => {
  return (
    <div className="min-h-screen bg-bg text-text">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-sm border-b border-surface">
        <div className="max-w-screen-md mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8 text-accent" />
            <h1 className="text-xl font-bold">TipSpark</h1>
          </div>
          <ConnectButton />
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-screen-md mx-auto px-6 py-6">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-surface border-t border-surface">
        <div className="max-w-screen-md mx-auto px-6 py-2">
          <div className="flex items-center justify-around">
            <button
              onClick={() => onViewChange('discover')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-md transition-colors ${
                currentView === 'discover' ? 'text-primary bg-primary/10' : 'text-text/70 hover:text-text'
              }`}
            >
              <Search className="w-5 h-5" />
              <span className="text-xs">Discover</span>
            </button>
            
            <button
              onClick={() => onViewChange('builder')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-md transition-colors ${
                currentView === 'builder' ? 'text-primary bg-primary/10' : 'text-text/70 hover:text-text'
              }`}
            >
              <Plus className="w-5 h-5" />
              <span className="text-xs">Create</span>
            </button>
            
            <button
              onClick={() => onViewChange('profile')}
              className={`flex flex-col items-center gap-1 py-2 px-4 rounded-md transition-colors ${
                currentView === 'profile' ? 'text-primary bg-primary/10' : 'text-text/70 hover:text-text'
              }`}
            >
              <User className="w-5 h-5" />
              <span className="text-xs">Profile</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Bottom padding for fixed nav */}
      <div className="h-20"></div>
    </div>
  );
};

export default AppShell;