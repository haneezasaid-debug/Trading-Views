import React, { useState } from 'react';
import { Search, Menu, X, Bookmark, Activity, Pause, Play, ChevronRight } from 'lucide-react';
import { NavTab } from '../types';

interface HeaderProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  isLiveUpdating: boolean;
  setIsLiveUpdating: React.Dispatch<React.SetStateAction<boolean>>;
  watchlistCount: number;
  onOpenWatchlist: () => void;
  onSelectSymbol?: (symbolId: string) => void;
  allSymbols?: { id: string; symbol: string; name: string; price: number; changePercent: number; category: string }[];
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  isLiveUpdating,
  setIsLiveUpdating,
  watchlistCount,
  onOpenWatchlist,
  onSelectSymbol,
  allSymbols = [],
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  // Filter search results dropdown
  const searchResults = searchQuery.trim()
    ? allSymbols.filter(
        (item) =>
          item.symbol.toLowerCase().includes(searchQuery.toLowerCase()) ||
          item.name.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 6)
    : [];

  return (
    <header className="sticky top-0 z-50 bg-[#0f131e]/95 backdrop-blur-md border-b border-[#2a2e39] w-full max-w-[1440px] mx-auto transition-colors">
      <div className="px-4 md:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left Side: Logo & Main Navigation */}
        <div className="flex items-center gap-8">
          <button
            onClick={() => setActiveTab('markets')}
            className="flex items-center gap-2 group text-left focus:outline-none"
            aria-label="TradingView Home"
          >
            {/* SVG Logo matching TradingView icon style */}
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#2962ff] to-[#1e40af] flex items-center justify-center text-white font-black tracking-tighter text-lg shadow-md group-hover:scale-105 transition-transform">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 44 44">
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M14.6667 9.16667H9.16667V14.6667H14.6667V34.8333H20.1667V9.16667H14.6667ZM29.3333 9.16667H23.8333L31.1667 34.8333H36.6667L29.3333 9.16667Z"
                />
              </svg>
            </div>
          </button>

          {/* Desktop Nav Tabs */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#a3a8b8]">
            <button
              onClick={() => setActiveTab('products')}
              className={`hover:text-[#e0e3eb] transition-colors py-1 ${
                activeTab === 'products' ? 'text-white font-bold border-b-2 border-[#2962ff]' : ''
              }`}
            >
              Products
            </button>
            <button
              onClick={() => setActiveTab('community')}
              className={`hover:text-[#e0e3eb] transition-colors py-1 ${
                activeTab === 'community' ? 'text-white font-bold border-b-2 border-[#2962ff]' : ''
              }`}
            >
              Community
            </button>
            <button
              onClick={() => setActiveTab('markets')}
              className={`hover:text-[#e0e3eb] transition-colors py-1 ${
                activeTab === 'markets' ? 'text-white font-bold border-b-2 border-[#2962ff]' : ''
              }`}
            >
              Markets
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`hover:text-[#e0e3eb] transition-colors py-1 ${
                activeTab === 'news' ? 'text-white font-bold border-b-2 border-[#2962ff]' : ''
              }`}
            >
              News
            </button>
            <button
              onClick={() => setActiveTab('brokers')}
              className={`hover:text-[#e0e3eb] transition-colors py-1 ${
                activeTab === 'brokers' ? 'text-white font-bold border-b-2 border-[#2962ff]' : ''
              }`}
            >
              Brokers
            </button>
          </nav>
        </div>

        {/* Right Side: Search Input, Live Ticker Feed Toggle, Watchlist, Get Started */}
        <div className="flex items-center gap-3">
          {/* Live Feed Toggle Button */}
          <button
            onClick={() => setIsLiveUpdating((prev) => !prev)}
            title={isLiveUpdating ? 'Pause live price simulation' : 'Resume live price simulation'}
            className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              isLiveUpdating
                ? 'bg-[#171b26] border-[#22c55e]/40 text-[#22c55e]'
                : 'bg-[#171b26] border-[#434656] text-[#a3a8b8] hover:text-[#e0e3eb]'
            }`}
          >
            {isLiveUpdating ? (
              <>
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-ping" />
                <Activity className="w-3.5 h-3.5 text-[#22c55e]" />
                <span>LIVE</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 text-[#a3a8b8]" />
                <span>PAUSED</span>
              </>
            )}
          </button>

          {/* Search Box */}
          <div className="relative hidden md:block">
            <div
              className={`flex items-center bg-[#171b26] border ${
                isSearchFocused ? 'border-[#2962ff] bg-[#262a35]' : 'border-[#2a2e39]'
              } rounded-full px-4 py-1.5 transition-all w-60 lg:w-80`}
            >
              <Search className="w-4 h-4 text-[#a3a8b8] mr-2 shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
                onBlur={() => setTimeout(() => setIsSearchFocused(false), 200)}
                placeholder="Search markets, news..."
                className="bg-transparent border-none outline-none text-sm text-[#e0e3eb] placeholder-[#a3a8b8] w-full focus:ring-0 p-0 font-sans"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="text-[#a3a8b8] hover:text-white p-0.5"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Quick Search Dropdown Results */}
            {isSearchFocused && searchResults.length > 0 && (
              <div className="absolute left-0 right-0 top-12 bg-[#171b26] border border-[#434656] rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-[#2a2e39]">
                {searchResults.map((item) => (
                  <button
                    key={item.id}
                    onMouseDown={() => {
                      if (onSelectSymbol) onSelectSymbol(item.id);
                      setSearchQuery('');
                    }}
                    className="w-full px-4 py-2.5 flex items-center justify-between hover:bg-[#262a35] text-left transition-colors"
                  >
                    <div>
                      <div className="font-bold text-sm text-[#e0e3eb] flex items-center gap-2">
                        {item.symbol}
                        <span className="text-[10px] uppercase px-1.5 py-0.2 rounded bg-[#2a2e39] text-[#a3a8b8]">
                          {item.category}
                        </span>
                      </div>
                      <div className="text-xs text-[#a3a8b8] truncate max-w-[180px]">
                        {item.name}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-mono text-xs font-semibold text-white">
                        ${item.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </div>
                      <div
                        className={`text-[11px] font-medium ${
                          item.changePercent >= 0 ? 'text-[#22c55e]' : 'text-[#ef4444]'
                        }`}
                      >
                        {item.changePercent >= 0 ? '+' : ''}
                        {item.changePercent.toFixed(2)}%
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Watchlist Quick Drawer Toggle */}
          <button
            onClick={onOpenWatchlist}
            className="relative p-2 text-[#a3a8b8] hover:text-white hover:bg-[#171b26] rounded-full transition-colors"
            title="Open Watchlist"
          >
            <Bookmark className="w-5 h-5" />
            {watchlistCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#2962ff] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {watchlistCount}
              </span>
            )}
          </button>

          {/* Get Started Primary Action Button */}
          <button
            onClick={() => setActiveTab('products')}
            className="bg-[#2962ff] text-white font-semibold py-2 px-5 rounded-full text-sm hover:bg-[#2962ff]/90 transition-all shadow-md hidden sm:block active:scale-95"
          >
            Get started
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#e0e3eb] hover:bg-[#171b26] rounded-full transition-colors"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#2a2e39] bg-[#0f131e] px-4 py-4 space-y-3 animate-fadeIn">
          <div className="relative mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search markets, stocks..."
              className="w-full bg-[#171b26] border border-[#2a2e39] rounded-full px-4 py-2 text-sm text-[#e0e3eb] focus:outline-none focus:border-[#2962ff]"
            />
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm font-medium text-[#a3a8b8]">
            <button
              onClick={() => {
                setActiveTab('markets');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-left ${
                activeTab === 'markets' ? 'bg-[#2962ff]/10 text-[#2962ff] font-bold' : 'hover:bg-[#171b26]'
              }`}
            >
              Markets
            </button>
            <button
              onClick={() => {
                setActiveTab('products');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-left ${
                activeTab === 'products' ? 'bg-[#2962ff]/10 text-[#2962ff] font-bold' : 'hover:bg-[#171b26]'
              }`}
            >
              Products & Screener
            </button>
            <button
              onClick={() => {
                setActiveTab('community');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-left ${
                activeTab === 'community' ? 'bg-[#2962ff]/10 text-[#2962ff] font-bold' : 'hover:bg-[#171b26]'
              }`}
            >
              Community
            </button>
            <button
              onClick={() => {
                setActiveTab('news');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-left ${
                activeTab === 'news' ? 'bg-[#2962ff]/10 text-[#2962ff] font-bold' : 'hover:bg-[#171b26]'
              }`}
            >
              News Feed
            </button>
            <button
              onClick={() => {
                setActiveTab('brokers');
                setMobileMenuOpen(false);
              }}
              className={`p-2.5 rounded-xl text-left ${
                activeTab === 'brokers' ? 'bg-[#2962ff]/10 text-[#2962ff] font-bold' : 'hover:bg-[#171b26]'
              }`}
            >
              Brokers
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
