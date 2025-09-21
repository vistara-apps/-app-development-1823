import React from 'react';
import { Zap, Share } from 'lucide-react';

const IconButton = ({ variant = 'tip', onClick, className = '' }) => {
  const icons = {
    tip: Zap,
    share: Share,
  };

  const Icon = icons[variant];
  
  return (
    <button
      onClick={onClick}
      className={`p-2 rounded-full bg-surface hover:bg-surface/80 text-text transition-all duration-150 ${className}`}
    >
      <Icon size={20} />
    </button>
  );
};

export default IconButton;