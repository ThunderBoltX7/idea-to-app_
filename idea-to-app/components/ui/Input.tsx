import React, { ReactNode } from 'react'; // Import ReactNode
import { InputProps as BaseInputProps } from '../../types';

// Extend the base InputProps to include an optional icon
interface InputProps extends BaseInputProps {
  icon?: ReactNode; // Add icon prop
}

const Input: React.FC<InputProps> = ({ label, error, className = '', icon, ...props }) => { // Destructure icon prop
  return (
    <div className="mb-4">
      {label && (
        <label htmlFor={props.id || props.name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
          {label}
        </label>
      )}
      <div className="relative"> {/* Add a relative container for the icon */}
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            {icon}
          </div>
        )}
        <input
          className={`block w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm placeholder-gray-400
          focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm
          bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100
          ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : ''}
          ${icon ? 'pl-10' : ''} {/* Add left padding if icon is present */}
          ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
};

export default Input;