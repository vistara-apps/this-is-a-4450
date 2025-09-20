import React, { useState, useEffect } from 'react';
import { Search, MapPin, DollarSign, User, TrendingUp, Users, Star, Globe, ChevronRight, Loader2 } from 'lucide-react';
import InputGroup from './InputGroup';
import NicheCard from './NicheCard';
import { generateNicheScores } from '../services/nicheAnalyzer';

const NicheDiscovery = ({ onNicheSelect, userInputs, setUserInputs }) => {
  const [niches, setNiches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);

  const handleAnalyze = async () => {
    if (!userInputs.city || !userInputs.budget || !userInputs.skills) {
      alert('Please fill in all fields');
      return;
    }

    setLoading(true);
    try {
      const nicheData = await generateNicheScores(userInputs);
      setNiches(nicheData);
      setAnalyzed(true);
    } catch (error) {
      console.error('Error analyzing niches:', error);
      alert('Error analyzing niches. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
          Discover Your Next Profitable Niche
        </h1>
        <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto">
          Get data-driven insights on underserved local business opportunities in your city. 
          Input your criteria and receive ranked niches with actionable playbooks.
        </p>
      </div>

      {/* Input Form */}
      <div className="bg-dark-surface rounded-lg p-6 md:p-8 shadow-card">
        <h2 className="text-2xl font-semibold mb-6">Tell us about your situation</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputGroup
            label="Target City"
            icon={MapPin}
            placeholder="e.g., Austin, TX"
            value={userInputs.city}
            onChange={(value) => setUserInputs(prev => ({ ...prev, city: value }))}
          />
          <InputGroup
            label="Budget Range"
            icon={DollarSign}
            placeholder="e.g., $10k-50k"
            value={userInputs.budget}
            onChange={(value) => setUserInputs(prev => ({ ...prev, budget: value }))}
          />
          <InputGroup
            label="Your Skills"
            icon={User}
            placeholder="e.g., marketing, web dev"
            value={userInputs.skills}
            onChange={(value) => setUserInputs(prev => ({ ...prev, skills: value }))}
          />
        </div>
        <div className="mt-6">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full md:w-auto bg-accent text-white px-8 py-3 rounded-md font-medium hover:bg-accent/90 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Analyzing Niches...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" />
                <span>Analyze Niches</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Results */}
      {analyzed && !loading && (
        <div className="space-y-6 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-semibold">
              20+ Business niches ranked by opportunity score
            </h2>
            <div className="flex items-center space-x-4 text-sm text-dark-text-secondary">
              <span className="flex items-center">
                <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                High opportunity
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                Medium opportunity
              </span>
              <span className="flex items-center">
                <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                Low opportunity
              </span>
            </div>
          </div>

          {/* Desktop Table View */}
          <div className="hidden lg:block bg-dark-surface rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-800">
                  <tr>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Business Niche
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Opportunity Score
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Demand
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Competition
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Satisfaction
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Reachability
                    </th>
                    <th className="px-6 py-4 text-left text-sm font-medium text-dark-text-secondary uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-700">
                  {niches.map((niche, index) => (
                    <tr key={niche.nicheId} className="hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className={`w-3 h-3 rounded-full mr-3 ${
                            niche.overallScore >= 8 ? 'bg-green-500' :
                            niche.overallScore >= 6 ? 'bg-yellow-500' : 'bg-red-500'
                          }`}></div>
                          <span className="font-medium">{niche.name}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className="text-2xl font-bold">{niche.overallScore}/10</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-blue-500 h-2 rounded-full"
                              style={{ width: `${niche.demandScore * 10}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{niche.demandScore}/10</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-purple-500 h-2 rounded-full"
                              style={{ width: `${niche.competitionScore * 10}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{niche.competitionScore}/10</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-green-500 h-2 rounded-full"
                              style={{ width: `${niche.satisfactionScore * 10}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{niche.satisfactionScore}/10</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center">
                          <div className="flex-1 bg-gray-700 rounded-full h-2 mr-2">
                            <div 
                              className="bg-orange-500 h-2 rounded-full"
                              style={{ width: `${niche.reachabilityScore * 10}%` }}
                            ></div>
                          </div>
                          <span className="text-sm font-medium">{niche.reachabilityScore}/10</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => onNicheSelect(niche)}
                          className="bg-primary text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-primary/90 transition-colors flex items-center space-x-1"
                        >
                          <span>Explore</span>
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Mobile Card View */}
          <div className="lg:hidden space-y-4">
            {niches.map((niche, index) => (
              <NicheCard
                key={niche.nicheId}
                niche={niche}
                onSelect={() => onNicheSelect(niche)}
                variant="detailed"
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default NicheDiscovery;