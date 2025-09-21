import React, { useState } from 'react';
import { X, Zap, AlertCircle } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const TipInputForm = ({ content, creator, onClose, onSuccess }) => {
  const [amount, setAmount] = useState('0.01');
  const [customAmount, setCustomAmount] = useState('');
  const [message, setMessage] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState('');
  
  const { createSession, isConnected } = usePaymentContext();

  const presetAmounts = ['0.001', '0.01', '0.05', '0.1'];

  const handleTip = async () => {
    if (!isConnected) {
      setError('Please connect your wallet first');
      return;
    }

    const tipAmount = customAmount || amount;
    if (!tipAmount || parseFloat(tipAmount) <= 0) {
      setError('Please enter a valid tip amount');
      return;
    }

    setIsProcessing(true);
    setError('');

    try {
      await createSession(tipAmount);
      
      // Simulate successful tip
      setTimeout(() => {
        setIsProcessing(false);
        onSuccess();
      }, 1500);
      
    } catch (err) {
      setError(err.message || 'Transaction failed');
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-bg/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="card-surface p-6 max-w-sm w-full animate-slide-up">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold">Tip Creator</h3>
          <button 
            onClick={onClose}
            className="p-1 rounded-md hover:bg-surface transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Creator Info */}
        <div className="flex items-center gap-3 mb-6 p-3 bg-bg rounded-md">
          <img 
            src={creator.profilePicUrl} 
            alt={creator.channelName}
            className="w-12 h-12 rounded-full object-cover"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium truncate">{creator.channelName}</h4>
            <p className="text-text/70 text-sm truncate">{content.title}</p>
          </div>
        </div>

        {/* Amount Selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-3">Tip Amount (ETH)</label>
          <div className="grid grid-cols-2 gap-2 mb-3">
            {presetAmounts.map((preset) => (
              <button
                key={preset}
                onClick={() => {
                  setAmount(preset);
                  setCustomAmount('');
                }}
                className={`py-2 px-3 rounded-md text-sm transition-colors ${
                  amount === preset && !customAmount
                    ? 'bg-primary text-bg'
                    : 'bg-surface hover:bg-surface/80'
                }`}
              >
                {preset} ETH
              </button>
            ))}
          </div>
          <input
            type="number"
            step="0.001"
            min="0"
            placeholder="Custom amount"
            value={customAmount}
            onChange={(e) => {
              setCustomAmount(e.target.value);
              setAmount('');
            }}
            className="w-full py-2 px-3 bg-surface rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Optional Message */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-2">Message (optional)</label>
          <textarea
            placeholder="Say something nice..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            rows={3}
            className="w-full py-2 px-3 bg-surface rounded-md text-sm resize-none focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Error Message */}
        {error && (
          <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-md mb-4">
            <AlertCircle className="w-4 h-4 text-red-400" />
            <span className="text-red-400 text-sm">{error}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-2 px-4 bg-surface hover:bg-surface/80 rounded-md text-sm transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleTip}
            disabled={isProcessing || (!isConnected && !customAmount && !amount)}
            className="flex-1 btn-primary flex items-center justify-center gap-2 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isProcessing ? (
              <>
                <div className="w-4 h-4 border-2 border-bg/30 border-t-bg rounded-full animate-spin"></div>
                <span>Processing...</span>
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                <span>Send Tip</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TipInputForm;