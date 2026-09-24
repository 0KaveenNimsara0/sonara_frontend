import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="bg-[#101112] min-h-[calc(100vh-14rem)] flex items-center justify-center px-6 py-24 text-[#F1F0EA]">
      <div className="max-w-md text-center">
        
        <div className="w-16 h-16 rounded-full bg-[#1C1E20] border border-[#2E3236] flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8 text-[#D9F279] animate-pulse" />
        </div>

        <p className="text-xs font-mono uppercase tracking-[0.25em] text-[#D9F279] mb-3">
          Error 404 / Route Not Found
        </p>

        <h1 className="text-4xl md:text-5xl font-light uppercase tracking-tight text-[#F1F0EA] mb-4">
          Acoustic Void
        </h1>

        <p className="text-xs sm:text-sm text-[#ADB2B6] leading-relaxed mb-8">
          The requested path does not exist in the SONARA acoustic catalog or has been moved to a different frequency.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 bg-[#F1F0EA] hover:bg-[#D9F279] text-[#101112] text-xs uppercase tracking-widest font-semibold rounded transition-colors flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Sanctuary</span>
          </Link>
          <Link
            to="/collection"
            className="w-full sm:w-auto px-6 py-3 bg-[#1C1E20] hover:bg-[#2E3236] text-[#ADB2B6] hover:text-[#F1F0EA] text-xs uppercase tracking-widest border border-[#2E3236] rounded transition-colors"
          >
            View Collection
          </Link>
        </div>

      </div>
    </div>
  );
};
