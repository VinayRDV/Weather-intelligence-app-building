import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse space-y-6 max-w-7xl mx-auto px-4 py-8">
      {/* Current Weather Card Skeleton */}
      <div className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-8 space-y-6 shadow-xl">
        <div className="flex justify-between items-center">
          <div className="h-7 bg-slate-200/80 rounded-full w-48" />
          <div className="h-7 bg-slate-200/80 rounded-full w-24" />
        </div>

        <div className="flex flex-col md:flex-row justify-between gap-6">
          <div className="space-y-3">
            <div className="h-20 bg-slate-200/80 rounded-3xl w-56" />
            <div className="h-5 bg-slate-200/80 rounded-xl w-36" />
          </div>

          <div className="grid grid-cols-3 gap-3 w-full md:w-96">
            <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
            <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
            <div className="h-24 bg-slate-100 rounded-2xl border border-slate-200" />
          </div>
        </div>
      </div>

      {/* Smart Recommendations Skeleton */}
      <div className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-6 space-y-4 shadow-xl">
        <div className="h-7 bg-slate-200/80 rounded-full w-64" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200" />
          <div className="h-44 bg-slate-100 rounded-2xl border border-slate-200" />
        </div>
      </div>

      {/* 7-Day Forecast Skeleton */}
      <div className="bg-white/85 backdrop-blur-2xl border border-sky-100 rounded-[36px] p-6 space-y-4 shadow-xl">
        <div className="h-7 bg-slate-200/80 rounded-full w-48" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="h-52 bg-slate-100 rounded-3xl border border-slate-200" />
          ))}
        </div>
      </div>
    </div>
  );
};
