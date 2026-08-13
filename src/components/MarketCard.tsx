import React from 'react';
import { MarketItem } from '../types';
import { SparklineChart } from './SparklineChart';
import { ChevronRight } from 'lucide-react';

interface MarketCardProps {
  item: MarketItem;
  onClick: () => void;
  variant?: 'indices' | 'worldIndices';
}

export const MarketCard: React.FC<MarketCardProps> = ({
  item,
  onClick,
  variant = 'indices',
}) => {
  const isPositive = item.changePercent >= 0;

  return (
    <article
      onClick={onClick}
      className="group bg-[#171b26] border border-[#2a2e39] hover:border-[#434656] rounded-[2rem] p-5 h-[220px] flex flex-col justify-between transition-all duration-200 cursor-pointer hover:bg-[#1b1f2b] shadow-lg relative overflow-hidden"
    >
      {/* Top Header */}
      <div className="flex items-center justify-between z-10 relative">
        <div className="flex items-center gap-3">
          {/* Circular Badge */}
          {item.badgeText && (
            <div
              className="w-10 h-10 rounded-full flex items-center justify-center text-[11px] sm:text-xs font-bold text-white shrink-0 shadow-sm transition-transform group-hover:scale-105"
              style={{ backgroundColor: item.badgeBg || '#2962ff', color: item.badgeTextColor || '#ffffff' }}
            >
              {item.badgeText}
            </div>
          )}

          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-bold text-lg leading-tight text-[#dfe2f2] group-hover:text-white transition-colors">
                {item.symbol}
              </h3>
            </div>
            <p className="text-xs text-[#a3a8b8] truncate max-w-[140px]">
              {item.subTitle || item.name}
            </p>
          </div>
        </div>

        {/* Right Side Price / Change */}
        <div className="text-right">
          <div className="font-mono text-base font-semibold text-[#dfe2f2]">
            {item.price.toLocaleString(undefined, {
              minimumFractionDigits: item.price < 10 ? 4 : 2,
              maximumFractionDigits: item.price < 10 ? 4 : 2,
            })}
          </div>
          <div
            className={`text-xs font-semibold font-mono ${
              isPositive ? 'text-[#22c55e]' : 'text-[#ef4444]'
            }`}
          >
            {isPositive ? '+' : ''}
            {item.changePercent.toFixed(2)}%
          </div>
        </div>
      </div>

      {/* Lower Sparkline Chart Area */}
      <div className="flex-grow mt-3 z-0 relative rounded-xl overflow-hidden pt-2">
        <SparklineChart
          data={item.sparkline}
          isPositive={isPositive}
          height={90}
          showHoverTooltip={true}
        />
      </div>

      {/* Subtle Hover Action Arrow */}
      <div className="absolute right-4 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity text-[#a3a8b8] group-hover:text-[#2962ff]">
        <ChevronRight className="w-4 h-4" />
      </div>
    </article>
  );
};
