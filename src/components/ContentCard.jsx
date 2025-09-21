import React, { useState } from 'react';
import { Heart, ExternalLink, Zap } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import ButtonPrimary from './ButtonPrimary';
import TipInputForm from './TipInputForm';

const ContentCard = ({ content, creator, variant = 'tipable' }) => {
  const [showTipForm, setShowTipForm] = useState(false);
  const [tipped, setTipped] = useState(false);
  const { createSession } = usePaymentContext();

  const handleTip = async (amount) => {
    try {
      await createSession(`$${amount}`);
      setTipped(true);
      setShowTipForm(false);
    } catch (error) {
      console.error('Tip failed:', error);
      alert('Tip failed: ' + error.message);
    }
  };

  return (
    <div className="bg-surface rounded-lg shadow-card overflow-hidden animate-fade-in">
      {/* Content Preview */}
      <div className="aspect-video bg-gradient-to-br from-primary/20 to-accent/20 relative overflow-hidden">
        <img 
          src={content.contentUrl} 
          alt={content.title}
          className="w-full h-full object-cover"
        />
        {content.contentType === 'audio' && (
          <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
            <div className="w-16 h-16 rounded-full bg-primary/30 flex items-center justify-center">
              <div className="w-0 h-0 border-l-8 border-l-primary border-y-6 border-y-transparent ml-1"></div>
            </div>
          </div>
        )}
      </div>

      {/* Content Info */}
      <div className="p-4 space-y-3">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-text truncate">
              {content.title}
            </h3>
            <p className="text-sm text-text/70 mt-1 line-clamp-2">
              {content.description}
            </p>
          </div>
          <button className="ml-2 p-2 text-text/60 hover:text-primary transition-colors">
            <ExternalLink size={16} />
          </button>
        </div>

        {/* Creator Info */}
        <div className="flex items-center space-x-3">
          <img 
            src={creator.profilePicUrl} 
            alt={creator.channelName}
            className="w-8 h-8 rounded-full"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text truncate">
              {creator.channelName}
            </p>
            <p className="text-xs text-text/60">
              {creator.verified && '✓ '}{content.tips} tips • {content.totalTipped}
            </p>
          </div>
        </div>

        {/* Actions */}
        {variant === 'tipable' && (
          <div className="flex items-center space-x-2 pt-2">
            {!tipped ? (
              <>
                <ButtonPrimary
                  onClick={() => setShowTipForm(true)}
                  className="flex-1"
                  disabled={showTipForm}
                >
                  <Zap size={16} className="mr-2" />
                  Tip Creator
                </ButtonPrimary>
                <button className="p-2 text-text/60 hover:text-red-400 transition-colors">
                  <Heart size={20} />
                </button>
              </>
            ) : (
              <div className="flex-1 text-center py-2 text-accent font-medium">
                ✨ Tip sent successfully!
              </div>
            )}
          </div>
        )}

        {/* Tip Form */}
        {showTipForm && (
          <TipInputForm
            onTip={handleTip}
            onCancel={() => setShowTipForm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default ContentCard;