import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Search, Plus, ArrowRight } from 'lucide-react';
import { getCards, updateCard, deleteCard } from '../api/axiosClient';
import Flashcard from '../components/Flashcard';

export default function DeckPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialDeckId = searchParams.get('deckId') || '';
  
  const [deckIdInput, setDeckIdInput] = useState(initialDeckId);
  const [activeDeckId, setActiveDeckId] = useState(initialDeckId);
  
  const [cards, setCards] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  const fetchCards = async (id) => {
    if (!id) return;
    try {
      setLoading(true);
      setError(null);
      const res = await getCards(id);
      setCards(res.data.data || []);
      setActiveDeckId(id);
      setSearchParams({ deckId: id });
    } catch (err) {
      setError(err.response?.data?.message || 'We couldn’t find that deck. Double check the ID or create a new one.');
      setCards([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (initialDeckId) {
      fetchCards(initialDeckId);
    }
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (deckIdInput.trim()) {
      fetchCards(deckIdInput.trim());
    }
  };

  const handleUpdateCard = async (updatedCard) => {
    try {
      setCards(cards.map(c => c.id === updatedCard.id ? updatedCard : c));
      await updateCard(activeDeckId, updatedCard.id, updatedCard);
    } catch (err) {
      fetchCards(activeDeckId);
    }
  };

  const handleDeleteCard = async (cardId) => {
    try {
      console.log(`[Frontend Delete] Attempting to delete Card ID: ${cardId} from Deck ID: ${activeDeckId}`);
      setCards(cards.filter(c => c.id !== cardId));
      
      await deleteCard(activeDeckId, cardId);
      console.log(`[Frontend Delete] Successfully deleted Card ID: ${cardId}`);
    } catch (err) {
      console.error("[Frontend Delete] Error deleting card:", err);
      fetchCards(activeDeckId);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 md:py-20 w-full animate-in fade-in duration-500">

      <div className="max-w-2xl mb-12 space-y-5">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-zinc-900 dark:text-zinc-50">
          Your Knowledge Base
        </h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-base md:text-lg leading-relaxed">
          Access your flashcards by entering your deck's unique identifier. Need to start fresh? Try a new valid UUID.
        </p>
        
        <form onSubmit={handleSearch} className="flex flex-col sm:flex-row gap-3 pt-2">
          <div className="relative w-full sm:w-80 group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-zinc-400 group-focus-within:text-emerald-500 transition-colors" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-4 py-2.5 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-md text-sm shadow-sm placeholder-zinc-400 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-all text-zinc-900 dark:text-zinc-100"
              placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
              value={deckIdInput}
              onChange={(e) => setDeckIdInput(e.target.value)}
            />
          </div>
          <button
            type="submit"
            disabled={loading || !deckIdInput.trim()}
            className="flex items-center justify-center px-5 py-2.5 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-zinc-200 text-zinc-50 dark:text-zinc-900 text-sm font-medium rounded-md transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm active:scale-[0.98]"
          >
            {loading ? 'Searching...' : 'Load Deck'}
          </button>
        </form>
      </div>

      {error && (
        <div className="mb-10 pl-4 border-l-2 border-red-500/50 text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}

      {activeDeckId && !loading && !error && (
        <div className="pt-8 border-t border-zinc-200 dark:border-zinc-800 animate-in slide-in-from-bottom-2 duration-300">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="text-xs font-medium uppercase tracking-widest text-zinc-400 dark:text-zinc-500 mb-1">
                Active Deck
              </div>
              <div className="text-sm font-mono text-zinc-600 dark:text-zinc-300 select-all">
                {activeDeckId}
              </div>
            </div>
            <button
              onClick={() => navigate(`/create?deckId=${activeDeckId}`)}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-emerald-700 bg-emerald-50 hover:bg-emerald-100 dark:text-emerald-400 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/40 rounded-md transition-colors"
            >
              <Plus size={16} />
              New Card
            </button>
          </div>

          {cards.length === 0 ? (
            <div className="py-12 flex flex-col items-start max-w-md">
              <h3 className="text-lg font-medium text-zinc-900 dark:text-zinc-100 mb-2">It's quiet here.</h3>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6 leading-relaxed">
                This deck doesn't have any flashcards yet. Draft your first question to get started.
              </p>
              <button
                onClick={() => navigate(`/create?deckId=${activeDeckId}`)}
                className="flex items-center gap-2 text-sm font-medium text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 dark:hover:text-emerald-300 transition-colors group"
              >
                Draft first card <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
              {cards.map((card, index) => (
                <Flashcard 
                  key={card.id} 
                  card={card} 
                  deckId={activeDeckId} 
                  onUpdate={handleUpdateCard}
                  onDelete={handleDeleteCard}
                  index={index}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
