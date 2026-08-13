import React from 'react';
import { MOCK_BROKERS } from '../data/marketData';
import { ShieldCheck, Star, ExternalLink, CheckCircle } from 'lucide-react';

export const BrokersView: React.FC = () => {
  return (
    <div className="space-y-6 animate-fadeIn">
      <div>
        <h1 className="text-3xl font-extrabold text-white flex items-center gap-3">
          <ShieldCheck className="w-8 h-8 text-[#2962ff]" />
          <span>Integrated Broker Partners</span>
        </h1>
        <p className="text-sm text-[#a3a8b8] mt-1">
          Connect your trading account directly to execute orders with institutional precision.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {MOCK_BROKERS.map((broker) => (
          <div
            key={broker.id}
            className="bg-[#171b26] border border-[#2a2e39] hover:border-[#434656] rounded-3xl p-6 shadow-xl flex flex-col justify-between hover:bg-[#1b1f2b] transition-all"
          >
            <div>
              <div className="flex items-center justify-between mb-4">
                <img
                  src={broker.logo}
                  alt={broker.name}
                  className="w-12 h-12 rounded-2xl object-cover border border-[#434656]"
                />
                <div className="flex items-center gap-1 bg-[#0f131e] px-3 py-1 rounded-full border border-[#2a2e39]">
                  <Star className="w-3.5 h-3.5 fill-[#eab308] text-[#eab308]" />
                  <span className="font-bold text-xs text-white">{broker.rating}</span>
                  <span className="text-[10px] text-[#a3a8b8]">
                    ({broker.reviewsCount.toLocaleString()})
                  </span>
                </div>
              </div>

              <h2 className="text-xl font-bold text-white mb-2">{broker.name}</h2>

              <div className="space-y-2 mb-4 text-xs">
                <div className="flex justify-between py-1 border-b border-[#2a2e39]">
                  <span className="text-[#a3a8b8]">Min. Deposit:</span>
                  <span className="font-bold text-white">{broker.minDeposit}</span>
                </div>
                <div className="flex justify-between py-1 border-b border-[#2a2e39]">
                  <span className="text-[#a3a8b8]">Max Leverage:</span>
                  <span className="font-bold text-white">{broker.leverage}</span>
                </div>
              </div>

              <div className="space-y-1.5 mb-6">
                <div className="text-xs font-bold uppercase text-[#a3a8b8] mb-1">Key Features</div>
                {broker.features.map((feat, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-[#dfe2f2]">
                    <CheckCircle className="w-3.5 h-3.5 text-[#22c55e] shrink-0" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <button className="w-full py-3 rounded-2xl bg-[#2962ff] text-white font-bold text-sm hover:bg-[#2962ff]/90 transition-all shadow-md flex items-center justify-center gap-2">
              <span>Connect Broker</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};
