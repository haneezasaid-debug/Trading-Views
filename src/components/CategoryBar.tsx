import React, { useState } from 'react';
import { ChevronDown, SlidersHorizontal } from 'lucide-react';
import { CategoryFilter } from '../types';

interface CategoryBarProps {
  selectedCategory: CategoryFilter;
  setSelectedCategory: (cat: CategoryFilter) => void;
  selectedOverviewMode: string;
  setSelectedOverviewMode: (mode: string) => void;
}

export const CategoryBar: React.FC<CategoryBarProps> = ({
  selectedCategory,
  setSelectedCategory,
  selectedOverviewMode,
  setSelectedOverviewMode,
}) => {
  const [dropdownOpen, setDropdownOpen] = useState(false);

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'All Markets' },
    { id: 'crypto', label: 'Crypto' },
    { id: 'futures', label: 'Futures' },
    { id: 'forex', label: 'Forex' },
    { id: 'bonds', label: 'Government bonds' },
    { id: 'stocks', label: 'Stocks' },
    { id: 'etfs', label: 'ETFs' },
  ];

  const overviewModes = [
    'Overview',
    'Performance',
    'Sector Heatmap',
    'Top Gainers',
    'Volatility',
  ];

  return (
    <section className="mb-8">
      {/* Title & Mode Selection Dropdown */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4 relative">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="group flex items-center gap-2 text-left focus:outline-none"
          >
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#dfe2f2] group-hover:text-white transition-colors">
              Markets, everywhere
            </h1>
            <ChevronDown className={`w-8 h-8 text-[#a3a8b8] group-hover:text-white transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Overview Mode Dropdown Menu */}
        {dropdownOpen && (
          <div className="absolute left-0 top-16 z-40 bg-[#171b26] border border-[#434656] rounded-2xl p-2 shadow-2xl w-64 divide-y divide-[#2a2e39] animate-fadeIn">
            <div className="px-3 py-2 text-xs font-semibold uppercase text-[#a3a8b8] tracking-wider">
              Market View Options
            </div>
            <div className="py-1">
              {overviewModes.map((mode) => (
                <button
                  key={mode}
                  onClick={() => {
                    setSelectedOverviewMode(mode);
                    setDropdownOpen(false);
                  }}
                  className={`w-full text-left px-3 py-2 text-sm rounded-xl font-medium transition-colors ${
                    selectedOverviewMode === mode
                      ? 'bg-[#2962ff] text-white font-bold'
                      : 'text-[#e0e3eb] hover:bg-[#262a35]'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Active Mode Tag */}
        {selectedOverviewMode !== 'Overview' && (
          <div className="flex items-center gap-2 text-xs font-semibold bg-[#171b26] text-[#2962ff] border border-[#2962ff]/30 px-3 py-1.5 rounded-full w-fit">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>View: {selectedOverviewMode}</span>
            <button
              onClick={() => setSelectedOverviewMode('Overview')}
              className="ml-1 hover:text-white"
            >
              ×
            </button>
          </div>
        )}
      </div>

      {/* Category Pills/Chips */}
      <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2 pt-1">
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-5 py-2.5 rounded-full border text-sm font-medium whitespace-nowrap transition-all duration-200 shrink-0 ${
                isActive
                  ? 'bg-[#2962ff] text-white border-[#2962ff] shadow-lg shadow-[#2962ff]/20 font-semibold'
                  : 'bg-[#171b26] text-[#a3a8b8] border-[#2a2e39] hover:text-[#dfe2f2] hover:border-[#434656]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </section>
  );
};
