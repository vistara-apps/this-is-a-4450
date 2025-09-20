import React from 'react';
import { TrendingUp, Users, Star, Globe, Target } from 'lucide-react';

const ScoreBar = ({ score, maxScore = 10, color = 'bg-blue-500', className = '' }) => {
  const percentage = (score / maxScore) * 100;
  
  return (
    <div className={`w-full bg-gray-700 rounded-full h-2 ${className}`}>
      <div 
        className={`${color} h-2 rounded-full transition-all duration-500 ease-out`}
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

const ScoreCard = ({ icon: Icon, label, score, color, description }) => (
  <div className="bg-gray-800 rounded-lg p-4 hover:bg-gray-750 transition-colors">
    <div className="flex items-center justify-between mb-2">
      <div className="flex items-center space-x-2">
        <Icon className={`w-4 h-4 ${color.replace('bg-', 'text-')}`} />
        <span className="text-sm font-medium text-dark-text-secondary">{label}</span>
      </div>
      <span className="text-lg font-bold text-dark-text-primary">{score}/10</span>
    </div>
    <ScoreBar score={score} color={color} className="mb-2" />
    <p className="text-xs text-dark-text-secondary">{description}</p>
  </div>
);

const OpportunityBadge = ({ score }) => {
  let badgeConfig;
  
  if (score >= 8) {
    badgeConfig = {
      color: 'bg-green-500 text-green-100',
      label: 'High Opportunity',
      icon: '🚀'
    };
  } else if (score >= 6) {
    badgeConfig = {
      color: 'bg-yellow-500 text-yellow-900',
      label: 'Medium Opportunity', 
      icon: '⚡'
    };
  } else {
    badgeConfig = {
      color: 'bg-red-500 text-red-100',
      label: 'Low Opportunity',
      icon: '⚠️'
    };
  }

  return (
    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${badgeConfig.color}`}>
      <span className="mr-1">{badgeConfig.icon}</span>
      {badgeConfig.label}
    </span>
  );
};

const RadialProgress = ({ score, maxScore = 10, size = 80, strokeWidth = 6 }) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const percentage = (score / maxScore) * 100;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  const getColor = (score) => {
    if (score >= 8) return '#10b981'; // green-500
    if (score >= 6) return '#f59e0b'; // yellow-500
    return '#ef4444'; // red-500
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#374151"
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={getColor(score)}
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          strokeLinecap="round"
          className="transition-all duration-500 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-lg font-bold text-dark-text-primary">
          {score}
        </span>
      </div>
    </div>
  );
};

export const NicheScoreCard = ({ niche, onSelect, variant = 'detailed' }) => {
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onSelect();
    }
  };
  const scoreConfigs = [
    {
      icon: TrendingUp,
      label: 'Demand',
      score: niche.demandScore,
      color: 'bg-blue-500',
      description: 'Market demand and customer interest'
    },
    {
      icon: Users,
      label: 'Competition',
      score: niche.competitionScore,
      color: 'bg-purple-500',
      description: 'Competitive landscape density'
    },
    {
      icon: Star,
      label: 'Satisfaction',
      score: niche.satisfactionScore,
      color: 'bg-green-500',
      description: 'Current customer satisfaction levels'
    },
    {
      icon: Globe,
      label: 'Reachability',
      score: niche.reachabilityScore,
      color: 'bg-orange-500',
      description: 'Ease of market entry and reach'
    }
  ];

  if (variant === 'compact') {
    return (
      <div 
        className="bg-dark-surface rounded-lg p-4 hover:bg-gray-800/50 focus:bg-gray-800/50 focus:outline-none focus:ring-2 focus:ring-primary transition-all duration-200 cursor-pointer border border-transparent hover:border-gray-700 focus:border-primary" 
        onClick={onSelect}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`Explore ${niche.name} business niche with ${niche.overallScore}/10 opportunity score`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <RadialProgress score={niche.overallScore} size={40} strokeWidth={4} />
            <div>
              <h3 className="font-medium text-dark-text-primary">{niche.name}</h3>
              <OpportunityBadge score={niche.overallScore} />
            </div>
          </div>
          <Target className="w-5 h-5 text-dark-text-secondary" aria-hidden="true" />
        </div>
      </div>
    );
  }

  return (
    <div className="bg-dark-surface rounded-lg p-6 hover:bg-gray-800/50 transition-all duration-200 border border-transparent hover:border-gray-700 hover:shadow-lg">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-dark-text-primary mb-2">{niche.name}</h3>
          <OpportunityBadge score={niche.overallScore} />
        </div>
        <div className="text-center">
          <RadialProgress score={niche.overallScore} />
          <p className="text-xs text-dark-text-secondary mt-2">Overall Score</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {scoreConfigs.map((config, index) => (
          <ScoreCard key={index} {...config} />
        ))}
      </div>

      <div className="mb-6">
        <h4 className="text-sm font-medium text-dark-text-primary mb-2">Why this niche?</h4>
        <p className="text-sm text-dark-text-secondary leading-relaxed">{niche.rationale}</p>
      </div>

      <button
        onClick={onSelect}
        className="w-full bg-primary text-white py-3 px-4 rounded-md font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-dark-surface transition-colors flex items-center justify-center space-x-2 group"
        aria-label={`Explore ${niche.name} business niche in detail`}
      >
        <span>Explore This Niche</span>
        <Target className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
      </button>
    </div>
  );
};

export const ScoreComparison = ({ niches }) => {
  const categories = [
    { key: 'demandScore', label: 'Demand', color: 'bg-blue-500' },
    { key: 'competitionScore', label: 'Competition', color: 'bg-purple-500' },
    { key: 'satisfactionScore', label: 'Satisfaction', color: 'bg-green-500' },
    { key: 'reachabilityScore', label: 'Reachability', color: 'bg-orange-500' }
  ];

  return (
    <div className="bg-dark-surface rounded-lg p-6">
      <h3 className="text-lg font-semibold text-dark-text-primary mb-4">Score Comparison</h3>
      <div className="space-y-4">
        {categories.map((category) => (
          <div key={category.key}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-dark-text-secondary">{category.label}</span>
              <span className="text-xs text-dark-text-secondary">Average: {(niches.reduce((acc, niche) => acc + niche[category.key], 0) / niches.length).toFixed(1)}</span>
            </div>
            <div className="space-y-1">
              {niches.slice(0, 5).map((niche, index) => (
                <div key={niche.nicheId} className="flex items-center space-x-3">
                  <span className="text-xs text-dark-text-secondary w-20 truncate">{niche.name}</span>
                  <div className="flex-1">
                    <ScoreBar score={niche[category.key]} color={category.color} />
                  </div>
                  <span className="text-xs text-dark-text-primary w-8">{niche[category.key]}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export { ScoreBar, ScoreCard, OpportunityBadge, RadialProgress };