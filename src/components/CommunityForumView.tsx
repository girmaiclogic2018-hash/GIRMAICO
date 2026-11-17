import React, { useState } from 'react';
import { MessageSquare, ThumbsUp, Send, User, MapPin, Sparkles, PlusCircle } from 'lucide-react';
import { FarmerProfile, LanguageCode } from '../types';
import { translations } from '../translations';

interface CommunityForumViewProps {
  profile: FarmerProfile;
  currentLang: LanguageCode;
}

interface Post {
  id: string;
  author: string;
  region: string;
  crop: string;
  content: string;
  likes: number;
  timestamp: string;
  replies: { author: string; role: string; content: string }[];
}

export const CommunityForumView: React.FC<CommunityForumViewProps> = ({ profile, currentLang }) => {
  const t = translations[currentLang] || translations.en;
  const [posts, setPosts] = useState<Post[]>([
    {
      id: 'post-1',
      author: 'Alemayehu Tadesse',
      region: 'Amhara (Debre Markos)',
      crop: 'Teff',
      content: 'We had timely Kremt rainfall this season! Implementing camber bed drainage helped prevent waterlogging in my vertisols Teff field. Highly recommend checking soil drainage before heavy downpours.',
      likes: 34,
      timestamp: '2 hours ago',
      replies: [
        { author: 'Dr. Tadesse Bekele (Agronomist)', role: 'Expert', content: 'Excellent practice Alemayehu. Camber beds are vital for surface runoff management in heavy clay soils.' }
      ]
    },
    {
      id: 'post-2',
      author: 'Ayantu Lemma',
      region: 'Oromia (Adama)',
      crop: 'Maize',
      content: 'Is anyone noticing early armyworm symptoms in their maize canopy? What organic or biological controls are you using successfully?',
      likes: 19,
      timestamp: '5 hours ago',
      replies: [
        { author: 'Girma Mulugeta', role: 'Farmer', content: 'Yes Ayantu! Neem oil spray has worked very well for my neighbor in the early stage.' }
      ]
    }
  ]);

  const [newContent, setNewContent] = useState('');
  const [selectedCropTag, setSelectedCropTag] = useState(profile.primaryCrop);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newContent.trim()) return;

    const post: Post = {
      id: 'post-' + Date.now(),
      author: profile.name,
      region: `${profile.region} (${profile.woreda})`,
      crop: selectedCropTag,
      content: newContent,
      likes: 1,
      timestamp: 'Just now',
      replies: []
    };

    setPosts([post, ...posts]);
    setNewContent('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-12">
      
      {/* Header */}
      <div className="bg-slate-900 border border-emerald-800/40 rounded-3xl p-6 sm:p-8 shadow-xl flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <MessageSquare className="w-7 h-7 text-emerald-400" />
            Farmer Community & Expert Forum
          </h1>
          <p className="text-sm text-slate-300 mt-1">
            Exchange advice, share local farming successes, and ask regional agronomists.
          </p>
        </div>
      </div>

      {/* New Post Box */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
        <h3 className="text-sm font-bold text-white flex items-center gap-2">
          <PlusCircle className="w-4 h-4 text-emerald-400" />
          Share with Your Farming Community
        </h3>

        <form onSubmit={handleCreatePost} className="space-y-3">
          <textarea
            value={newContent}
            onChange={(e) => setNewContent(e.target.value)}
            placeholder="Ask a question or share a farming success story..."
            className="w-full bg-slate-800 border border-slate-700 rounded-2xl p-4 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-emerald-500"
            rows={3}
            required
          />

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <span className="text-xs text-slate-400">Crop Tag:</span>
              <select
                value={selectedCropTag}
                onChange={(e) => setSelectedCropTag(e.target.value)}
                className="bg-slate-800 border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-slate-200"
              >
                <option value="Teff">Teff (ጤፍ)</option>
                <option value="Maize">Maize (በቆሎ)</option>
                <option value="Coffee">Coffee (ቡና)</option>
                <option value="Wheat">Wheat (ስንዴ)</option>
                <option value="Enset">Enset (እንሰት)</option>
              </select>
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-500 hover:to-emerald-600 text-white font-semibold text-xs flex items-center gap-2 shadow-lg transition"
            >
              <Send className="w-4 h-4" /> Post to Community
            </button>
          </div>
        </form>
      </div>

      {/* Posts Stream */}
      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/40 flex items-center justify-center text-emerald-300 font-bold">
                  {post.author[0]}
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white">{post.author}</h4>
                  <p className="text-xs text-slate-400 flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-amber-400" /> {post.region} • <span className="text-emerald-400 font-semibold">{post.crop}</span>
                  </p>
                </div>
              </div>
              <span className="text-xs text-slate-500">{post.timestamp}</span>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">
              {post.content}
            </p>

            <div className="flex items-center gap-4 pt-2">
              <button 
                onClick={() => setPosts(posts.map(p => p.id === post.id ? { ...p, likes: p.likes + 1 } : p))}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold border border-slate-700 transition"
              >
                <ThumbsUp className="w-3.5 h-3.5 text-emerald-400" /> {post.likes} Helpful
              </button>
            </div>

            {/* Replies */}
            {post.replies.length > 0 && (
              <div className="pl-4 sm:pl-6 border-l-2 border-emerald-600/50 space-y-3 pt-2">
                {post.replies.map((reply, idx) => (
                  <div key={idx} className="bg-slate-800/70 border border-slate-700/60 rounded-2xl p-4 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-emerald-300">{reply.author}</span>
                      <span className="text-[10px] bg-emerald-950 text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-700">{reply.role}</span>
                    </div>
                    <p className="text-xs text-slate-200">{reply.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

    </div>
  );
};
