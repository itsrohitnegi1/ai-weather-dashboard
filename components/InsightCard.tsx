
import React from 'react';
import { Loader } from './Loader';

interface InsightCardProps {
  insight: string | null;
  isLoading: boolean;
  error: string | null;
}

export const InsightCard: React.FC<InsightCardProps> = ({ insight, isLoading, error }) => {
  const content = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center space-y-2">
          <Loader />
          <p className="text-sm text-gray-500 dark:text-gray-400">Generating smart tip...</p>
        </div>
      );
    }
    if (error) {
        return (
             <div className="flex flex-col items-center justify-center text-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-red-400 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-center text-red-600 dark:text-red-400 text-sm">
                    {error}
                </p>
            </div>
        );
    }
    if (insight) {
      return (
        <p className="text-center text-gray-700 dark:text-gray-300">
          {insight}
        </p>
      );
    }
    return null;
  };

  return (
    <div className="w-full max-w-md bg-blue-50 dark:bg-gray-800/50 border border-blue-200 dark:border-gray-700 rounded-2xl shadow-md p-6 mt-6">
      <div className="flex items-center justify-center space-x-3 mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
        <h3 className="text-lg font-bold text-blue-800 dark:text-blue-300">Assistant Tip</h3>
      </div>
      <div className="min-h-[60px] flex items-center justify-center">
        {content()}
      </div>
    </div>
  );
};
