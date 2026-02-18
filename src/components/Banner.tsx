import React, { useState } from 'react';
import { X, Star } from 'lucide-react';

export const Banner: React.FC = () => {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="bg-gradient-to-r from-blue-50 to-blue-100 border-b border-blue-200">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-accent text-white p-2 rounded-lg">
              <Star className="h-5 w-5" fill="currentColor" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">
                Sign in for a more personalized experience
              </h3>
              <p className="text-sm text-gray-600">
                Save your favorite locations and get personalized weather alerts
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="px-6 py-2 bg-accent hover:bg-accent/90 text-white rounded-lg font-medium transition-colors">
              Sign In Now
            </button>
            <button
              onClick={() => setVisible(false)}
              className="p-2 hover:bg-gray-200 rounded-lg transition-colors"
              aria-label="Close banner"
            >
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
