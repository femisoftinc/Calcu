import React from 'react';

interface CalculatorDisplayProps {
  value: string;
}

const CalculatorDisplay: React.FC<CalculatorDisplayProps> = ({ value }) => {
  const displayValue = value || '0';
  const textSizeClass = displayValue.length > 9 ? 'text-4xl' : displayValue.length > 6 ? 'text-5xl' : 'text-6xl';

  return (
    <div className="bg-gray-800 text-white w-full rounded-t-2xl p-6 text-right overflow-hidden break-words">
      <div 
        className={`font-sans font-light ${textSizeClass} transition-all duration-200`}
        style={{ minHeight: '64px' }}
      >
        {displayValue}
      </div>
    </div>
  );
};

export default CalculatorDisplay;
