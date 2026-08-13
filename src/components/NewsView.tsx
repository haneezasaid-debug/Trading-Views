import React from 'react';
import { MOCK_NEWS } from '../data/marketData';
import { Newspaper, ExternalLink, Clock } from 'lucide-react';

export const NewsView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <Newspaper className="w-8 h-8 text-[#2962ff]" />
          <span>Market News & Insights</span>
        </h1>
        <p className="text-sm text-[#a3a8b8] mt-1">
          Real-time macroeconomic reporting, earnings updates, and asset market commentary.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {MOCK_NEWS.map((article) => (
          <article
            key={article.id}
            className="bg-[#171b26] border border-[#2a2e39] hover:border-[#434656] rounded-3xl p-6 transition-all shadow-xl hover:bg-[#1b1f2b] flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center justify-between text-xs text-[#a3a8b8] mb-3">
                <span className="font-bold text-[#2962ff] bg-[#2962ff]/10 px-2.5 py-1 rounded-lg">
                  {article.category}
                </span>
                <span className="flex items-center gap-1 font-mono">
                  <Clock className="w-3.5 h-3.5" />
                  {article.time}
                </span>
              </div>
              <h2 className="text-xl font-bold text-white hover:text-[#2962ff] transition-colors leading-snug mb-2">
                {article.title}
              </h2>
              <p className="text-sm text-[#a3a8b8] leading-relaxed">
                {article.snippet}
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-[#2a2e39] flex items-center justify-between text-xs font-semibold text-[#dfe2f2]">
              <span>Source: {article.source}</span>
              <span className="text-[#2962ff] flex items-center gap-1">
                Read full story <ExternalLink className="w-3.5 h-3.5" />
              </span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
