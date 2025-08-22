import React, { useState } from 'react';
import { Plus, Calendar, Users, TrendingUp, Target } from 'lucide-react';
import CreateMarketModal from './CreateMarketModal';
import ParticipateModal from './ParticipateModal';

interface PredictionMarket {
  id: string;
  question: string;
  outcomeYes: string;
  outcomeNo: string;
  creatorName: string;
  resolutionDate: Date;
  status: 'open' | 'resolved';
  priceYes: number;
  priceNo: number;
  totalVolume: number;
  participants: number;
  description: string;
}

const PredictionMarkets: React.FC = () => {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedMarket, setSelectedMarket] = useState<PredictionMarket | null>(null);
  const [activeFilter, setActiveFilter] = useState<'all' | 'open' | 'resolved'>('all');

  // Mock prediction markets data
  const markets: PredictionMarket[] = [
    {
      id: '1',
      question: 'Will Bitcoin reach $50,000 by March 2024?',
      outcomeYes: 'BTC hits $50k+',
      outcomeNo: 'BTC stays below $50k',
      creatorName: 'CryptoMax',
      resolutionDate: new Date('2024-03-31'),
      status: 'open',
      priceYes: 0.68,
      priceNo: 0.32,
      totalVolume: 12500,
      participants: 89,
      description: 'Market resolves based on CoinGecko price data at 11:59 PM UTC on March 31st, 2024.'
    },
    {
      id: '2',
      question: 'Will Ethereum 2.0 staking APY exceed 6% this quarter?',
      outcomeYes: 'APY > 6%',
      outcomeNo: 'APY ≤ 6%',
      creatorName: 'DeFiDeep',
      resolutionDate: new Date('2024-03-31'),
      status: 'open',
      priceYes: 0.42,
      priceNo: 0.58,
      totalVolume: 8900,
      participants: 56,
      description: 'Based on official Ethereum staking rewards as reported by beacon chain explorers.'
    },
    {
      id: '3',
      question: 'Will a Bitcoin ETF be approved in 2024?',
      outcomeYes: 'ETF Approved',
      outcomeNo: 'No ETF Approval',
      creatorName: 'RegulationRick',
      resolutionDate: new Date('2024-12-31'),
      status: 'resolved',
      priceYes: 0.85,
      priceNo: 0.15,
      totalVolume: 25600,
      participants: 145,
      description: 'Market resolved as YES - Bitcoin ETF was approved by the SEC.'
    }
  ];

  const filteredMarkets = markets.filter(market => {
    if (activeFilter === 'all') return true;
    return market.status === activeFilter;
  });

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Prediction Markets</h2>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="btn btn-primary flex items-center gap-sm"
        >
          <Plus size={20} />
          Create Market
        </button>
      </div>

      {/* Market Stats */}
      <div className="grid md:grid-cols-3 gap-lg">
        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <Target className="text-primary" size={20} />
            <span className="text-sm text-muted">Active Markets</span>
          </div>
          <div className="text-2xl font-bold">
            {markets.filter(m => m.status === 'open').length}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <Users className="text-accent" size={20} />
            <span className="text-sm text-muted">Total Participants</span>
          </div>
          <div className="text-2xl font-bold">
            {markets.reduce((sum, m) => sum + m.participants, 0)}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <TrendingUp className="text-primary" size={20} />
            <span className="text-sm text-muted">Total Volume</span>
          </div>
          <div className="text-2xl font-bold">
            ${markets.reduce((sum, m) => sum + m.totalVolume, 0).toLocaleString()}
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-sm">
        {['all', 'open', 'resolved'].map((filter) => (
          <button
            key={filter}
            onClick={() => setActiveFilter(filter as any)}
            className={`btn ${
              activeFilter === filter ? 'btn-primary' : 'btn-outline'
            }`}
          >
            {filter.charAt(0).toUpperCase() + filter.slice(1)} Markets
          </button>
        ))}
      </div>

      {/* Markets Grid */}
      <div className="grid gap-lg">
        {filteredMarkets.map((market) => (
          <div key={market.id} className="card">
            <div className="flex items-start justify-between mb-md">
              <div className="flex-1">
                <h3 className="text-xl font-semibold mb-sm">{market.question}</h3>
                <p className="text-muted text-sm mb-md">{market.description}</p>
                <div className="flex items-center gap-lg text-sm text-muted">
                  <div className="flex items-center gap-sm">
                    <Calendar size={16} />
                    <span>Resolves {market.resolutionDate.toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-sm">
                    <Users size={16} />
                    <span>{market.participants} participants</span>
                  </div>
                  <span>by {market.creatorName}</span>
                </div>
              </div>
              <div className={`px-sm py-1 rounded text-sm font-medium ${
                market.status === 'open' 
                  ? 'bg-accent/10 text-accent' 
                  : 'bg-gray-100 text-gray-600'
              }`}>
                {market.status.toUpperCase()}
              </div>
            </div>

            {/* Outcome Prices */}
            <div className="grid md:grid-cols-2 gap-md mb-lg">
              <div className="bg-green-50 p-md rounded-lg">
                <div className="font-medium text-green-800 mb-sm">{market.outcomeYes}</div>
                <div className="text-2xl font-bold text-green-600">
                  ${market.priceYes.toFixed(2)}
                </div>
                <div className="text-sm text-green-600">
                  {(market.priceYes * 100).toFixed(0)}% chance
                </div>
              </div>
              <div className="bg-red-50 p-md rounded-lg">
                <div className="font-medium text-red-800 mb-sm">{market.outcomeNo}</div>
                <div className="text-2xl font-bold text-red-600">
                  ${market.priceNo.toFixed(2)}
                </div>
                <div className="text-sm text-red-600">
                  {(market.priceNo * 100).toFixed(0)}% chance
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm text-muted">
                Volume: ${market.totalVolume.toLocaleString()}
              </div>
              {market.status === 'open' && (
                <button 
                  onClick={() => setSelectedMarket(market)}
                  className="btn btn-primary"
                >
                  Participate
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {showCreateModal && (
        <CreateMarketModal onClose={() => setShowCreateModal(false)} />
      )}

      {selectedMarket && (
        <ParticipateModal 
          market={selectedMarket}
          onClose={() => setSelectedMarket(null)}
        />
      )}
    </div>
  );
};

export default PredictionMarkets;