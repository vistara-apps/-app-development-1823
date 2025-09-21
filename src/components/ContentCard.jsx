import React, { useState } from 'react';
import { Heart, Zap, ExternalLink, Calendar } from 'lucide-react';
import TipInputForm from './TipInputForm';
import { mockCreators } from '../data/mockData';

const ContentCard = ({ content, variant = 'tipable' }) => {
  const [showTipForm, setShowTipForm] = useState(false);
  const [liked, setLiked] = useState(false);
  
  const creator = mockCreators.find(c => c.id === content.creatorId);

  const handleTipSuccess = () => {
    setShowTipForm(false);
    // Handle successful tip
  };

  return (
    <div className="card-surface p-4 sm:p-6 animate-fade-in">
      {/* Creator Header */}
      <div className="flex items-center gap-3 mb-4">
        <img 
          src={creator?.profilePicUrl} 
          alt={creator?.channelName}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-sm truncate">{creator?.channelName}</h3>
          <p className="text-text/70 text-xs">@{creator?.farcasterId}</p>
        </div>
        {creator?.verified && (
          <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center">
            <span className="text-bg text-xs">✓</span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="mb-4">
        <img 
          src={content.contentUrl} 
          alt={content.title}
          className="w-full h-48 sm:h-56 object-cover rounded-md mb-3"
        />
        <h4 className="font-semibold text-base sm:text-lg mb-2">{content.title}</h4>
        <p className="text-text/80 text-sm leading-relaxed">{content.description}</p>
      </div>

      {/* Stats */}
      <div className="flex items-center gap-4 mb-4 text-text/70 text-xs">
        <div className="flex items-center gap-1">
          <Calendar className="w-4 h-4" />
          <span>{new Date(content.creationDate).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center gap-1">
          <Zap className="w-4 h-4" />
          <span>{content.tips} tips</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-accent">Ξ{content.totalTipped}</span>
        </div>
      </div>

      {/* Actions */}
      {variant === 'tipable' && (
        <div className="flex items-center gap-3">
          <button
            onClick={() => setLiked(!liked)}
            className={`flex items-center gap-2 px-3 py-2 rounded-md transition-colors ${
              liked ? 'text-red-400 bg-red-400/10' : 'text-text/70 hover:text-text hover:bg-surface'
            }`}
          >
            <Heart className={`w-4 h-4 ${liked ? 'fill-current' : ''}`} />
            <span className="text-sm">Like</span>
          </button>

          <button
            onClick={() => setShowTipForm(true)}
            className="btn-primary flex items-center gap-2 flex-1 justify-center text-sm"
          >
            <Zap className="w-4 h-4" />
            <span>Tip Creator</span>
          </button>

          <a 
            href={content.embedUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-md text-text/70 hover:text-text hover:bg-surface transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      )}

      {/* Tip Form Modal */}
      {showTipForm && (
        <TipInputForm
          content={content}
          creator={creator}
          onClose={() => setShowTipForm(false)}
          onSuccess={handleTipSuccess}
        />
      )}
    </div>
  );
};

export default ContentCard;