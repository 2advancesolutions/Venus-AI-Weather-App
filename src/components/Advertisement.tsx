import React from 'react';
import { ExternalLink } from 'lucide-react';

export const Advertisement: React.FC = () => {
  return (
    <aside className="w-80 bg-accent text-white p-8 rounded-lg shadow-lg flex flex-col items-center justify-center text-center h-96">
      <div className="space-y-6">
        <div className="space-y-2">
          <h2 className="text-4xl font-bold uppercase tracking-wide">
            This Changes Everything
          </h2>
          <p className="text-blue-100 text-sm">
            Experience weather like never before with our premium features
          </p>
        </div>
        
        <div className="space-y-4">
          <ul className="text-left space-y-2 text-sm text-blue-50">
            <li className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Ad-free experience</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Extended 15-day forecast</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Severe weather alerts</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="text-xl">✓</span>
              <span>Minute-by-minute precipitation</span>
            </li>
          </ul>
        </div>

        <button className="w-full bg-white text-accent hover:bg-blue-50 font-semibold py-3 px-6 rounded-lg flex items-center justify-center gap-2 transition-colors">
          <span>LEARN MORE</span>
          <ExternalLink className="h-4 w-4" />
        </button>
      </div>
    </aside>
  );
};
