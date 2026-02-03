
import React, { useState, useEffect, useCallback } from 'react';
import { getLinkStatus, incrementLinkUsage } from '../utils/storage';
import { Heart } from 'lucide-react';

interface Props {
  id: string;
  question: string;
}

const RecipientView: React.FC<Props> = ({ id, question }) => {
  const [isExpired, setIsExpired] = useState(false);
  const [viewState, setViewState] = useState<'PROPOSAL' | 'TRY_AGAIN' | 'SUCCESS'>('PROPOSAL');
  const [noButtonPos, setNoButtonPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const status = getLinkStatus(id);
    if (status.isExpired) {
      setIsExpired(true);
    } else {
      incrementLinkUsage(id);
    }
  }, [id]);

  const handleNoClick = useCallback(() => {
    setViewState('TRY_AGAIN');
  }, []);

  const handleYesClick = useCallback(() => {
    setViewState('SUCCESS');
  }, []);

  if (isExpired) {
    return (
      <div className="max-w-md w-full bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100 text-center animate-in fade-in duration-500">
        <div className="text-6xl mb-6">💔</div>
        <h1 className="text-2xl font-bold text-rose-800 mb-2">This love link has expired</h1>
        <p className="text-rose-500">Some moments are fleeting, just like this link.</p>
      </div>
    );
  }

  if (viewState === 'SUCCESS') {
    return (
      <div className="max-w-md w-full bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100 text-center animate-in zoom-in duration-700">
        <div className="flex justify-center gap-4 mb-6">
          <span className="text-5xl animate-bounce">💕</span>
          <span className="text-5xl animate-bounce [animation-delay:0.2s]">💘</span>
          <span className="text-5xl animate-bounce [animation-delay:0.4s]">💖</span>
        </div>
        <h1 className="text-5xl font-romantic text-rose-600 mb-4">I love you ❤️</h1>
        <p className="text-rose-400 font-medium">You made the right choice!</p>
      </div>
    );
  }

  if (viewState === 'TRY_AGAIN') {
    return (
      <div className="max-w-md w-full bg-white/90 backdrop-blur-md p-10 rounded-3xl shadow-2xl border border-rose-100 text-center animate-in slide-in-from-top-4 duration-300">
        <div className="text-6xl mb-6">😏</div>
        <h1 className="text-3xl font-bold text-rose-800 mb-6">Try again</h1>
        <button
          onClick={() => setViewState('PROPOSAL')}
          className="w-full py-4 bg-rose-500 text-white font-bold rounded-2xl shadow-lg hover:bg-rose-600 transition-colors"
        >
          Okay, let's try again!
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-md w-full bg-gradient-to-br from-rose-100/90 to-pink-100/90 backdrop-blur-md p-8 rounded-3xl shadow-2xl border-4 border-white animate-in zoom-in duration-500">
      <div className="text-center mb-10">
        <div className="inline-block p-4 bg-white/50 rounded-full mb-6 animate-pulse">
          <Heart className="w-12 h-12 text-rose-500 fill-rose-500" />
        </div>
        <h2 className="text-4xl font-romantic text-rose-700 leading-tight">
          {question}
        </h2>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={handleYesClick}
          className="py-6 px-8 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xl font-bold rounded-2xl shadow-xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          💖 Yes
        </button>
        <button
          onClick={handleNoClick}
          className="py-6 px-8 bg-white text-rose-500 text-xl font-bold rounded-2xl shadow-md border-2 border-rose-100 hover:bg-rose-50 active:scale-95 transition-all flex items-center justify-center gap-2"
        >
          ❌ No
        </button>
      </div>
    </div>
  );
};

export default RecipientView;
