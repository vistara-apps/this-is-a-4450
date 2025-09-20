import React from 'react';

const Skeleton = ({ className = '', variant = 'rectangular', animation = 'pulse' }) => {
  const baseClasses = 'bg-gray-700 rounded';
  
  const variantClasses = {
    rectangular: 'h-4',
    circular: 'rounded-full w-10 h-10',
    text: 'h-4 w-3/4',
    card: 'h-32 w-full',
    button: 'h-10 w-24'
  };

  const animationClasses = {
    pulse: 'animate-pulse',
    wave: 'animate-pulse',
    none: ''
  };

  return (
    <div 
      className={`${baseClasses} ${variantClasses[variant]} ${animationClasses[animation]} ${className}`}
    />
  );
};

// Skeleton components for specific use cases
export const SkeletonCard = ({ className = '' }) => (
  <div className={`bg-dark-surface rounded-lg p-6 animate-pulse ${className}`}>
    <div className="flex items-start justify-between mb-4">
      <div className="flex items-center space-x-3">
        <Skeleton variant="circular" className="w-4 h-4" />
        <Skeleton className="h-6 w-32" />
      </div>
      <Skeleton className="h-8 w-16" />
    </div>
    
    <div className="grid grid-cols-2 gap-4 mb-4">
      {[...Array(4)].map((_, i) => (
        <div key={i} className="space-y-2">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-16" />
            <Skeleton className="h-4 w-8" />
          </div>
          <Skeleton className="h-2 w-full" />
        </div>
      ))}
    </div>
    
    <Skeleton className="h-4 w-full mb-2" />
    <Skeleton className="h-4 w-2/3 mb-4" />
    <Skeleton className="h-10 w-full" />
  </div>
);

export const SkeletonTable = ({ rows = 5, className = '' }) => (
  <div className={`bg-dark-surface rounded-lg overflow-hidden animate-pulse ${className}`}>
    {/* Header */}
    <div className="bg-gray-800 px-6 py-4">
      <div className="grid grid-cols-7 gap-4">
        {[...Array(7)].map((_, i) => (
          <Skeleton key={i} className="h-4" />
        ))}
      </div>
    </div>
    
    {/* Rows */}
    <div className="divide-y divide-gray-700">
      {[...Array(rows)].map((_, i) => (
        <div key={i} className="px-6 py-4">
          <div className="grid grid-cols-7 gap-4 items-center">
            <div className="flex items-center space-x-3">
              <Skeleton variant="circular" className="w-3 h-3" />
              <Skeleton className="h-4 w-24" />
            </div>
            <Skeleton className="h-6 w-12" />
            <div className="flex items-center space-x-2">
              <Skeleton className="h-2 flex-1" />
              <Skeleton className="h-4 w-8" />
            </div>
            <div className="flex items-center space-x-2">
              <Skeleton className="h-2 flex-1" />
              <Skeleton className="h-4 w-8" />
            </div>
            <div className="flex items-center space-x-2">
              <Skeleton className="h-2 flex-1" />
              <Skeleton className="h-4 w-8" />
            </div>
            <div className="flex items-center space-x-2">
              <Skeleton className="h-2 flex-1" />
              <Skeleton className="h-4 w-8" />
            </div>
            <Skeleton className="h-8 w-16" />
          </div>
        </div>
      ))}
    </div>
  </div>
);

export const SkeletonPlaybook = ({ className = '' }) => (
  <div className={`space-y-6 animate-pulse ${className}`}>
    {/* Header */}
    <div className="bg-dark-surface rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <Skeleton variant="circular" className="w-8 h-8" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-800 rounded-lg p-4">
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>

    {/* Tabs */}
    <div className="bg-dark-surface rounded-lg overflow-hidden">
      <div className="border-b border-gray-700">
        <div className="flex space-x-0 overflow-x-auto p-4">
          {[...Array(5)].map((_, i) => (
            <Skeleton key={i} className="h-6 w-24 mr-6" />
          ))}
        </div>
      </div>
      
      <div className="p-6 space-y-6">
        {[...Array(3)].map((_, i) => (
          <div key={i}>
            <Skeleton className="h-6 w-32 mb-3" />
            <Skeleton className="h-4 w-full mb-2" />
            <Skeleton className="h-4 w-3/4" />
          </div>
        ))}
      </div>
    </div>
  </div>
);

export const SkeletonContent = ({ className = '' }) => (
  <div className={`space-y-6 animate-pulse ${className}`}>
    {/* Header */}
    <div className="bg-dark-surface rounded-lg p-6">
      <div className="flex items-center space-x-3 mb-4">
        <Skeleton variant="circular" className="w-8 h-8" />
        <div className="space-y-2">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-32" />
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[...Array(4)].map((_, i) => (
          <div key={i} className="bg-gray-800 rounded-lg p-4">
            <Skeleton className="h-8 w-16 mb-2" />
            <Skeleton className="h-4 w-24" />
          </div>
        ))}
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Sidebar */}
      <div className="bg-dark-surface rounded-lg">
        <div className="p-4 border-b border-gray-700">
          <Skeleton className="h-6 w-32" />
        </div>
        <div className="divide-y divide-gray-700">
          {[...Array(10)].map((_, i) => (
            <div key={i} className="p-4">
              <Skeleton className="h-5 w-full mb-2" />
              <div className="flex items-center space-x-4 text-sm">
                <Skeleton className="h-4 w-16" />
                <Skeleton className="h-4 w-20" />
              </div>
              <Skeleton className="h-6 w-16 mt-2" />
            </div>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="lg:col-span-2 bg-dark-surface rounded-lg">
        <div className="p-6 border-b border-gray-700">
          <Skeleton className="h-6 w-64 mb-2" />
          <Skeleton className="h-4 w-full mb-4" />
          <div className="flex flex-wrap gap-4">
            {[...Array(4)].map((_, i) => (
              <Skeleton key={i} className="h-4 w-16" />
            ))}
          </div>
        </div>
        
        <div className="p-6 space-y-6">
          {[...Array(3)].map((_, i) => (
            <div key={i}>
              <Skeleton className="h-6 w-32 mb-3" />
              <div className="space-y-2">
                {[...Array(3)].map((_, j) => (
                  <Skeleton key={j} className="h-4 w-full" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

export default Skeleton;