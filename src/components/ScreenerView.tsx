import React, { useState } from 'react';
import { MarketItem } from '../types';
import { Filter, SlidersHorizontal, ArrowUpDown, TrendingUp, TrendingDown } from 'lucide-react';

interface ScreenerViewProps {
  allSymbols: MarketItem[];
  onSelectSymbol: (symbol: MarketItem) => void;
}

export const ScreenerView: React.FC<ScreenerViewProps> = ({ allSymbols, onSelectSymbol }) => {
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'gainers' | 'losers' | 'volume' | 'price'>('gainers');

  const filtered = allSymbols
    .filter((s) => filterCategory === 'all' || s.category === filterCategory)
    .sort((a, b) => {
      if (sortBy === 'gainers') return b.changePercent - a.changePercent;
      if (sortBy === 'losers') return a.changePercent - b.changePercent;
      if (sortBy === 'price') return b.price - a.price;
      return b.price - a.price;
    });

  return (
    <div className="space-y-6 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Stock & Market Screener</h1>
          <p className="text-sm text-[#a3a8b8] mt-1">
            Filter and rank instruments across indices, equities, crypto, and commodities in real time.
          </p>
        </div>

        {/* Sort Controls */}
        <div className="flex items-center gap-2 bg-[#171b26] p-1.5 rounded-2xl border border-[#2a2e39]">
          <button
            onClick={() => setSortBy('gainers')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              sortBy === 'gainers' ? 'bg-[#22c55e]/20 text-[#22c55e] border border-[#22c55e]/30' : 'text-[#a3a8b8]'
            }`}
          >
            <TrendingUp className="w-3.5 h-3.5" />
            Top Gainers
          </button>
          <button
            onClick={() => setSortBy('losers')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              sortBy === 'losers' ? 'bg-[#ef4444]/20 text-[#ef4444] border border-[#ef4444]/30' : 'text-[#a3a8b8]'
            }`}
          >
            <TrendingDown className="w-3.5 h-3.5" />
            Top Losers
          </button>
          <button
            onClick={() => setSortBy('price')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
              sortBy === 'price' ? 'bg-[#2962ff] text-white' : 'text-[#a3a8b8]'
            }`}
          >
            Highest Price
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
        {['all', 'stocks', 'crypto', 'futures', 'forex', 'bonds', 'etfs'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase transition-all border ${
              filterCategory === cat
                ? 'bg-[#2962ff] text-white border-[#2962ff]'
                : 'bg-[#171b26] text-[#a3a8b8] border-[#2a2e39] hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="bg-[#171b26] border border-[#2a2e39] rounded-3xl overflow-hidden shadow-xl">
        <div className="grid grid-cols-12 px-6 py-3.5 bg-[#262a35]/60 text-xs font-bold text-[#a3a8b8] uppercase tracking-wider border-b border-[#2a2e39]">
          <div className="col-span-5 sm:col-span-4">Symbol</div>
          <div className="col-span-3 text-right">Price</div>
          <div className="col-span-4 sm:col-span-3 text-right">24h Change</div>
          <div className="hidden sm:block sm:col-span-2 text-right">Rating</div>
        </div>

        <div className="divide-y divide-[#2a2e39]">
          {filtered.map((item) => {
            const isPositive = item.changePercent >= 0;
            return (
              <div
                key={item.id}
                onClick={() => onSelectSymbol(item)}
                className="grid grid-cols-12 px-6 py-4 items-center hover:bg-[#262a35] cursor-pointer transition-colors"
              >
                <div className="col-span-5 sm:col-span-4 flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-[#2a2e39] flex items-center justify-center font-bold text-xs text-white shrink-0">
                    {item.symbol.slice(0, 2)}
                  </div>
                  <div>
                    <div className="font-bold text-sm text-white">{item.symbol}</div>
                    <div className="text-xs text-[#a3a8b8] truncate max-w-[120px]">{item.name}</div>
                  </div>
                </div>

                <div className="col-span-3 text-right font-mono font-bold text-sm text-white">
                  ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                </div>

                <div
                  className={`col-span-4 sm:col-span-3 text-right font-mono font-bold text-sm ${
                    isPositive ? 'text-[#22c55e]' : 'text-[#ef4444]'
                  }`}
                >
                  {isPositive ? '+' : ''}
                  {item.changePercent.toFixed(2)}%
                </div>

                <div className="hidden sm:block sm:col-span-2 text-right text-xs font-semibold text-[#2962ff]">
                  {item.technicalSentiment || 'Buy'}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
