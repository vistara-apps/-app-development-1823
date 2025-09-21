import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Zap } from 'lucide-react';

const Header = ({ title }) => {
  return (
    <header className="sticky top-0 z-10 bg-bg/80 backdrop-blur-sm border-b border-surface">
      <div className="max-w-screen-md mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-2">
            <Zap className="text-accent" size={24} />
            <h1 className="text-xl font-bold">{title}</h1>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;