import React, { useState } from 'react';
import { X, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';

interface PredictionMarket {
  id: string;
  question: string;
  outcomeYes: string;
  outcomeNo: string;
  priceYes: number;
  priceNo: number;
  totalVolume: number;
}

interface ParticipateModalProps {
  market: PredictionMarket;
  onClose: () => void;
}

const ParticipateModal: React.FC<ParticipateModalProps> = ({ market, onClose }) => {
  const [selectedOutcome, setSelectedOutcome] = useState<'yes' | 'no'>('yes');
  const [amount, setAmount] = useState('');
  const [isParticipating, setIsParticipating] = useState(false);

  const price = selectedOutcome === 'yes' ? market.priceYes : market.priceNo;
  const shares = amount ? parseFloat(amount) / price : 0;
  const potentialReturn = shares * 1; // If prediction is correct, each share pays $1

  const handleParticipate = async () => {
    if (!amount || parseFloat(amount) <= 0) {
      alert('Please enter a valid amount');
      return;
    }

    setIsParticipating(true);
    
    // Simulate participation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert(`Successfully purchased ${shares.toFixed(2)} shares for the ${selectedOutcome.toUpperCase()} outcome!`);
    setIsParticipating(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="card max-w-lg w-full mx-lg">
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-xl font-semibold">Participate in Market</h3>
          <button onClick={onClose} className="text-muted hover:text-text">
            <X size={24} />
          </button>
        </div>

        <div className="mb-lg">
          <h4 className="font-semibold mb-sm">{market.question}</h4>
          <p className="text-sm text-muted">
            Current volume: ${market.totalVolume.toLocaleString()}
          </p>
        </div>

        {/* Outcome Selection */}
        <div className="grid grid-cols-2 gap-sm mb-lg">
          <button
            onClick={() => setSelectedOutcome('yes')}
            className={`p-md rounded-lg border-2 transition-colors ${
              selectedOutcome === 'yes'
                ? 'border-accent bg-accent/10'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-sm mb-sm">
              <TrendingUp className="text-accent" size={20} />
              <span className="font-medium">YES</span>
            </div>
            <div className="text-sm text-muted mb-1">{market.outcomeYes}</div>
            <div className="text-lg font-bold">${market.priceYes.toFixed(2)}</div>
            <div className="text-sm text-accent">
              {(market.priceYes * 100).toFixed(0)}% chance
            </div>
          </button>

          <button
            onClick={() => setSelectedOutcome('no')}
            className={`p-md rounded-lg border-2 transition-colors ${
              selectedOutcome === 'no'
                ? 'border-red-500 bg-red-50'
                : 'border-gray-200 hover:border-gray-300'
            }`}
          >
            <div className="flex items-center gap-sm mb-sm">
              <TrendingDown className="text-red-500" size={20} />
              <span className="font-medium">NO</span>
            </div>
            <div className="text-sm text-muted mb-1">{market.outcomeNo}</div>
            <div className="text-lg font-bold">${market.priceNo.toFixed(2)}</div>
            <div className="text-sm text-red-500">
              {(market.priceNo * 100).toFixed(0)}% chance
            </div>
          </button>
        </div>

        {/* Amount Input */}
        <div className="mb-lg">
          <label className="block text-sm font-medium mb-sm">Investment Amount (USD)</label>
          <input
            type="number"
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="Enter amount to invest"
            className="input"
          />
        </div>

        {/* Calculation Summary */}
        {amount && parseFloat(amount) > 0 && (
          <div className="bg-gray-50 p-md rounded-lg mb-lg">
            <div className="flex justify-between text-sm mb-1">
              <span>Investment:</span>
              <span>${parseFloat(amount).toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span>Shares purchased:</span>
              <span>{shares.toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-sm mb-1">
              <span>If correct, you receive:</span>
              <span className="font-medium">${potentialReturn.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm font-semibold">
              <span>Potential profit:</span>
              <span className="text-accent">
                +${(potentialReturn - parseFloat(amount)).toFixed(2)}
              </span>
            </div>
          </div>
        )}

        <div className="alert alert-warning mb-lg">
          <AlertTriangle size={16} className="inline mr-sm" />
          Prediction markets involve risk. You may lose your entire investment if your prediction is wrong.
        </div>

        <div className="flex gap-sm">
          <button onClick={onClose} className="btn btn-outline flex-1">
            Cancel
          </button>
          <button 
            onClick={handleParticipate}
            disabled={isParticipating || !amount || parseFloat(amount) <= 0}
            className="btn btn-primary flex-1"
          >
            {isParticipating ? 'Processing...' : `Buy ${selectedOutcome.toUpperCase()} Shares`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParticipateModal;