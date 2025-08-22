import React, { useState } from 'react';
import { TrendingUp, TrendingDown, ExternalLink, Play } from 'lucide-react';
import TradeExecutor from './TradeExecutor';

interface AnalysisPost {
  id: string;
  title: string;
  content: string;
  timestamp: Date;
  symbol: string;
  action: 'buy' | 'sell';
  targetPrice: number;
  confidence: number;
  analyst: string;
}

const AnalystFeed: React.FC = () => {
  const [selectedTrade, setSelectedTrade] = useState<AnalysisPost | null>(null);

  // Mock data for analyst feed
  const analysisData: AnalysisPost[] = [
    {
      id: '1',
      title: 'Ethereum Breakout Setup',
      content: 'ETH is showing strong bullish momentum after breaking above key resistance at $2,400. Technical indicators suggest continued upward movement with targets at $2,600-$2,800. Volume confirmation supports this breakout.',
      timestamp: new Date(Date.now() - 3600000),
      symbol: 'ETH',
      action: 'buy',
      targetPrice: 2650,
      confidence: 85,
      analyst: 'CryptoMax'
    },
    {
      id: '2',
      title: 'Bitcoin Correction Expected',
      content: 'BTC approaching major resistance around $45,000. RSI showing overbought conditions and bearish divergence forming. Expecting a healthy correction to $40,000 support level before next leg up.',
      timestamp: new Date(Date.now() - 7200000),
      symbol: 'BTC',
      action: 'sell',
      targetPrice: 40000,
      confidence: 75,
      analyst: 'BlockchainBull'
    },
    {
      id: '3',
      title: 'Solana Momentum Building',
      content: 'SOL consolidating nicely above $100 support. DeFi ecosystem growth and upcoming catalyst events suggest strong upside potential. Looking for breakout above $120 for continuation to $150.',
      timestamp: new Date(Date.now() - 10800000),
      symbol: 'SOL',
      action: 'buy',
      targetPrice: 135,
      confidence: 80,
      analyst: 'DeFiDeep'
    }
  ];

  return (
    <div className="space-y-lg">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold">Exclusive Analyst Feed</h2>
        <div className="flex items-center gap-sm text-accent">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
          <span className="text-sm font-medium">Live</span>
        </div>
      </div>

      <div className="grid gap-lg">
        {analysisData.map((post) => (
          <div key={post.id} className="card">
            <div className="flex items-start justify-between mb-md">
              <div className="flex items-center gap-sm">
                {post.action === 'buy' ? (
                  <TrendingUp className="text-accent" size={24} />
                ) : (
                  <TrendingDown className="text-red-500" size={24} />
                )}
                <div>
                  <h3 className="text-xl font-semibold">{post.title}</h3>
                  <p className="text-sm text-muted">
                    by {post.analyst} • {post.timestamp.toLocaleTimeString()}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold">{post.symbol}</div>
                <div className={`text-sm font-medium ${
                  post.action === 'buy' ? 'text-accent' : 'text-red-500'
                }`}>
                  {post.action.toUpperCase()}
                </div>
              </div>
            </div>

            <p className="text-muted mb-lg leading-relaxed">{post.content}</p>

            <div className="flex items-center justify-between border-t pt-md">
              <div className="flex gap-lg">
                <div>
                  <span className="text-sm text-muted">Target Price</span>
                  <div className="font-semibold">${post.targetPrice.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-sm text-muted">Confidence</span>
                  <div className="font-semibold">{post.confidence}%</div>
                </div>
              </div>
              
              <div className="flex gap-sm">
                <button className="btn btn-outline flex items-center gap-sm">
                  <ExternalLink size={16} />
                  Details
                </button>
                <button 
                  onClick={() => setSelectedTrade(post)}
                  className="btn btn-primary flex items-center gap-sm"
                >
                  <Play size={16} />
                  Execute Trade
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {selectedTrade && (
        <TradeExecutor
          analysis={selectedTrade}
          onClose={() => setSelectedTrade(null)}
        />
      )}
    </div>
  );
};

export default AnalystFeed;