import React, { useState, useEffect, createContext, useContext } from 'react';
import { CheckCircle, AlertCircle, XCircle, Info, X } from 'lucide-react';

// Toast Context
const ToastContext = createContext();

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};

// Toast Provider Component
export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'info', duration = 5000) => {
    const id = Date.now() + Math.random();
    const toast = { id, message, type, duration };
    
    setToasts(prev => [...prev, toast]);

    if (duration > 0) {
      setTimeout(() => {
        removeToast(id);
      }, duration);
    }

    return id;
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(toast => toast.id !== id));
  };

  const success = (message, duration) => addToast(message, 'success', duration);
  const error = (message, duration) => addToast(message, 'error', duration);
  const warning = (message, duration) => addToast(message, 'warning', duration);
  const info = (message, duration) => addToast(message, 'info', duration);

  return (
    <ToastContext.Provider value={{ addToast, removeToast, success, error, warning, info }}>
      {children}
      <ToastContainer toasts={toasts} removeToast={removeToast} />
    </ToastContext.Provider>
  );
};

// Individual Toast Component
const Toast = ({ toast, onRemove }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    // Trigger entrance animation
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleRemove = () => {
    setIsExiting(true);
    setTimeout(() => onRemove(toast.id), 200);
  };

  const getToastStyles = () => {
    const baseStyles = 'flex items-center p-4 rounded-lg shadow-lg border transition-all duration-200 transform';
    const visibilityStyles = isVisible && !isExiting 
      ? 'translate-x-0 opacity-100' 
      : 'translate-x-full opacity-0';

    const typeStyles = {
      success: 'bg-green-900 border-green-700 text-green-100',
      error: 'bg-red-900 border-red-700 text-red-100',
      warning: 'bg-yellow-900 border-yellow-700 text-yellow-100',
      info: 'bg-blue-900 border-blue-700 text-blue-100'
    };

    return `${baseStyles} ${visibilityStyles} ${typeStyles[toast.type] || typeStyles.info}`;
  };

  const getIcon = () => {
    const iconProps = { className: 'w-5 h-5 mr-3 flex-shrink-0' };
    
    switch (toast.type) {
      case 'success':
        return <CheckCircle {...iconProps} className="w-5 h-5 mr-3 flex-shrink-0 text-green-400" />;
      case 'error':
        return <XCircle {...iconProps} className="w-5 h-5 mr-3 flex-shrink-0 text-red-400" />;
      case 'warning':
        return <AlertCircle {...iconProps} className="w-5 h-5 mr-3 flex-shrink-0 text-yellow-400" />;
      case 'info':
      default:
        return <Info {...iconProps} className="w-5 h-5 mr-3 flex-shrink-0 text-blue-400" />;
    }
  };

  return (
    <div className={getToastStyles()}>
      {getIcon()}
      <p className="flex-1 text-sm font-medium">{toast.message}</p>
      <button
        onClick={handleRemove}
        className="ml-3 p-1 rounded-md hover:bg-black hover:bg-opacity-20 transition-colors"
        aria-label="Close notification"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
};

// Toast Container Component
const ToastContainer = ({ toasts, removeToast }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-50 space-y-2 max-w-sm w-full">
      {toasts.map(toast => (
        <Toast key={toast.id} toast={toast} onRemove={removeToast} />
      ))}
    </div>
  );
};

// Custom hook for common toast patterns
export const useToastActions = () => {
  const toast = useToast();

  const showLoadingToast = (message = 'Loading...') => {
    return toast.info(message, 0); // 0 duration means it won't auto-dismiss
  };

  const showSuccessToast = (message = 'Success!') => {
    return toast.success(message);
  };

  const showErrorToast = (message = 'An error occurred') => {
    return toast.error(message, 7000); // Longer duration for errors
  };

  const updateToast = (id, message, type = 'success') => {
    toast.removeToast(id);
    return toast.addToast(message, type);
  };

  return {
    showLoadingToast,
    showSuccessToast,
    showErrorToast,
    updateToast,
    ...toast
  };
};

export default Toast;