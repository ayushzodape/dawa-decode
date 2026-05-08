"use client";

import { cn } from "@/lib/utils";

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="w-full max-w-lg mx-auto text-center space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-center">
        <div className="w-20 h-20 rounded-full bg-red-50 dark:bg-red-950/30 flex items-center justify-center">
          <span className="text-4xl">😕</span>
        </div>
      </div>
      <div className="space-y-2">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-50">
          Couldn&apos;t Read Prescription
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 max-w-sm mx-auto">
          {message}
        </p>
      </div>
      <div className="space-y-3">
        <button
          onClick={onRetry}
          className={cn(
            "w-full py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-200",
            "bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700",
            "text-white shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40",
            "active:scale-[0.98]"
          )}
          id="btn-retry"
        >
          📷 Try Again
        </button>
        <div className="text-xs text-gray-400 dark:text-gray-500 space-y-1">
          <p>💡 Tips for better results:</p>
          <ul className="space-y-0.5">
            <li>• Use good lighting — avoid shadows</li>
            <li>• Hold the camera steady and close</li>
            <li>• Make sure the entire prescription is visible</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
