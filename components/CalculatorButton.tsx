import React from 'react';

interface CalculatorButtonProps {
  onClick: (label: string) => void;
  label: string;
  className?: string;
}

const CalculatorButton: React.FC<CalculatorButtonProps> = ({ onClick, label, className = '' }) => {
  return (
    <button
      onClick={() => onClick(label)}
      className={`
        text-3xl font-medium rounded-full 
        focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-orange-500
        transition-colors duration-150
        flex items-center justify-center 
        h-20 w-20 
        md:h-24 md:w-24
        ${className}
      `}
    >
      {label}
    </button>
  );
};

export default CalculatorButton;
