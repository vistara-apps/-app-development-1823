import React from 'react';
import { Users, ExternalLink, CheckCircle } from 'lucide-react';

const CreatorProfileCard = ({ creator, variant = 'compact' }) => {
  if (variant === 'compact') {
    return (
      <div className="card-surface p-4 animate-fade-in">
        <div className="flex items-center gap-3">
          <img 
            src={creator.profilePicUrl} 
            alt={creator.channelName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold truncate">{creator.channelName}</h3>
              {creator.verified && (
                <CheckCircle className="w-4 h-4 text-primary flex-shrink-0" />
              )}
            </div>
            <p className="text-text/70 text-sm">@{creator.farcasterId}</p>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-text/70 text-sm">
              <Users className="w-4 h-4" />
              <span>{creator.followers}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="card-surface p-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row items-center gap-4 mb-4">
        <img 
          src={creator.profilePicUrl} 
          alt={creator.channelName}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div className="flex-1 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2 mb-2">
            <h2 className="text-xl font-bold">{creator.channelName}</h2>
            {creator.verified && (
              <CheckCircle className="w-5 h-5 text-primary" />
            )}
          </div>
          <p className="text-text/70 mb-2">@{creator.farcasterId}</p>
          <div className="flex items-center justify-center sm:justify-start gap-1 text-text/70">
            <Users className="w-4 h-4" />
            <span>{creator.followers} followers</span>
          </div>
        </div>
      </div>

      <p className="text-text/80 mb-4 text-center sm:text-left">{creator.description}</p>

      <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
        {creator.socialLinks.map((link, index) => (
          <a
            key={index}
            href={`https://twitter.com/${link.replace('@', '')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-3 py-1 bg-surface rounded-md text-sm hover:bg-surface/80 transition-colors"
          >
            <span>{link}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        ))}
      </div>
    </div>
  );
};

export default CreatorProfileCard;