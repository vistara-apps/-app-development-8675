import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Shield, Lock, CheckCircle } from 'lucide-react';

interface TokenGateProps {
  onAccessGranted: () => void;
}

const TokenGate: React.FC<TokenGateProps> = ({ onAccessGranted }) => {
  const { address } = useAccount();
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationMethod, setVerificationMethod] = useState<'token' | 'payment'>('token');
  const { createSession } = usePaymentContext();

  const simulateTokenVerification = async () => {
    setIsVerifying(true);
    // Simulate API call to check token holdings
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Simulate random verification result
    const hasTokens = Math.random() > 0.5;
    setIsVerifying(false);
    
    if (hasTokens) {
      onAccessGranted();
    } else {
      alert('Insufficient token holdings. Please use payment method to gain access.');
    }
  };

  const handlePaymentAccess = async () => {
    try {
      await createSession();
      onAccessGranted();
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  return (
    <div className="container py-xl">
      <div className="max-w-2xl mx-auto text-center">
        <div className="card">
          <Shield size={64} className="text-primary mx-auto mb-lg" />
          <h1 className="text-5xl font-bold mb-md">Access Required</h1>
          <p className="text-xl text-muted mb-xl leading-relaxed">
            AlphaPulse provides exclusive access to premium trading insights and prediction markets. 
            Verify your token holdings or make a payment to continue.
          </p>

          <div className="grid md:grid-cols-2 gap-lg">
            {/* Token Verification */}
            <div className={`p-lg border-2 rounded-lg cursor-pointer transition-colors ${
              verificationMethod === 'token' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 hover:border-gray-300'
            }`} onClick={() => setVerificationMethod('token')}>
              <CheckCircle size={32} className="text-accent mx-auto mb-md" />
              <h3 className="text-xl font-semibold mb-sm">Token Holder</h3>
              <p className="text-muted mb-lg">
                Verify your wallet holds the required tokens for automatic access.
              </p>
              {verificationMethod === 'token' && (
                <button 
                  onClick={simulateTokenVerification}
                  disabled={isVerifying}
                  className="btn btn-primary w-full"
                >
                  {isVerifying ? 'Verifying...' : 'Verify Token Holdings'}
                </button>
              )}
            </div>

            {/* Payment Access */}
            <div className={`p-lg border-2 rounded-lg cursor-pointer transition-colors ${
              verificationMethod === 'payment' 
                ? 'border-primary bg-primary/5' 
                : 'border-gray-200 hover:border-gray-300'
            }`} onClick={() => setVerificationMethod('payment')}>
              <Lock size={32} className="text-primary mx-auto mb-md" />
              <h3 className="text-xl font-semibold mb-sm">Pay for Access</h3>
              <p className="text-muted mb-lg">
                Make a one-time payment to gain immediate access to all features.
              </p>
              {verificationMethod === 'payment' && (
                <button 
                  onClick={handlePaymentAccess}
                  className="btn btn-secondary w-full"
                >
                  Pay $2 for Access
                </button>
              )}
            </div>
          </div>

          <div className="mt-xl p-lg bg-gray-50 rounded-lg">
            <h4 className="font-semibold mb-sm">What You'll Get Access To:</h4>
            <ul className="text-left text-muted space-y-1">
              <li>• Exclusive trading analysis from professional analysts</li>
              <li>• Direct trade execution with integrated wallet</li>
              <li>• Real-time PnL tracking and performance analytics</li>
              <li>• Community prediction markets with earning potential</li>
              <li>• Priority access to new trading opportunities</li>
            </ul>
          </div>

          <p className="text-sm text-muted mt-lg">
            Connected Wallet: {address?.slice(0, 6)}...{address?.slice(-4)}
          </p>
        </div>
      </div>
    </div>
  );
};

export default TokenGate;