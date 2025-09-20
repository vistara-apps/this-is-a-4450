import React, { useState, useEffect } from 'react';
import { Book, Target, Users, DollarSign, Calendar, CheckCircle, Loader2 } from 'lucide-react';
import { SkeletonPlaybook } from './Skeleton';
import { generatePlaybook } from '../services/playbookGenerator';

const PlaybookGenerator = ({ niche, userInputs }) => {
  const [playbook, setPlaybook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    const loadPlaybook = async () => {
      setLoading(true);
      try {
        const playbookData = await generatePlaybook(niche, userInputs);
        setPlaybook(playbookData);
      } catch (error) {
        console.error('Error generating playbook:', error);
      } finally {
        setLoading(false);
      }
    };

    loadPlaybook();
  }, [niche, userInputs]);

  if (loading) {
    return (
      <div className="space-y-4 animate-fade-in">
        <div className="flex items-center space-x-2 mb-6">
          <Loader2 className="w-5 h-5 animate-spin text-accent" />
          <h2 className="text-xl font-semibold">Generating your personalized playbook...</h2>
        </div>
        <SkeletonPlaybook />
      </div>
    );
  }

  if (!playbook) {
    return (
      <div className="text-center py-20">
        <p className="text-dark-text-secondary">Failed to generate playbook. Please try again.</p>
      </div>
    );
  }

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Book },
    { id: 'business-model', label: 'Business Model', icon: Target },
    { id: 'go-to-market', label: 'Go-to-Market', icon: Users },
    { id: 'financials', label: 'Financials', icon: DollarSign },
    { id: 'timeline', label: 'Timeline', icon: Calendar },
  ];

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-dark-surface rounded-lg p-6">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-8 h-8 bg-accent rounded-md flex items-center justify-center">
            <Book className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold">{niche.name} Business Playbook</h1>
            <p className="text-dark-text-secondary">Tailored strategy for {userInputs.city}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-accent">{niche.overallScore}/10</div>
            <div className="text-sm text-dark-text-secondary">Opportunity Score</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-green-400">${playbook.projectedRevenue}</div>
            <div className="text-sm text-dark-text-secondary">Projected Year 1 Revenue</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-blue-400">{playbook.timeToLaunch}</div>
            <div className="text-sm text-dark-text-secondary">Time to Launch</div>
          </div>
          <div className="bg-gray-800 rounded-lg p-4">
            <div className="text-2xl font-bold text-purple-400">{playbook.startupCost}</div>
            <div className="text-sm text-dark-text-secondary">Startup Cost</div>
          </div>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="bg-dark-surface rounded-lg overflow-hidden">
        <div className="border-b border-gray-700">
          <nav className="flex space-x-0 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center space-x-2 px-6 py-4 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'border-accent text-accent bg-gray-800/50'
                      : 'border-transparent text-dark-text-secondary hover:text-dark-text-primary hover:bg-gray-800/30'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Market Opportunity</h3>
                <p className="text-dark-text-secondary leading-relaxed">{playbook.marketOpportunity}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Why This Niche?</h3>
                <p className="text-dark-text-secondary leading-relaxed">{playbook.whyThisNiche}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Success Factors</h3>
                <ul className="space-y-2">
                  {playbook.successFactors.map((factor, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <CheckCircle className="w-5 h-5 text-accent mt-0.5 flex-shrink-0" />
                      <span className="text-dark-text-secondary">{factor}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {activeTab === 'business-model' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Business Model</h3>
                <p className="text-dark-text-secondary leading-relaxed">{playbook.businessModel.description}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Revenue Streams</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {playbook.businessModel.revenueStreams.map((stream, index) => (
                    <div key={index} className="bg-gray-800 rounded-lg p-4">
                      <h4 className="font-medium mb-2">{stream.name}</h4>
                      <p className="text-sm text-dark-text-secondary mb-2">{stream.description}</p>
                      <p className="text-accent font-medium">{stream.potential}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'go-to-market' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Target Customers</h3>
                <p className="text-dark-text-secondary leading-relaxed">{playbook.goToMarket.targetCustomers}</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Marketing Channels</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {playbook.goToMarket.marketingChannels.map((channel, index) => (
                    <div key={index} className="bg-gray-800 rounded-lg p-4">
                      <h4 className="font-medium mb-2">{channel.name}</h4>
                      <p className="text-sm text-dark-text-secondary mb-2">{channel.strategy}</p>
                      <p className="text-sm text-accent">Cost: {channel.cost}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'financials' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Financial Projections</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Month 3</h4>
                    <p className="text-2xl font-bold text-green-400">{playbook.financials.month3}</p>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Month 6</h4>
                    <p className="text-2xl font-bold text-green-400">{playbook.financials.month6}</p>
                  </div>
                  <div className="bg-gray-800 rounded-lg p-4">
                    <h4 className="font-medium mb-2">Year 1</h4>
                    <p className="text-2xl font-bold text-green-400">{playbook.financials.year1}</p>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold mb-3">Key Metrics</h3>
                <div className="space-y-3">
                  {playbook.financials.keyMetrics.map((metric, index) => (
                    <div key={index} className="flex justify-between items-center py-2 border-b border-gray-700">
                      <span className="text-dark-text-secondary">{metric.name}</span>
                      <span className="font-medium">{metric.value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'timeline' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold mb-3">Launch Timeline</h3>
                <div className="space-y-4">
                  {playbook.timeline.map((phase, index) => (
                    <div key={index} className="flex items-start space-x-4">
                      <div className="w-8 h-8 bg-accent rounded-full flex items-center justify-center text-white text-sm font-medium">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{phase.phase}</h4>
                        <p className="text-sm text-dark-text-secondary mb-2">{phase.description}</p>
                        <p className="text-sm text-accent">{phase.duration}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PlaybookGenerator;