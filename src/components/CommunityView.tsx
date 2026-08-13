import React, { useState } from 'react';
import { MOCK_COMMUNITY_POSTS } from '../data/marketData';
import { MessageSquare, Heart, Share2, ThumbsUp, TrendingUp, TrendingDown, PlusCircle } from 'lucide-react';
import { CommunityPost } from '../types';

export const CommunityView: React.FC = () => {
  const [posts, setPosts] = useState<CommunityPost[]>(MOCK_COMMUNITY_POSTS);
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [newSymbol, setNewSymbol] = useState('S&P 500');
  const [newSentiment, setNewSentiment] = useState<'Bullish' | 'Bearish'>('Bullish');
  const [isPosting, setIsPosting] = useState(false);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim() || !newBody.trim()) return;

    const post: CommunityPost = {
      id: `user-post-${Date.now()}`,
      author: 'You (Trader)',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=80&auto=format&fit=crop&q=60',
      time: 'Just now',
      title: newTitle,
      symbol: newSymbol,
      sentiment: newSentiment,
      likes: 1,
      comments: 0,
      body: newBody,
    };

    setPosts([post, ...posts]);
    setNewTitle('');
    setNewBody('');
    setIsPosting(false);
  };

  const handleLike = (id: string) => {
    setPosts((prev) =>
      prev.map((p) => (p.id === id ? { ...p, likes: p.likes + 1 } : p))
    );
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white">Community Ideas & Analysis</h1>
          <p className="text-sm text-[#a3a8b8] mt-1">
            Connect with millions of traders sharing technical charts and market macro strategies.
          </p>
        </div>

        <button
          onClick={() => setIsPosting(!isPosting)}
          className="bg-[#2962ff] text-white font-bold py-2.5 px-5 rounded-full text-sm hover:bg-[#2962ff]/90 transition-all flex items-center gap-2 shadow-lg w-fit"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Share Market Idea</span>
        </button>
      </div>

      {/* New Post Form */}
      {isPosting && (
        <form
          onSubmit={handleCreatePost}
          className="bg-[#171b26] border border-[#2962ff]/40 rounded-3xl p-6 space-y-4 shadow-2xl animate-fadeIn"
        >
          <h2 className="text-lg font-bold text-white">Publish Trading Analysis</h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs text-[#a3a8b8] font-bold uppercase mb-1 block">
                Target Symbol
              </label>
              <input
                type="text"
                value={newSymbol}
                onChange={(e) => setNewSymbol(e.target.value)}
                placeholder="e.g. NVDA, BTC, S&P 500"
                className="w-full bg-[#0f131e] border border-[#2a2e39] rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#2962ff]"
              />
            </div>

            <div>
              <label className="text-xs text-[#a3a8b8] font-bold uppercase mb-1 block">
                Market Outlook
              </label>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setNewSentiment('Bullish')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    newSentiment === 'Bullish'
                      ? 'bg-[#22c55e] text-white'
                      : 'bg-[#0f131e] text-[#a3a8b8] border border-[#2a2e39]'
                  }`}
                >
                  Bullish 🚀
                </button>
                <button
                  type="button"
                  onClick={() => setNewSentiment('Bearish')}
                  className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all ${
                    newSentiment === 'Bearish'
                      ? 'bg-[#ef4444] text-white'
                      : 'bg-[#0f131e] text-[#a3a8b8] border border-[#2a2e39]'
                  }`}
                >
                  Bearish 📉
                </button>
              </div>
            </div>
          </div>

          <div>
            <label className="text-xs text-[#a3a8b8] font-bold uppercase mb-1 block">
              Idea Headline
            </label>
            <input
              type="text"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              placeholder="e.g. Breakout above key resistance zone..."
              className="w-full bg-[#0f131e] border border-[#2a2e39] rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#2962ff]"
              required
            />
          </div>

          <div>
            <label className="text-xs text-[#a3a8b8] font-bold uppercase mb-1 block">
              Detailed Analysis
            </label>
            <textarea
              value={newBody}
              onChange={(e) => setNewBody(e.target.value)}
              rows={3}
              placeholder="Describe technical indicators, volume profiles, or macro catalysts..."
              className="w-full bg-[#0f131e] border border-[#2a2e39] rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-[#2962ff]"
              required
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setIsPosting(false)}
              className="px-4 py-2 rounded-xl text-sm font-semibold text-[#a3a8b8] hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2 rounded-xl bg-[#2962ff] text-white font-bold text-sm hover:bg-[#2962ff]/90 shadow-md"
            >
              Publish Post
            </button>
          </div>
        </form>
      )}

      {/* Feed List */}
      <div className="space-y-4">
        {posts.map((post) => (
          <article
            key={post.id}
            className="bg-[#171b26] border border-[#2a2e39] hover:border-[#434656] rounded-3xl p-6 transition-all shadow-xl space-y-4"
          >
            {/* Post Header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img
                  src={post.avatar}
                  alt={post.author}
                  className="w-10 h-10 rounded-full object-cover border border-[#434656]"
                />
                <div>
                  <div className="font-bold text-sm text-white">{post.author}</div>
                  <div className="text-xs text-[#a3a8b8]">{post.time}</div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-white bg-[#262a35] px-3 py-1 rounded-full border border-[#434656]">
                  {post.symbol}
                </span>
                <span
                  className={`text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 ${
                    post.sentiment === 'Bullish'
                      ? 'bg-[#22c55e]/15 text-[#22c55e] border border-[#22c55e]/30'
                      : 'bg-[#ef4444]/15 text-[#ef4444] border border-[#ef4444]/30'
                  }`}
                >
                  {post.sentiment === 'Bullish' ? (
                    <TrendingUp className="w-3.5 h-3.5" />
                  ) : (
                    <TrendingDown className="w-3.5 h-3.5" />
                  )}
                  {post.sentiment}
                </span>
              </div>
            </div>

            {/* Post Content */}
            <div>
              <h2 className="text-lg font-bold text-white mb-2">{post.title}</h2>
              <p className="text-sm text-[#a3a8b8] leading-relaxed">{post.body}</p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-6 pt-3 border-t border-[#2a2e39] text-xs font-semibold text-[#a3a8b8]">
              <button
                onClick={() => handleLike(post.id)}
                className="flex items-center gap-1.5 hover:text-[#22c55e] transition-colors"
              >
                <ThumbsUp className="w-4 h-4" />
                <span>{post.likes} Likes</span>
              </button>
              <div className="flex items-center gap-1.5 hover:text-white">
                <MessageSquare className="w-4 h-4" />
                <span>{post.comments} Comments</span>
              </div>
              <button className="flex items-center gap-1.5 hover:text-[#2962ff] transition-colors ml-auto">
                <Share2 className="w-4 h-4" />
                <span>Share</span>
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
