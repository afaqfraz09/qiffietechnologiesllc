import React from 'react';
import { ArrowLeft, Home, Compass } from 'lucide-react';
import { SEOHead } from '../components/common/SEOHead';

interface NotFoundPageProps {
  onNavigate: (path: string) => void;
}

export const NotFoundPage: React.FC<NotFoundPageProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-[#FAFAFC] pt-32 pb-24 text-slate-900 flex items-center justify-center">
      <SEOHead
        title="404 - Page Not Found | Qiffie Technologies"
        description="The requested resource could not be found."
      />

      <div className="max-w-md mx-auto px-4 text-center space-y-6">
        <div className="text-7xl sm:text-8xl font-black text-blue-600 font-mono tracking-tighter">
          404
        </div>

        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900">Route Terminated</h1>
          <p className="text-xs sm:text-sm text-slate-600">
            The endpoint or resource you requested does not exist on our edge routing cluster.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          <button
            onClick={() => onNavigate('/')}
            className="w-full sm:w-auto px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl text-xs transition-all flex items-center justify-center gap-2 cursor-pointer shadow-md shadow-blue-600/20"
          >
            <Home className="w-4 h-4" /> Return to Flagship
          </button>
          <button
            onClick={() => onNavigate('/services')}
            className="w-full sm:w-auto px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl text-xs border border-slate-200 hover:border-slate-300 transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-xs"
          >
            <Compass className="w-4 h-4" /> Explore Disciplines
          </button>
        </div>
      </div>
    </div>
  );
};
