import React, { useState } from 'react';
import { X, Bookmark, Share2, TrendingUp, TrendingDown, Bell, DollarSign, Activity } from 'lucide-react';
import { MarketItem } from '../types';
import { SparklineChart } from './SparklineChart';

interface SymbolDetailModalProps {
  symbol: MarketItem | null;
  onClose: () => void;
  isWatchlisted: boolean;
  onToggleWatchlist: (symbolId: string) => void;
}

export const SymbolDetailModal: React.FC<SymbolDetailModalProps> = ({
  symbol,
  onClose,
  isWatchlisted,
  onToggleWatchlist,
}) => {
  const [timeframe, setTimeframe] = useState<'1D' | '1W' | '1M' | '6M' | '1Y' | 'ALL'>('1D');
  const [activeChartType, setActiveChartType] = useState<'area' | 'line'>('area');

  if (!symbol) return null;

  const isPositive = symbol.changePercent >= 0;

  // Generate dynamic timeframe history based on selected timeframe
  const generateTimeframeData = () => {
    const base = symbol.sparkline;
    if (timeframe === '1D') return base;
    if (timeframe === '1W') return [base[0] * 0.98, base[1] * 0.99, base[2], base[3] * 1.01, base[4] * 1.02, symbol.price];
    if (timeframe === '1M') return [base[0] * 0.92, base[1] * 0.95, base[2] * 0.97, base[3] * 1.03, symbol.price];
    if (timeframe === '6M') return [base[0] * 0.85, base[1] * 0.90, base[2] * 0.94, base[3] * 1.05, symbol.price];
    if (timeframe === '1Y') return [base[0] * 0.75, base[1] * 0.82, base[2] * 0.90, base[3] * 1.10, symbol.price];
    return [base[0] * 0.60, base[1] * 0.72, base[2] * 0.88, base[3] * 1.15, symbol.price];
  };

  const chartData = generateTimeframeData();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn overflow-y-auto">
      <div className="bg-[#171b26] border border-[#434656] rounded-[2.5rem] w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl relative text-[#dfe2f2]">
        
        {/* Sticky Modal Top Header */}
        <div className="sticky top-0 z-30 bg-[#171b26]/95 backdrop-blur-md px-6 py-4 border-b border-[#2a2e39] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#2962ff]/20 border border-[#2962ff]/40 flex items-center justify-center text-[#2962ff] font-extrabold text-sm">
              {symbol.symbol.slice(0, 3)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-extrabold text-white">{symbol.symbol}</h2>
                <span className="text-xs uppercase px-2 py-0.5 rounded-full bg-[#2a2e39] text-[#a3a8b8] font-semibold">
                  {symbol.category}
                </span>
              </div>
              <p className="text-xs text-[#a3a8b8]">{symbol.name}</p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => onToggleWatchlist(symbol.id)}
              className={`p-2.5 rounded-full border transition-all ${
                isWatchlisted
                  ? 'bg-[#2962ff] text-white border-[#2962ff]'
                  : 'bg-[#2a2e39] text-[#a3a8b8] border-[#434656] hover:text-white'
              }`}
              title={isWatchlisted ? 'Remove from Watchlist' : 'Add to Watchlist'}
            >
              <Bookmark className="w-5 h-5 fill-current" />
            </button>

            <button
              onClick={onClose}
              className="p-2.5 rounded-full bg-[#2a2e39] text-[#a3a8b8] hover:text-white border border-[#434656] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* Price Header & Change Stats */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 bg-[#0f131e] p-5 rounded-3xl border border-[#2a2e39]">
            <div>
              <div className="text-xs text-[#a3a8b8] font-medium uppercase tracking-wider mb-1">
                Current Market Price
              </div>
              <div className="text-4xl font-black font-mono text-white tracking-tight">
                ${symbol.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div
                className={`flex items-center gap-1.5 px-4 py-2 rounded-2xl font-mono text-sm font-bold ${
                  isPositive ? 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30' : 'bg-[#ef4444]/15 text-[#ef4444] border border-[#ef4444]/30'
                }`}
              >
                {isPositive ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span>
                  {isPositive ? '+' : ''}
                  {symbol.change.toFixed(2)} ({isPositive ? '+' : ''}
                  {symbol.changePercent.toFixed(2)}%)
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Chart Controls & Canvas */}
          <div className="bg-[#0f131e] p-5 rounded-3xl border border-[#2a2e39] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#2a2e39] pb-3">
              {/* Timeframe Selector Pills */}
              <div className="flex items-center gap-1 bg-[#171b26] p-1 rounded-2xl border border-[#2a2e39]">
                {(['1D', '1W', '1M', '6M', '1Y', 'ALL'] as const).map((tf) => (
                  <button
                    key={tf}
                    onClick={() => setTimeframe(tf)}
                    className={`px-3 py-1 text-xs font-bold rounded-xl transition-all ${
                      timeframe === tf
                        ? 'bg-[#2962ff] text-white shadow-md'
                        : 'text-[#a3a8b8] hover:text-white hover:bg-[#262a35]'
                    }`}
                  >
                    {tf}
                  </button>
                ))}
              </div>

              {/* Indicator Sentiment Tag */}
              <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1.5 rounded-xl bg-[#262a35] text-[#dfe2f2]">
                <Activity className="w-3.5 h-3.5 text-[#2962ff]" />
                <span>Technical Rating:</span>
                <span
                  className={`font-bold ${
                    symbol.technicalSentiment === 'Strong Buy' || symbol.technicalSentiment === 'Buy'
                      ? 'text-[#22c55e]'
                      : symbol.technicalSentiment === 'Sell'
                      ? 'text-[#ef4444]'
                      : 'text-[#eab308]'
                  }`}
                >
                  {symbol.technicalSentiment || 'Buy'}
                </span>
              </div>
            </div>

            {/* Expanded Chart View */}
            <div className="h-64 w-full relative pt-2">
              <SparklineChart
                data={chartData}
                isPositive={isPositive}
                height={240}
                showHoverTooltip={true}
              />
            </div>
          </div>

          {/* Key Statistics Grid */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Key Statistics</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-[#0f131e] p-4 rounded-2xl border border-[#2a2e39]">
                <div className="text-xs text-[#a3a8b8]">24h Volume</div>
                <div className="text-sm font-bold font-mono text-white mt-1">
                  {symbol.volume || 'N/A'}
                </div>
              </div>
              <div className="bg-[#0f131e] p-4 rounded-2xl border border-[#2a2e39]">
                <div className="text-xs text-[#a3a8b8]">Market Cap</div>
                <div className="text-sm font-bold font-mono text-white mt-1">
                  {symbol.marketCap || 'N/A'}
                </div>
              </div>
              <div className="bg-[#0f131e] p-4 rounded-2xl border border-[#2a2e39]">
                <div className="text-xs text-[#a3a8b8]">52-Week High</div>
                <div className="text-sm font-bold font-mono text-[#22c55e] mt-1">
                  ${symbol.high52?.toLocaleString() || (symbol.price * 1.15).toFixed(2)}
                </div>
              </div>
              <div className="bg-[#0f131e] p-4 rounded-2xl border border-[#2a2e39]">
                <div className="text-xs text-[#a3a8b8]">52-Week Low</div>
                <div className="text-sm font-bold font-mono text-[#ef4444] mt-1">
                  ${symbol.low52?.toLocaleString() || (symbol.price * 0.82).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Action Bar */}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => onToggleWatchlist(symbol.id)}
              className="flex-1 py-3 px-4 rounded-2xl bg-[#2962ff] text-white font-bold text-sm hover:bg-[#2962ff]/90 transition-all flex items-center justify-center gap-2 shadow-lg"
            >
              <Bookmark className="w-4 h-4" />
              <span>{isWatchlisted ? 'Saved in Watchlist' : 'Add to Watchlist'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
