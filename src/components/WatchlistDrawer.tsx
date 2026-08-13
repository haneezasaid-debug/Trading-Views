import React from 'react';
import { X, Trash2, ChevronRight, Bookmark } from 'lucide-react';
import { MarketItem } from '../types';

interface WatchlistDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  watchlistItems: MarketItem[];
  onRemoveItem: (symbolId: string) => void;
  onSelectItem: (item: MarketItem) => void;
}

export const WatchlistDrawer: React.FC<WatchlistDrawerProps> = ({
  isOpen,
  onClose,
  watchlistItems,
  onRemoveItem,
  onSelectItem,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="bg-[#171b26] border-l border-[#434656] w-full max-w-md h-full shadow-2xl flex flex-col text-[#dfe2f2]">
        
        {/* Drawer Header */}
        <div className="p-5 border-b border-[#2a2e39] flex items-center justify-between bg-[#0f131e]">
          <div className="flex items-center gap-2">
            <Bookmark className="w-5 h-5 text-[#2962ff]" />
            <h2 className="text-xl font-extrabold text-white">Your Watchlist</h2>
            <span className="text-xs bg-[#2962ff] text-white font-bold px-2 py-0.5 rounded-full">
              {watchlistItems.length}
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-[#a3a8b8] hover:text-white rounded-full hover:bg-[#262a35] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Drawer List Content */}
        <div className="flex-grow overflow-y-auto p-4 space-y-3">
          {watchlistItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 text-[#a3a8b8]">
              <Bookmark className="w-12 h-12 stroke-[1.5] text-[#434656] mb-3" />
              <p className="font-semibold text-white">Your watchlist is empty</p>
              <p className="text-xs mt-1 max-w-xs">
                Click the bookmark icon on any index, stock, or crypto asset to pin it here for fast monitoring.
              </p>
            </div>
          ) : (
            watchlistItems.map((item) => {
              const isPositive = item.changePercent >= 0;

              return (
                <div
                  key={item.id}
                  className="bg-[#0f131e] border border-[#2a2e39] hover:border-[#434656] rounded-2xl p-4 flex items-center justify-between group transition-all"
                >
                  <div
                    onClick={() => {
                      onSelectItem(item);
                      onClose();
                    }}
                    className="flex-grow cursor-pointer"
                  >
                    <div className="font-bold text-base text-white group-hover:text-[#2962ff] transition-colors flex items-center gap-2">
                      {item.symbol}
                      <span className="text-[10px] uppercase bg-[#262a35] px-1.5 py-0.2 rounded text-[#a3a8b8]">
                        {item.category}
                      </span>
                    </div>
                    <div className="text-xs text-[#a3a8b8] truncate max-w-[180px]">
                      {item.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right font-mono">
                      <div className="font-bold text-sm text-white">
                        ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </div>
                      <div
                        className={`text-xs font-semibold ${
                          isPositive ? 'text-[#22c55e]' : 'text-[#ef4444]'
                        }`}
                      >
                        {isPositive ? '+' : ''}
                        {item.changePercent.toFixed(2)}%
                      </div>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1.5 text-[#a3a8b8] hover:text-[#ef4444] rounded-lg hover:bg-[#262a35] transition-colors"
                      title="Remove"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
