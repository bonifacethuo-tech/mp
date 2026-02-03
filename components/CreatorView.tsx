
import React, { useState } from 'react';
import { Heart, Send, Copy, Check } from 'lucide-react';

const CreatorView: React.FC = () => {
  const [question, setQuestion] = useState('Will you be my Valentine?');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);

  const generateLink = () => {
    const id = Math.random().toString(36).substring(2, 9);
    // We encode the question in the hash to make it "shareable" across devices
    // despite using localStorage for click tracking simulation.
    const encodedQuestion = btoa(encodeURIComponent(question));
    const url = `${window.location.origin}${window.location.pathname}#/love/${id}?q=${encodedQuestion}`;
    setGeneratedLink(url);
    setCopied(false);
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="max-w-md w-full bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-2xl border border-rose-100 animate-in fade-in zoom-in duration-500">
      <div className="text-center mb-8">
        <div className="inline-block p-3 bg-rose-100 rounded-full mb-4">
          <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
        </div>
        <h1 className="text-3xl font-bold text-rose-600 mb-2 font-romantic">Love Link</h1>
        <p className="text-rose-400">Create a special moment for your favorite person</p>
      </div>

      {!generatedLink ? (
        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-rose-700 mb-2">Your Romantic Question</label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="w-full p-4 rounded-2xl border-2 border-rose-100 focus:border-rose-300 focus:outline-none text-rose-700 transition-colors resize-none h-32"
              placeholder="e.g. Will you be my Valentine?"
            />
          </div>
          <button
            onClick={generateLink}
            className="w-full py-4 px-6 bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold rounded-2xl shadow-lg shadow-rose-200 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 group"
          >
            Generate My Love Link
            <Send className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      ) : (
        <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500">
          <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
            <p className="text-xs font-bold text-rose-400 uppercase tracking-wider mb-2">Shareable Link</p>
            <p className="text-rose-700 break-all text-sm font-medium mb-4">{generatedLink}</p>
            <button
              onClick={copyToClipboard}
              className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 transition-all ${
                copied ? 'bg-green-500 text-white' : 'bg-rose-100 text-rose-600 hover:bg-rose-200'
              }`}
            >
              {copied ? (
                <>
                  <Check className="w-5 h-5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-5 h-5" />
                  Copy Link
                </>
              )}
            </button>
          </div>
          <div className="text-center p-4 bg-amber-50 rounded-xl border border-amber-100">
            <p className="text-xs text-amber-700">
              ⚠️ Note: This link will expire after <strong>3 views</strong>. Use it wisely! 💖
            </p>
          </div>
          <button
            onClick={() => setGeneratedLink('')}
            className="w-full text-rose-400 hover:text-rose-600 text-sm font-medium transition-colors"
          >
            Create Another Link
          </button>
        </div>
      )}
    </div>
  );
};

export default CreatorView;
