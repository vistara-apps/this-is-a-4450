import React from 'react';
import { ChevronRight, TrendingUp, Users, Star, Globe } from 'lucide-react';

const NicheCard = ({ niche, onSelect, variant = 'detailed' }) => {
  const getScoreColor = (score) => {
    if (score >= 8) return 'text-green-400';
    if (score >= 6) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getOpportunityColor = (score) => {
    if (score >= 8) return 'bg-green-500';
    if (score >= 6) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (variant === 'compact') {
    return (
      <div className="bg-dark-surface rounded-lg p-4 hover:bg-gray-800/50 transition-colors cursor-pointer" onClick={onSelect}>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-3 h-3 rounded-full ${getOpportunityColor(niche.overallScore)}`}></div>
            <span className="font-medium">{niche.name}</span>
          </div>
          <div className="flex items-center space-x-2">
            <span className={`text-lg font-bold ${getScoreColor(niche.overallScore)}`}>
              {niche.overallScore}/10
            </span>
            <ChevronRight className="w-4 h-4 text-dark-text-secondary" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-lg p-6 hover:bg-gray-800/50 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-3">
          <div className={`w-4 h-4 rounded-full ${getOpportunityColor(niche.overallScore)}`}></div>
          <h3 className="text-lg font-semibold">{niche.name}</h3>
        </div>
        <span className={`text-2xl font-bold ${getScoreColor(niche.overallScore)}`}>
          {niche.overallScore}/10
        </span>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-dark-text-secondary flex items-center">
              <TrendingUp className="w-4 h-4 mr-1" />
              Demand
            </span>
            <span className="text-sm font-medium">{niche.demandScore}/10</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${niche.demandScore * 10}%` }}
            ></div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-dark-text-secondary flex items-center">
              <Users className="w-4 h-4 mr-1" />
              Competition
            </span>
            <span className="text-sm font-medium">{niche.competitionScore}/10</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-purple-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${niche.competitionScore * 10}%` }}
            ></div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-dark-text-secondary flex items-center">
              <Star className="w-4 h-4 mr-1" />
              Satisfaction
            </span>
            <span className="text-sm font-medium">{niche.satisfactionScore}/10</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-green-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${niche.satisfactionScore * 10}%` }}
            ></div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-dark-text-secondary flex items-center">
              <Globe className="w-4 h-4 mr-1" />
              Reachability
            </span>
            <span className="text-sm font-medium">{niche.reachabilityScore}/10</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2">
            <div 
              className="bg-orange-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${niche.reachabilityScore * 10}%` }}
            ></div>
          </div>
        </div>
      </div>

      <p className="text-sm text-dark-text-secondary mb-4">{niche.rationale}</p>

      <button
        onClick={onSelect}
        className="w-full bg-primary text-white py-2 px-4 rounded-md font-medium hover:bg-primary/90 transition-colors flex items-center justify-center space-x-2"
      >
        <span>Explore This Niche</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default NicheCard;