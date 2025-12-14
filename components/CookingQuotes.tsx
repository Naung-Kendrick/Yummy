import React, { useEffect, useState } from 'react';

export const CookingQuotes: React.FC = () => {
  const QUOTES: { text: string; author?: string }[] = [
    { text: "Cooking is like love — it should be entered into with abandon or not at all.", author: 'Harriet van Horne' },
    { text: "No one is born a great cook, one learns by doing.", author: 'Julia Child' },
    { text: "People who love to eat are always the best people.", author: 'Julia Child' },
    { text: "The only real stumbling block is fear of failure. In cooking you've got to have a what-the-hell attitude.", author: 'Julia Child' },
    { text: "A recipe has no soul. You, as the cook, must bring soul to the recipe.", author: 'Thomas Keller' },
    { text: "Good food is the foundation of genuine happiness.", author: 'Auguste Escoffier' }
  ];

  const [idx, setIdx] = useState(() => Math.floor(Math.random() * QUOTES.length));

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % QUOTES.length), 6000);
    return () => clearInterval(t);
  }, []);

  const next = () => setIdx(i => (i + 1) % QUOTES.length);

  return (
    <div className="w-full mt-6">
      <div className="mx-auto max-w-full sm:max-w-[1100px] p-4 sm:p-6 rounded-2xl border border-stone-100 bg-orange-50 shadow-sm flex flex-col sm:flex-row items-center sm:justify-between gap-4">
        <div className="flex-1">
          <p className="text-stone-800 italic font-serif text-base sm:text-xl">“{QUOTES[idx].text}”</p>
          {QUOTES[idx].author && (
            <p className="mt-2 text-sm text-stone-500">— {QUOTES[idx].author}</p>
          )}
        </div>
        <div className="flex-shrink-0 mt-3 sm:mt-0">
          <button
            onClick={next}
            className="px-3 py-1 text-sm bg-white border border-stone-200 rounded-md font-bold text-orange-600 hover:bg-orange-500 hover:text-white transition-colors"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
