import React, { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import Header from './components/Header';
import AnalystFeed from './components/AnalystFeed';
import PnLTracker from './components/PnLTracker';
import PredictionMarkets from './components/PredictionMarkets';
import TokenGate from './components/TokenGate';
import { TrendingUp, BarChart3, Target } from 'lucide-react';

function App() {
  const { isConnected } = useAccount();
  const [activeTab, setActiveTab] = useState('feed');
  const [hasTokenAccess, setHasTokenAccess] = useState(false);

  if (!isConnected) {
    return (
      <div className="min-h-screen bg-bg">
        <Header />
        <div className="container py-xl">
          <div className="text-center max-w-2xl mx-auto">
            <h1 className="text-5xl font-bold mb-md">Welcome to AlphaPulse</h1>
            <p className="text-xl text-muted mb-xl leading-relaxed">
              Your Token-Gated Hub for Exclusive Trading Alpha and Predictive Markets
            </p>
            <div className="card max-w-md mx-auto">
              <h2 className="text-2xl font-semibold mb-md">Connect Your Wallet</h2>
              <p className="text-muted mb-lg">Connect your wallet to access exclusive trading insights and prediction markets.</p>
              <ConnectButton />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!hasTokenAccess) {
    return (
      <div className="min-h-screen bg-bg">
        <Header />
        <TokenGate onAccessGranted={() => setHasTokenAccess(true)} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg">
      <Header />
      
      <div className="container py-lg">
        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-sm mb-xl">
          <button
            onClick={() => setActiveTab('feed')}
            className={`btn flex items-center gap-sm ${
              activeTab === 'feed' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            <TrendingUp size={20} />
            Analyst Feed
          </button>
          <button
            onClick={() => setActiveTab('pnl')}
            className={`btn flex items-center gap-sm ${
              activeTab === 'pnl' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            <BarChart3 size={20} />
            Performance
          </button>
          <button
            onClick={() => setActiveTab('markets')}
            className={`btn flex items-center gap-sm ${
              activeTab === 'markets' ? 'btn-primary' : 'btn-outline'
            }`}
          >
            <Target size={20} />
            Prediction Markets
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'feed' && <AnalystFeed />}
        {activeTab === 'pnl' && <PnLTracker />}
        {activeTab === 'markets' && <PredictionMarkets />}
      </div>
    </div>
  );
}

export default App;