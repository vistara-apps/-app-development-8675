import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { TrendingUp } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-surface shadow-card">
      <div className="container py-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-sm">
            <TrendingUp size={32} className="text-primary" />
            <div>
              <h1 className="text-2xl font-semibold">AlphaPulse</h1>
              <p className="text-sm text-muted">Token-Gated Trading Hub</p>
            </div>
          </div>
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;