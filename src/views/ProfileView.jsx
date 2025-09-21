import React, { useState } from 'react';
import { useAccount } from 'wagmi';
import { Settings, Zap, TrendingUp, Copy, Check } from 'lucide-react';
import CreatorProfileCard from '../components/CreatorProfileCard';
import { mockCreators } from '../data/mockData';

const ProfileView = () => {
  const { address, isConnected } = useAccount();
  const [copied, setCopied] = useState(false);
  
  // Mock user profile data
  const userProfile = {
    ...mockCreators[0],
    totalTipsReceived: 0.23,
    totalTipsSent: 0.15,
    contentCount: 8
  };

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (!isConnected) {
    return (
      <div className="text-center py-12">
        <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mx-auto mb-4">
          <Zap className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-xl font-bold mb-2">Connect Your Wallet</h2>
        <p className="text-text/70">Connect your wallet to view your profile and start tipping creators</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Profile Header */}
      <CreatorProfileCard creator={userProfile} variant="detailed" />

      {/* Wallet Address */}
      <div className="card-surface p-4">
        <h3 className="font-semibold mb-3">Wallet Address</h3>
        <div className="flex items-center gap-2 p-3 bg-bg rounded-md">
          <code className="flex-1 text-sm text-text/80 truncate">
            {address}
          </code>
          <button
            onClick={copyAddress}
            className="p-2 hover:bg-surface rounded-md transition-colors"
          >
            {copied ? (
              <Check className="w-4 h-4 text-green-400" />
            ) : (
              <Copy className="w-4 h-4 text-text/70" />
            )}
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card-surface p-4 text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-lg mx-auto mb-3">
            <TrendingUp className="w-5 h-5 text-primary" />
          </div>
          <h4 className="font-semibold text-lg">{userProfile.totalTipsReceived} ETH</h4>
          <p className="text-text/70 text-sm">Tips Received</p>
        </div>

        <div className="card-surface p-4 text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-accent/10 rounded-lg mx-auto mb-3">
            <Zap className="w-5 h-5 text-accent" />
          </div>
          <h4 className="font-semibold text-lg">{userProfile.totalTipsSent} ETH</h4>
          <p className="text-text/70 text-sm">Tips Sent</p>
        </div>

        <div className="card-surface p-4 text-center">
          <div className="flex items-center justify-center w-10 h-10 bg-surface rounded-lg mx-auto mb-3">
            <Settings className="w-5 h-5 text-text/70" />
          </div>
          <h4 className="font-semibold text-lg">{userProfile.contentCount}</h4>
          <p className="text-text/70 text-sm">Content Items</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card-surface p-6">
        <h3 className="font-semibold mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            { type: 'received', amount: '0.05', from: 'alice.eth', time: '2h ago' },
            { type: 'sent', amount: '0.01', to: 'bob.base', time: '5h ago' },
            { type: 'received', amount: '0.02', from: 'carol.crypto', time: '1d ago' }
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-bg rounded-md">
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  activity.type === 'received' ? 'bg-green-500/10' : 'bg-primary/10'
                }`}>
                  <Zap className={`w-4 h-4 ${
                    activity.type === 'received' ? 'text-green-400' : 'text-primary'
                  }`} />
                </div>
                <div>
                  <p className="text-sm font-medium">
                    {activity.type === 'received' ? 'Received tip' : 'Sent tip'}
                  </p>
                  <p className="text-xs text-text/70">
                    {activity.type === 'received' ? `from ${activity.from}` : `to ${activity.to}`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium">{activity.amount} ETH</p>
                <p className="text-xs text-text/70">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProfileView;