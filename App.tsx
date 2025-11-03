import React, { useState, useCallback } from 'react';
import CalculatorDisplay from './components/CalculatorDisplay';
import CalculatorButton from './components/CalculatorButton';
import { Operator } from './types';

const App: React.FC = () => {
  const [displayValue, setDisplayValue] = useState<string>('0');
  const [previousValue, setPreviousValue] = useState<number | null>(null);
  const [operator, setOperator] = useState<Operator | null>(null);
  const [waitingForOperand, setWaitingForOperand] = useState<boolean>(true);

  const calculate = (val1: number, val2: number, op: Operator): number => {
    switch (op) {
      case '+':
        return val1 + val2;
      case '-':
        return val1 - val2;
      case '*':
        return val1 * val2;
      case '/':
        return val1 / val2;
      default:
        return val2;
    }
  };

  const handleClear = useCallback(() => {
    setDisplayValue('0');
    setPreviousValue(null);
    setOperator(null);
    setWaitingForOperand(true);
  }, []);

  const handleNumberInput = useCallback((num: string) => {
    if (waitingForOperand) {
      setDisplayValue(num);
      setWaitingForOperand(false);
    } else {
      if (displayValue === '0') {
        setDisplayValue(num);
      } else {
        setDisplayValue(prev => prev.length < 12 ? prev + num : prev);
      }
    }
  }, [displayValue, waitingForOperand]);
  
  const handleDecimal = useCallback(() => {
    if (waitingForOperand) {
        setDisplayValue('0.');
        setWaitingForOperand(false);
    } else if (!displayValue.includes('.')) {
        setDisplayValue(displayValue + '.');
    }
  }, [displayValue, waitingForOperand]);

  const handleOperatorInput = useCallback((op: Operator) => {
    const inputValue = parseFloat(displayValue);

    if (previousValue !== null && operator) {
      if(waitingForOperand) {
          setOperator(op);
          return;
      }
      const result = calculate(previousValue, inputValue, operator);
      const resultStr = String(result);
      setDisplayValue(resultStr.substring(0, 12));
      setPreviousValue(result);
    } else {
      setPreviousValue(inputValue);
    }
    
    setWaitingForOperand(true);
    setOperator(op);
  }, [displayValue, operator, previousValue, waitingForOperand]);

  const handleEquals = useCallback(() => {
    const inputValue = parseFloat(displayValue);
    if (operator && previousValue !== null) {
      if (operator === '/' && inputValue === 0) {
        setDisplayValue('Error');
      } else {
        const result = calculate(previousValue, inputValue, operator);
        const resultStr = String(result);
        setDisplayValue(resultStr.substring(0, 12));
      }
      setPreviousValue(null);
      setOperator(null);
      setWaitingForOperand(true);
    }
  }, [displayValue, operator, previousValue]);

  const handleToggleSign = useCallback(() => {
    setDisplayValue(prev => String(parseFloat(prev) * -1));
  }, []);

  const handlePercentage = useCallback(() => {
    setDisplayValue(prev => String(parseFloat(prev) / 100));
  }, []);

  const handleButtonClick = (label: string) => {
    if (!isNaN(Number(label))) {
      handleNumberInput(label);
    } else {
      switch (label) {
        case 'C':
          handleClear();
          break;
        case '+/-':
          handleToggleSign();
          break;
        case '%':
          handlePercentage();
          break;
        case '/':
        case '*':
        case '-':
        case '+':
          handleOperatorInput(label as Operator);
          break;
        case '=':
          handleEquals();
          break;
        case '.':
          handleDecimal();
          break;
      }
    }
  };

  const buttonLayout = [
    { label: 'C', style: 'bg-gray-500 text-white hover:bg-gray-600' },
    { label: '+/-', style: 'bg-gray-500 text-white hover:bg-gray-600' },
    { label: '%', style: 'bg-gray-500 text-white hover:bg-gray-600' },
    { label: '/', style: 'bg-orange-500 text-white hover:bg-orange-600' },
    { label: '7', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '8', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '9', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '*', style: 'bg-orange-500 text-white hover:bg-orange-600' },
    { label: '4', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '5', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '6', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '-', style: 'bg-orange-500 text-white hover:bg-orange-600' },
    { label: '1', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '2', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '3', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '+', style: 'bg-orange-500 text-white hover:bg-orange-600' },
    { label: '0', style: 'bg-gray-700 text-white hover:bg-gray-600 col-span-2 w-auto md:w-auto h-20 md:h-24'},
    { label: '.', style: 'bg-gray-700 text-white hover:bg-gray-600' },
    { label: '=', style: 'bg-orange-500 text-white hover:bg-orange-600' },
  ];

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm mx-auto bg-gray-900 rounded-2xl shadow-2xl overflow-hidden">
        <CalculatorDisplay value={displayValue} />
        <div className="p-4">
          <div className="grid grid-cols-4 gap-3">
            {buttonLayout.map(({ label, style }) => (
              <CalculatorButton
                key={label}
                onClick={handleButtonClick}
                label={label}
                className={style}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
