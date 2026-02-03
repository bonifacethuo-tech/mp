
import React, { useState, useEffect } from 'react';
import CreatorView from './components/CreatorView';
import RecipientView from './components/RecipientView';
import HeartBackground from './components/HeartBackground';

const App: React.FC = () => {
  const [route, setRoute] = useState<{ type: 'CREATOR' | 'RECIPIENT'; id?: string; question?: string }>({ type: 'CREATOR' });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/love/')) {
        const parts = hash.split('/');
        const idWithQuery = parts[2];
        const [id, queryStr] = idWithQuery.split('?');
        
        // Extract question from query string
        const params = new URLSearchParams(queryStr || '');
        const encodedQ = params.get('q');
        let question = 'Will you be my Valentine?';
        
        if (encodedQ) {
          try {
            question = decodeURIComponent(atob(encodedQ));
          } catch (e) {
            console.error('Failed to decode question', e);
          }
        }
        
        setRoute({ type: 'RECIPIENT', id, question });
      } else {
        setRoute({ type: 'CREATOR' });
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Initial check

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  return (
    <main className="min-h-screen w-full flex items-center justify-center p-6 relative">
      {/* Visual background layers */}
      <div className="fixed inset-0 bg-gradient-to-br from-rose-50 via-pink-50 to-lavender-50 z-[-2]" />
      <HeartBackground />
      
      {/* Animated Gradient Orb for atmosphere */}
      <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-rose-200/20 blur-[100px] rounded-full z-[-1]" />

      <div className="w-full flex justify-center z-10">
        {route.type === 'CREATOR' ? (
          <CreatorView />
        ) : (
          <RecipientView id={route.id!} question={route.question!} />
        )}
      </div>

      <footer className="fixed bottom-6 text-rose-300 text-xs font-medium uppercase tracking-[0.2em]">
        Made with ❤️ by Love Link
      </footer>
    </main>
  );
};

export default App;
