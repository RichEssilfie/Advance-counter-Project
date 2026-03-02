
import React, { useState, useEffect, useRef } from 'react';

const STORAGE_KEY = 'advanced_counter_value';

export const AdvancedCounter: React.FC = () => {
  const [count, setCount] = useState<number>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? parseInt(saved, 10) : 0;
  });

  const [history, setHistory] = useState<number[]>([count]);
  const [step, setStep] = useState<number>(1);
  const [savedMessage, setSavedMessage] = useState<string>('');

  const saveTimeoutRef = useRef<number | null>(null);

  // History tracking
  useEffect(() => {
    setHistory(prev => [...prev, count]);
  }, [count]);

  // Auto-save with cleanup
  useEffect(() => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current);
    }

    saveTimeoutRef.current = window.setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, count.toString());
      setSavedMessage('Changes saved.');
    }, 500);

    return () => {
      if (saveTimeoutRef.current) {
        clearTimeout(saveTimeoutRef.current);
      }
    };
  }, [count]);

  // Clear save message
  useEffect(() => {
    if (!savedMessage) return;

    const timer = setTimeout(() => {
      setSavedMessage('');
    }, 1500);

    return () => clearTimeout(timer);
  }, [savedMessage]);

  // Keyboard listeners
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowUp') {
        setCount(prev => prev + step);
      }
      if (e.key === 'ArrowDown') {
        setCount(prev => prev - step);
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [step]);

  const handleIncrement = () => setCount(prev => prev + step);
  const handleDecrement = () => setCount(prev => prev - step);

  const handleReset = () => {
    setCount(0);
    setHistory([0]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white shadow-xl rounded-xl">
      <h2 className="text-2xl font-bold mb-4">Advanced Counter</h2>

      <p className="text-lg mb-2">Current Count: {count}</p>

      <div className="flex gap-2 mb-4">
        <button onClick={handleDecrement} className="px-4 py-2 bg-red-500 text-white rounded">
          Decrement
        </button>
        <button onClick={handleIncrement} className="px-4 py-2 bg-green-500 text-white rounded">
          Increment
        </button>
        <button onClick={handleReset} className="px-4 py-2 bg-gray-500 text-white rounded">
          Reset
        </button>
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium mb-1">Step Value:</label>
        <input
          type="number"
          value={step}
          onChange={(e) => setStep(parseInt(e.target.value) || 1)}
          className="w-full p-2 border rounded"
        />
      </div>

      {savedMessage && (
        <p className="text-green-600 text-sm mb-4">{savedMessage}</p>
      )}

      <div>
        <h3 className="font-semibold">Count History:</h3>
        <div className="max-h-32 overflow-y-auto text-sm mt-2 bg-gray-100 p-2 rounded">
          {history.join(', ')}
        </div>
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Use ArrowUp to increment and ArrowDown to decrement.
      </p>
    </div>
  );
};
