import React, { useState } from 'react';
import { X, Calendar, HelpCircle } from 'lucide-react';

interface CreateMarketModalProps {
  onClose: () => void;
}

const CreateMarketModal: React.FC<CreateMarketModalProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    question: '',
    outcomeYes: '',
    outcomeNo: '',
    description: '',
    resolutionDate: '',
    resolutionSource: ''
  });
  const [isCreating, setIsCreating] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsCreating(true);

    // Simulate market creation
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    alert('Prediction market created successfully!');
    setIsCreating(false);
    onClose();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="card max-w-2xl w-full mx-lg max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-lg">
          <h3 className="text-2xl font-semibold">Create Prediction Market</h3>
          <button onClick={onClose} className="text-muted hover:text-text">
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-lg">
          <div>
            <label className="block text-sm font-medium mb-sm">Market Question</label>
            <input
              type="text"
              name="question"
              value={formData.question}
              onChange={handleChange}
              placeholder="e.g., Will Bitcoin reach $100,000 by end of 2024?"
              className="input"
              required
            />
            <p className="text-sm text-muted mt-1">
              Make your question clear and specific with a binary outcome.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-md">
            <div>
              <label className="block text-sm font-medium mb-sm">YES Outcome</label>
              <input
                type="text"
                name="outcomeYes"
                value={formData.outcomeYes}
                onChange={handleChange}
                placeholder="e.g., BTC hits $100k"
                className="input"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-sm">NO Outcome</label>
              <input
                type="text"
                name="outcomeNo"
                value={formData.outcomeNo}
                onChange={handleChange}
                placeholder="e.g., BTC stays below $100k"
                className="input"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">Description & Resolution Criteria</label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Explain how the market will be resolved and what data sources will be used..."
              rows={4}
              className="input"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">Resolution Date</label>
            <input
              type="date"
              name="resolutionDate"
              value={formData.resolutionDate}
              onChange={handleChange}
              min={new Date().toISOString().split('T')[0]}
              className="input"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-sm">Data Source</label>
            <input
              type="text"
              name="resolutionSource"
              value={formData.resolutionSource}
              onChange={handleChange}
              placeholder="e.g., CoinGecko, Official announcement, etc."
              className="input"
              required
            />
          </div>

          <div className="alert alert-info">
            <HelpCircle size={16} className="inline mr-sm" />
            Creating a market requires a 0.1 ETH deposit that will be returned after resolution.
          </div>

          <div className="flex gap-sm">
            <button type="button" onClick={onClose} className="btn btn-outline flex-1">
              Cancel
            </button>
            <button 
              type="submit" 
              disabled={isCreating}
              className="btn btn-primary flex-1"
            >
              {isCreating ? 'Creating...' : 'Create Market'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMarketModal;