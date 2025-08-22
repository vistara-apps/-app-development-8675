import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity } from 'lucide-react';

const PnLTracker: React.FC = () => {
  // Mock PnL data
  const performanceData = [
    { date: '2024-01-01', value: 1000, trades: 2 },
    { date: '2024-01-02', value: 1150, trades: 1 },
    { date: '2024-01-03', value: 1080, trades: 3 },
    { date: '2024-01-04', value: 1300, trades: 2 },
    { date: '2024-01-05', value: 1250, trades: 1 },
    { date: '2024-01-06', value: 1420, trades: 4 },
    { date: '2024-01-07', value: 1380, trades: 2 },
  ];

  const currentValue = performanceData[performanceData.length - 1].value;
  const initialValue = performanceData[0].value;
  const totalReturn = currentValue - initialValue;
  const returnPercentage = (totalReturn / initialValue) * 100;

  const monthlyReturns = [
    { month: 'Oct', returns: 12.5 },
    { month: 'Nov', returns: -3.2 },
    { month: 'Dec', returns: 18.7 },
    { month: 'Jan', returns: 38.0 },
  ];

  const recentTrades = [
    { id: '1', symbol: 'ETH', action: 'BUY', quantity: 2.5, price: 2450, pnl: 125, date: '2024-01-07' },
    { id: '2', symbol: 'BTC', action: 'SELL', quantity: 0.1, price: 43000, pnl: -50, date: '2024-01-06' },
    { id: '3', symbol: 'SOL', action: 'BUY', quantity: 10, price: 105, pnl: 200, date: '2024-01-05' },
    { id: '4', symbol: 'ETH', action: 'BUY', quantity: 1.2, price: 2380, pnl: 84, date: '2024-01-04' },
  ];

  return (
    <div className="space-y-lg">
      <h2 className="text-2xl font-semibold">Performance Tracker</h2>

      {/* Performance Overview */}
      <div className="grid md:grid-cols-4 gap-lg">
        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <DollarSign className="text-primary" size={20} />
            <span className="text-sm text-muted">Total Value</span>
          </div>
          <div className="text-2xl font-bold">${currentValue.toLocaleString()}</div>
        </div>

        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            {returnPercentage >= 0 ? (
              <TrendingUp className="text-accent" size={20} />
            ) : (
              <TrendingDown className="text-red-500" size={20} />
            )}
            <span className="text-sm text-muted">Total Return</span>
          </div>
          <div className={`text-2xl font-bold ${
            returnPercentage >= 0 ? 'text-accent' : 'text-red-500'
          }`}>
            {returnPercentage >= 0 ? '+' : ''}${totalReturn.toFixed(2)}
          </div>
          <div className={`text-sm ${
            returnPercentage >= 0 ? 'text-accent' : 'text-red-500'
          }`}>
            {returnPercentage >= 0 ? '+' : ''}{returnPercentage.toFixed(2)}%
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <Activity className="text-primary" size={20} />
            <span className="text-sm text-muted">Total Trades</span>
          </div>
          <div className="text-2xl font-bold">
            {performanceData.reduce((sum, day) => sum + day.trades, 0)}
          </div>
        </div>

        <div className="card">
          <div className="flex items-center gap-sm mb-sm">
            <TrendingUp className="text-accent" size={20} />
            <span className="text-sm text-muted">Win Rate</span>
          </div>
          <div className="text-2xl font-bold text-accent">75%</div>
        </div>
      </div>

      {/* Performance Chart */}
      <div className="card">
        <h3 className="text-xl font-semibold mb-lg">Portfolio Performance</h3>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => [`$${value}`, 'Portfolio Value']} />
              <Line 
                type="monotone" 
                dataKey="value" 
                stroke="hsl(220, 70%, 50%)" 
                strokeWidth={3}
                dot={{ fill: 'hsl(220, 70%, 50%)', strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-lg">
        {/* Monthly Returns */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-lg">Monthly Returns</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyReturns}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => [`${value}%`, 'Return']} />
                <Bar dataKey="returns" fill="hsl(140, 70%, 45%)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Trades */}
        <div className="card">
          <h3 className="text-xl font-semibold mb-lg">Recent Trades</h3>
          <div className="space-y-sm">
            {recentTrades.map((trade) => (
              <div key={trade.id} className="flex items-center justify-between p-sm bg-gray-50 rounded-lg">
                <div className="flex items-center gap-sm">
                  {trade.action === 'BUY' ? (
                    <TrendingUp className="text-accent" size={16} />
                  ) : (
                    <TrendingDown className="text-red-500" size={16} />
                  )}
                  <div>
                    <div className="font-medium">{trade.symbol}</div>
                    <div className="text-sm text-muted">
                      {trade.action} {trade.quantity} @ ${trade.price.toLocaleString()}
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`font-medium ${
                    trade.pnl >= 0 ? 'text-accent' : 'text-red-500'
                  }`}>
                    {trade.pnl >= 0 ? '+' : ''}${trade.pnl}
                  </div>
                  <div className="text-sm text-muted">{trade.date}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PnLTracker;