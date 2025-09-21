import React from 'react';
import { ExternalLink, Verified } from 'lucide-react';

const CreatorProfileCard = ({ creator, user, variant = 'compact' }) => {
  return (
    <div className={`bg-surface rounded-lg p-4 ${variant === 'detailed' ? 'space-y-4' : 'space-y-3'}`}>
      <div className="flex items-center space-x-3">
        <img 
          src={user.profilePicUrl} 
          alt={creator.channelName}
          className={`rounded-full ${variant === 'detailed' ? 'w-16 h-16' : 'w-12 h-12'}`}
        />
        <div className="flex-1 min-w-0">
          <div className="flex items-center space-x-1">
            <h3 className={`font-semibold text-text truncate ${variant === 'detailed' ? 'text-lg' : 'text-base'}`}>
              {creator.channelName}
            </h3>
            {creator.verified && (
              <Verified size={16} className="text-primary flex-shrink-0" />
            )}
          </div>
          <p className="text-sm text-text/70 truncate">
            {user.bio}
          </p>
          {variant === 'detailed' && (
            <div className="flex items-center space-x-2 mt-1">
              {creator.socialLinks.map((link, index) => (
                <span key={index} className="text-xs text-primary">
                  {link}
                </span>
              ))}
            </div>
          )}
        </div>
        <button className="p-2 text-text/60 hover:text-primary transition-colors">
          <ExternalLink size={16} />
        </button>
      </div>
      
      {variant === 'detailed' && (
        <div>
          <p className="text-sm text-text/80">
            {creator.description}
          </p>
        </div>
      )}
    </div>
  );
};

export default CreatorProfileCard;