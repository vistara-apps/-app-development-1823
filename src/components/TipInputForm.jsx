import React, { useState } from 'react';
import ButtonPrimary from './ButtonPrimary';

const TipInputForm = ({ onTip, onCancel }) => {
  const [customAmount, setCustomAmount] = useState('');
  const [selectedAmount, setSelectedAmount] = useState(null);
  
  const presetAmounts = ['0.001', '0.005', '0.01', '0.05'];

  const handleTip = () => {
    const amount = selectedAmount || customAmount;
    if (amount && parseFloat(amount) > 0) {
      onTip(amount);
    }
  };

  const isValid = (selectedAmount || customAmount) && parseFloat(selectedAmount || customAmount) > 0;

  return (
    <div className="bg-bg/50 rounded-md p-4 space-y-4 animate-slide-up">
      <h4 className="text-sm font-semibold text-text">Send a tip</h4>
      
      {/* Preset Amounts */}
      <div className="grid grid-cols-2 gap-2">
        {presetAmounts.map((amount) => (
          <button
            key={amount}
            onClick={() => {
              setSelectedAmount(amount);
              setCustomAmount('');
            }}
            className={`p-3 rounded-md text-sm font-medium transition-all ${
              selectedAmount === amount
                ? 'bg-primary text-bg'
                : 'bg-surface text-text hover:bg-surface/80'
            }`}
          >
            ${amount}
          </button>
        ))}
      </div>

      {/* Custom Amount */}
      <div>
        <label className="block text-xs text-text/70 mb-1">
          Custom amount (USD)
        </label>
        <input
          type="number"
          step="0.001"
          min="0"
          placeholder="0.000"
          value={customAmount}
          onChange={(e) => {
            setCustomAmount(e.target.value);
            setSelectedAmount(null);
          }}
          className="w-full p-3 bg-surface rounded-md text-text placeholder-text/50 focus:outline-none focus:ring-2 focus:ring-primary"
        />
      </div>

      {/* Actions */}
      <div className="flex space-x-2">
        <button
          onClick={onCancel}
          className="flex-1 py-2 text-text/70 hover:text-text transition-colors"
        >
          Cancel
        </button>
        <ButtonPrimary
          onClick={handleTip}
          disabled={!isValid}
          className="flex-1"
        >
          Send Tip
        </ButtonPrimary>
      </div>
    </div>
  );
};

export default TipInputForm;