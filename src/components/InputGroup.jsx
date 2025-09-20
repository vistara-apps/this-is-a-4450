import React from 'react';

const InputGroup = ({ label, icon: Icon, placeholder, value, onChange, type = 'text', id, required = false }) => {
  const inputId = id || `input-${label.toLowerCase().replace(/\s+/g, '-')}`;
  
  return (
    <div className="space-y-2">
      <label 
        htmlFor={inputId}
        className="block text-sm font-medium text-dark-text-primary"
      >
        {label}
        {required && <span className="text-red-400 ml-1" aria-label="required">*</span>}
      </label>
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none" aria-hidden="true">
          <Icon className="h-5 w-5 text-dark-text-secondary" />
        </div>
        <input
          id={inputId}
          type={type}
          className="block w-full pl-10 pr-3 py-2 border border-gray-600 rounded-md bg-gray-800 text-dark-text-primary placeholder-dark-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          required={required}
          aria-describedby={placeholder ? `${inputId}-description` : undefined}
        />
        {placeholder && (
          <div id={`${inputId}-description`} className="sr-only">
            {placeholder}
          </div>
        )}
      </div>
    </div>
  );
};

export default InputGroup;