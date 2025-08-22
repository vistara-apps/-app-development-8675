import React, { useState } from 'react';
import { X, AlertTriangle, CheckCircle } from 'lucide-react';

interface TradeExecutorProps {
  analysis: {
    id: string;
    symbol: string;
    action: 'buy' | 'sell';
    targetPrice: number;
    title: string;
  };
  onClose: () => void;
}

const TradeExecutor: React.FC<TradeExecutorProps> = ({ analysis, onClose }) => {
  const [quantity, setQuantity] = useState('');
  const [slippage, setSlippage] = useState(0.5);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executed, setExecuted] = useState(false);

  const estimatedCost = quantity ? parseFloat(quantity) * analysis.targetPrice : 0;

  const handleExecute = async () => {
    if (!quantity || parseFloat(quantity) <= 0) {
      alert('Please enter a valid quantity');
      return;
    }

    setIsExecuting(true);
    
    // Simulate trade execution
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsExecuting(false);
    setExecuted(true);
    
    // Auto-close after showing success
    setTimeout(() => {
      onClose();
    }, 2000);
  };

  if (executed) {
    return (
      <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
        <div className="card max-w-md w-full mx-lg">
          <div className="text-center">
            <CheckCircle size={64} className="text-accent mx-auto mb-lg" />
            <h3 className="text-xl font-semibold mb-sm">Trade Executed Successfully!</h3>
            <p className="text-muted">
              {analysis.action.toUpperCase()} {quantity} {analysis.symbol} at ${analysis.targetPrice}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="card max-w-lg w-full mx-lg">
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-xl font-semibold">Execute Trade</h3>
          <button onClick={onClose} className="text-muted hover:text-text">
            <X size={24} />
          </button>
        </div>

        <div className="mb-lg">
          <div className="bg-gray-50 p-md rounded-lg mb-md">
            <h4 className="font-semibold">{analysis.title}</h4>
            <p className="text-muted text-sm">
              {analysis.action.toUpperCase()} {analysis.symbol} at ${analysis.targetPrice}
            </p>
          </div>

          <div className="alert alert-info">
            <AlertTriangle size={16} className="inline mr-sm" />
            This trade will be executed on the Base network using your connected wallet.
          </div>
        </div>

        <div className="space-y-md mb-lg">
          <div>
            <label className="block text-sm font-medium mb-sm">Quantity</label>
            <input
              type="number"
              step="0.01"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              placeholder={`Amount of ${analysis.symbol} to ${analysis.action}`}
              className="input"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">Slippage Tolerance</label>
            <select 
              value={slippage}
              onChange={(e) => setSlippage(parseFloat(e.target.value))}
              className="input"
            >
              <option value={0.1}>0.1%</option>
              <option value={0.5}>0.5%</option>
              <option value={1.0}>1.0%</option>
              <option value={2.0}>2.0%</option>
            </select>
          </div>

          {estimatedCost > 0 && (
            <div className="bg-gray-50 p-md rounded-lg">
              <div className="flex justify-between text-sm">
                <span>Estimated Cost:</span>
                <span className="font-medium">${estimatedCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Network Fee:</span>
                <span className="font-medium">~$2.50</span>
              </div>
              <hr className="my-sm" />
              <div className="flex justify-between font-semibold">
                <span>Total:</span>
                <span>${(estimatedCost + 2.5).toFixed(2)}</span>
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-sm">
          <button onClick={onClose} className="btn btn-outline flex-1">
            Cancel
          </button>
          <button 
            onClick={handleExecute}
            disabled={isExecuting || !quantity}
            className="btn btn-primary flex-1"
          >
            {isExecuting ? 'Executing...' : `${analysis.action.toUpperCase()} ${analysis.symbol}`}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TradeExecutor;