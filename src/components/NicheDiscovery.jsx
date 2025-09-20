import React, { useState, useEffect } from 'react';
import { Search, MapPin, DollarSign, User, TrendingUp, Users, Star, Globe, ChevronRight, Loader2, Grid, List } from 'lucide-react';
import InputGroup from './InputGroup';
import NicheCard from './NicheCard';
import { NicheScoreCard, ScoreComparison } from './ScoreVisualization';
import { SkeletonCard, SkeletonTable } from './Skeleton';
import { useToastActions } from './Toast';
import { generateNicheScores } from '../services/nicheAnalyzer';

const NicheDiscovery = ({ onNicheSelect, userInputs, setUserInputs }) => {
  const [niches, setNiches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [analyzed, setAnalyzed] = useState(false);
  const [viewMode, setViewMode] = useState('cards'); // 'cards', 'table', 'comparison'
  const { showSuccessToast, showErrorToast } = useToastActions();

  const handleAnalyze = async () => {
    if (!userInputs.city || !userInputs.budget || !userInputs.skills) {
      showErrorToast('Please fill in all fields before analyzing niches');
      return;
    }

    setLoading(true);
    try {
      const nicheData = await generateNicheScores(userInputs);
      setNiches(nicheData);
      setAnalyzed(true);
      showSuccessToast(`Found ${nicheData.length} business opportunities in ${userInputs.city}!`);
    } catch (error) {
      console.error('Error analyzing niches:', error);
      showErrorToast('Failed to analyze niches. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Hero Section */}
      <div className="text-center space-y-6">
        <div className="space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-accent via-primary to-accent bg-clip-text text-transparent animate-slide-up">
            Discover Your Next Profitable Niche
          </h1>
          <div className="w-24 h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full animate-scale-up"></div>
        </div>
        <p className="text-xl text-dark-text-secondary max-w-3xl mx-auto leading-relaxed animate-fade-in">
          Get data-driven insights on underserved local business opportunities in your city. 
          Input your criteria and receive ranked niches with actionable playbooks.
        </p>
        
        {/* Stats or features */}
        <div className="flex justify-center items-center space-x-8 text-sm text-dark-text-secondary animate-slide-up">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-accent rounded-full animate-pulse"></div>
            <span>Data-driven analysis</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-primary rounded-full animate-pulse" style={{animationDelay: '0.5s'}}></div>
            <span>Actionable insights</span>
          </div>
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{animationDelay: '1s'}}></div>
            <span>Local opportunities</span>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <div className="bg-dark-surface rounded-lg p-6 md:p-8 shadow-card hover:shadow-xl transition-shadow duration-300 border border-gray-800 hover:border-gray-700 animate-scale-up">
        <h2 className="text-2xl font-semibold mb-6 flex items-center space-x-3">
          <span>Tell us about your situation</span>
          <div className="w-8 h-8 bg-gradient-to-br from-accent/20 to-primary/20 rounded-full flex items-center justify-center">
            <User className="w-4 h-4 text-accent" />
          </div>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <InputGroup
            label="Target City"
            icon={MapPin}
            placeholder="e.g., Austin, TX"
            value={userInputs.city}
            onChange={(value) => setUserInputs(prev => ({ ...prev, city: value }))}
            required
            id="target-city"
          />
          <InputGroup
            label="Budget Range"
            icon={DollarSign}
            placeholder="e.g., $10k-50k"
            value={userInputs.budget}
            onChange={(value) => setUserInputs(prev => ({ ...prev, budget: value }))}
            required
            id="budget-range"
          />
          <InputGroup
            label="Your Skills"
            icon={User}
            placeholder="e.g., marketing, web dev"
            value={userInputs.skills}
            onChange={(value) => setUserInputs(prev => ({ ...prev, skills: value }))}
            required
            id="user-skills"
          />
        </div>
        <div className="mt-6">
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="w-full md:w-auto bg-accent text-white px-8 py-3 rounded-md font-medium hover:bg-accent/90 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 focus:ring-offset-dark-bg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
            aria-describedby="analyze-button-description"
          >
            {loading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
                <span>Analyzing Niches...</span>
              </>
            ) : (
              <>
                <Search className="w-5 h-5" aria-hidden="true" />
                <span>Analyze Niches</span>
              </>
            )}
          </button>
          <div id="analyze-button-description" className="sr-only">
            Analyze business niches based on your city, budget, and skills
          </div>
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="space-y-6 animate-fade-in">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Loader2 className="w-5 h-5 animate-spin text-accent" />
              <h2 className="text-2xl font-semibold">Analyzing Niches...</h2>
            </div>
          </div>

          {/* Desktop Loading Table */}
          <div className="hidden lg:block">
            <SkeletonTable rows={10} />
          </div>

          {/* Mobile Loading Cards */}
          <div className="lg:hidden space-y-4">
            {[...Array(5)].map((_, index) => (
              <SkeletonCard key={index} />
            ))}
          </div>
        </div>
      )}

      {/* Results */}
      {analyzed && !loading && (
        <div className="space-y-6 animate-slide-up">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h2 className="text-2xl font-semibold">
                {niches.length} Business niches ranked by opportunity score
              </h2>
              <p className="text-dark-text-secondary mt-1">
                Analyzed for {userInputs.city} based on your criteria
              </p>
            </div>
            
            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2">
              <div className="flex items-center space-x-4 text-sm text-dark-text-secondary mr-6">
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2"></div>
                  High
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full mr-2"></div>
                  Medium
                </span>
                <span className="flex items-center">
                  <div className="w-3 h-3 bg-red-500 rounded-full mr-2"></div>
                  Low
                </span>
              </div>
              
              <div className="flex bg-gray-800 rounded-lg p-1" role="tablist" aria-label="View mode selection">
                <button
                  onClick={() => setViewMode('cards')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-800 ${
                    viewMode === 'cards' 
                      ? 'bg-primary text-white' 
                      : 'text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                  role="tab"
                  aria-selected={viewMode === 'cards'}
                  aria-controls="results-content"
                >
                  <Grid className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Cards</span>
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-800 ${
                    viewMode === 'table' 
                      ? 'bg-primary text-white' 
                      : 'text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                  role="tab"
                  aria-selected={viewMode === 'table'}
                  aria-controls="results-content"
                >
                  <List className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Table</span>
                </button>
                <button
                  onClick={() => setViewMode('comparison')}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-gray-800 ${
                    viewMode === 'comparison' 
                      ? 'bg-primary text-white' 
                      : 'text-dark-text-secondary hover:text-dark-text-primary'
                  }`}
                  role="tab"
                  aria-selected={viewMode === 'comparison'}
                  aria-controls="results-content"
                >
                  <TrendingUp className="w-4 h-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Compare</span>
                </button>
              </div>
            </div>
          </div>

          {/* Results Content */}
          <div id="results-content" role="tabpanel" aria-label={`${viewMode} view of business niches`}>
            {/* Cards View */}
            {viewMode === 'cards' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {niches.map((niche, index) => (
                <NicheScoreCard
                  key={niche.nicheId}
                  niche={niche}
                  onSelect={() => onNicheSelect(niche)}
                  variant="detailed"
                />
              ))}
            </div>
          )}

          {/* Table View */}
          {viewMode === 'table' && (
            <>
              {/* Desktop Table */}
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

              {/* Mobile Compact Cards for Table View */}
              <div className="lg:hidden space-y-3">
                {niches.map((niche, index) => (
                  <NicheScoreCard
                    key={niche.nicheId}
                    niche={niche}
                    onSelect={() => onNicheSelect(niche)}
                    variant="compact"
                  />
                ))}
              </div>
            </>
          )}

          {/* Comparison View */}
          {viewMode === 'comparison' && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2 space-y-4">
                {niches.slice(0, 6).map((niche, index) => (
                  <NicheScoreCard
                    key={niche.nicheId}
                    niche={niche}
                    onSelect={() => onNicheSelect(niche)}
                    variant="compact"
                  />
                ))}
              </div>
              <div>
                <ScoreComparison niches={niches} />
              </div>
            </div>
          )}
          </div>
        </div>
      )}
    </div>
  );
};

export default NicheDiscovery;