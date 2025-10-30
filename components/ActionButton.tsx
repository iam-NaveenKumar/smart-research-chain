
import React from 'react';
import { Loader } from './Loader';

interface ActionButtonProps {
  label: string;
  icon: React.ElementType;
  onClick: () => void;
  isLoading: boolean;
  disabled: boolean;
  className?: string;
}

export const ActionButton: React.FC<ActionButtonProps> = ({
  label,
  icon: Icon,
  onClick,
  isLoading,
  disabled,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex flex-col items-center justify-center p-2 h-20 bg-slate-800 border border-slate-700 rounded-md text-slate-300 hover:bg-slate-700 hover:text-white transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {isLoading ? (
        <Loader className="w-6 h-6" />
      ) : (
        <Icon className="w-6 h-6 mb-1" />
      )}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
};
