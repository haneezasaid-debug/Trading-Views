import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { CategoryBar } from './components/CategoryBar';
import { MarketCard } from './components/MarketCard';
import { StockListTable } from './components/StockListTable';
import { SymbolDetailModal } from './components/SymbolDetailModal';
import { WatchlistDrawer } from './components/WatchlistDrawer';
import { ScreenerView } from './components/ScreenerView';
import { NewsView } from './components/NewsView';
import { CommunityView } from './components/CommunityView';
import { BrokersView } from './components/BrokersView';

import {
  INITIAL_INDICES,
  INITIAL_WORLD_INDICES,
  INITIAL_US_STOCKS,
  CRYPTO_ASSETS,
  FUTURES_ASSETS,
  FOREX_ASSETS,
  BONDS_ASSETS,
  ETFS_ASSETS,
} from './data/marketData';

import { CategoryFilter, MarketItem, NavTab } from './types';
import { ChevronRight } from 'lucide-react';

export default function App() {
  // Navigation & Category States
  const [activeTab, setActiveTab] = useState<NavTab>('markets');
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [selectedOverviewMode, setSelectedOverviewMode] = useState<string>('Overview');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLiveUpdating, setIsLiveUpdating] = useState(true);

  // Market Data States
  const [indices, setIndices] = useState<MarketItem[]>(INITIAL_INDICES);
  const [worldIndices, setWorldIndices] = useState<MarketItem[]>(INITIAL_WORLD_INDICES);
  const [usStocks, setUsStocks] = useState<MarketItem[]>(INITIAL_US_STOCKS);
  const [crypto, setCrypto] = useState<MarketItem[]>(CRYPTO_ASSETS);
  const [futures, setFutures] = useState<MarketItem[]>(FUTURES_ASSETS);
  const [forex, setForex] = useState<MarketItem[]>(FOREX_ASSETS);
  const [bonds, setBonds] = useState<MarketItem[]>(BONDS_ASSETS);
  const [etfs, setEtfs] = useState<MarketItem[]>(ETFS_ASSETS);

  // Watchlist & Modal States
  const [watchlistIds, setWatchlistIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('tv_watchlist_ids');
      return saved ? JSON.parse(saved) : ['nvda', 'sp500', 'btc'];
    } catch {
      return ['nvda', 'sp500', 'btc'];
    }
  });
  const [isWatchlistOpen, setIsWatchlistOpen] = useState(false);
  const [selectedSymbolModal, setSelectedSymbolModal] = useState<MarketItem | null>(null);

  // Sync Watchlist with localStorage
  useEffect(() => {
    try {
      localStorage.setItem('tv_watchlist_ids', JSON.stringify(watchlistIds));
    } catch {
      // Ignore fallback
    }
  }, [watchlistIds]);

  // All combined symbols for search and watchlist lookups
  const allSymbols: MarketItem[] = [
    ...indices,
    ...worldIndices,
    ...usStocks,
    ...crypto,
    ...futures,
    ...forex,
    ...bonds,
    ...etfs,
  ];

  // Watchlist market items
  const watchlistItems = allSymbols.filter((item) => watchlistIds.includes(item.id));

  // Toggle symbol in Watchlist
  const handleToggleWatchlist = (symbolId: string) => {
    setWatchlistIds((prev) =>
      prev.includes(symbolId) ? prev.filter((id) => id !== symbolId) : [...prev, symbolId]
    );
  };

  // Real-time Live Price Simulation Effect
  useEffect(() => {
    if (!isLiveUpdating) return;

    const interval = setInterval(() => {
      // Randomly update one asset price in the market to simulate live ticks
      const updateRandomItem = (list: MarketItem[]): MarketItem[] => {
        if (list.length === 0) return list;
        const targetIdx = Math.floor(Math.random() * list.length);
        return list.map((item, i) => {
          if (i !== targetIdx) return item;
          const delta = (Math.random() - 0.48) * (item.price * 0.003);
          const newPrice = Math.max(0.01, item.price + delta);
          const newSparkline = [...item.sparkline.slice(1), newPrice];
          const newChangePercent = item.changePercent + (delta / item.price) * 100;
          return {
            ...item,
            price: newPrice,
            changePercent: newChangePercent,
            sparkline: newSparkline,
          };
        });
      };

      const choice = Math.floor(Math.random() * 4);
      if (choice === 0) setUsStocks((prev) => updateRandomItem(prev));
      else if (choice === 1) setIndices((prev) => updateRandomItem(prev));
      else if (choice === 2) setWorldIndices((prev) => updateRandomItem(prev));
      else setCrypto((prev) => updateRandomItem(prev));
    }, 2000);

    return () => clearInterval(interval);
  }, [isLiveUpdating]);

  // Keep modal open item updated with live ticks
  useEffect(() => {
    if (selectedSymbolModal) {
      const updated = allSymbols.find((s) => s.id === selectedSymbolModal.id);
      if (updated) setSelectedSymbolModal(updated);
    }
  }, [usStocks, indices, worldIndices, crypto]);

  return (
    <div className="min-h-screen bg-[#0f131e] text-[#dfe2f2] flex flex-col items-center selection:bg-[#2962ff] selection:text-white">
      {/* Top Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        isLiveUpdating={isLiveUpdating}
        setIsLiveUpdating={setIsLiveUpdating}
        watchlistCount={watchlistIds.length}
        onOpenWatchlist={() => setIsWatchlistOpen(true)}
        onSelectSymbol={(symbolId) => {
          const found = allSymbols.find((s) => s.id === symbolId);
          if (found) setSelectedSymbolModal(found);
        }}
        allSymbols={allSymbols}
      />

      {/* Main Container */}
      <main className="pt-8 w-full max-w-[1440px] px-4 md:px-8 pb-16 flex-grow">
        {activeTab === 'markets' && (
          <>
            {/* Category Filter Chips Bar */}
            <CategoryBar
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedOverviewMode={selectedOverviewMode}
              setSelectedOverviewMode={setSelectedOverviewMode}
            />

            {/* Filtered Content or Default Screenshot View */}
            {selectedCategory === 'all' ? (
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Indices & World Indices */}
                <div className="lg:col-span-2 space-y-10">
                  {/* Indices Section */}
                  <section>
                    <h2
                      onClick={() => setSelectedCategory('stocks')}
                      className="text-2xl md:text-3xl font-bold mb-6 flex items-center hover:text-[#2962ff] cursor-pointer group transition-colors"
                    >
                      <span>Indices</span>
                      <ChevronRight className="w-6 h-6 ml-2 text-[#a3a8b8] group-hover:text-[#2962ff] transition-colors" />
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {indices.map((item) => (
                        <MarketCard
                          key={item.id}
                          item={item}
                          onClick={() => setSelectedSymbolModal(item)}
                          variant="indices"
                        />
                      ))}
                    </div>
                  </section>

                  {/* World Indices Section */}
                  <section>
                    <h2
                      onClick={() => setSelectedCategory('stocks')}
                      className="text-2xl md:text-3xl font-bold mb-6 flex items-center hover:text-[#2962ff] cursor-pointer group transition-colors"
                    >
                      <span>World indices</span>
                      <ChevronRight className="w-6 h-6 ml-2 text-[#a3a8b8] group-hover:text-[#2962ff] transition-colors" />
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                      {worldIndices.map((item) => (
                        <MarketCard
                          key={item.id}
                          item={item}
                          onClick={() => setSelectedSymbolModal(item)}
                          variant="worldIndices"
                        />
                      ))}
                    </div>
                  </section>
                </div>

                {/* Right Column: US Stocks Table */}
                <div className="lg:col-span-1">
                  <StockListTable
                    stocks={usStocks}
                    title="US stocks"
                    flag="🇺🇸"
                    onSelectStock={(stock) => setSelectedSymbolModal(stock)}
                  />
                </div>
              </div>
            ) : (
              /* Specific Selected Category Grid (e.g. Crypto, Futures, Forex, Bonds, ETFs) */
              <div className="space-y-8 animate-fadeIn">
                <div className="flex items-center justify-between">
                  <h2 className="text-2xl font-bold text-white uppercase tracking-wide">
                    {selectedCategory} Market Instruments
                  </h2>
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className="text-xs text-[#2962ff] font-bold hover:underline"
                  >
                    View All Categories
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {allSymbols
                    .filter((item) => item.category === selectedCategory)
                    .map((item) => (
                      <MarketCard
                        key={item.id}
                        item={item}
                        onClick={() => setSelectedSymbolModal(item)}
                      />
                    ))}
                </div>
              </div>
            )}
          </>
        )}

        {/* Secondary Navigation Tabs */}
        {activeTab === 'products' && (
          <ScreenerView
            allSymbols={allSymbols}
            onSelectSymbol={(item) => setSelectedSymbolModal(item)}
          />
        )}

        {activeTab === 'news' && <NewsView />}

        {activeTab === 'community' && <CommunityView />}

        {activeTab === 'brokers' && <BrokersView />}
      </main>

      {/* Symbol Detail Modal */}
      <SymbolDetailModal
        symbol={selectedSymbolModal}
        onClose={() => setSelectedSymbolModal(null)}
        isWatchlisted={selectedSymbolModal ? watchlistIds.includes(selectedSymbolModal.id) : false}
        onToggleWatchlist={handleToggleWatchlist}
      />

      {/* Watchlist Quick Drawer */}
      <WatchlistDrawer
        isOpen={isWatchlistOpen}
        onClose={() => setIsWatchlistOpen(false)}
        watchlistItems={watchlistItems}
        onRemoveItem={handleToggleWatchlist}
        onSelectItem={(item) => setSelectedSymbolModal(item)}
      />
    </div>
  );
}
