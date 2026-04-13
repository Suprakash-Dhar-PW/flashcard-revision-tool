import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Loader2, ArrowLeft } from 'lucide-react';
import { createCard } from '../api/axiosClient';

export default function CreateCardPage() {
  const [searchParams] = useSearchParams();
  const initialDeckId = searchParams.get('deckId') || '';
  
  const [deckId, setDeckId] = useState(initialDeckId);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!deckId.trim() || !question.trim() || !answer.trim()) {
      setError('Missing information. Please fill out all fields.');
      return;
    }

    try {
      setLoading(true);
      setError(null);
      await createCard(deckId.trim(), {
        question: question.trim(),
        answer: answer.trim()
      });
      navigate(`/?deckId=${encodeURIComponent(deckId.trim())}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Something went wrong while saving the card.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-12 w-full animate-in fade-in duration-300">
      <button 
        onClick={() => navigate(initialDeckId ? `/?deckId=${encodeURIComponent(initialDeckId)}` : '/')}
        className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-500 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors mb-10 group"
      >
        <ArrowLeft className="group-hover:-translate-x-0.5 transition-transform" size={16} />
        Back
      </button>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50 tracking-tight">Draft a flashcard</h1>
        <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1.5">Add a new question and answer to your workspace.</p>
      </div>

      <div className="bg-white dark:bg-zinc-900 rounded-md border border-zinc-200 dark:border-zinc-800 p-6 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="p-3 bg-red-50 dark:bg-red-950/20 text-red-600 dark:text-red-400 text-sm rounded border border-red-100 dark:border-red-900/30">
              {error}
            </div>
          )}

          <div className="space-y-1.5">
            <label className="block text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
              Deck UUID
            </label>
            <input
              type="text"
              value={deckId}
              onChange={(e) => setDeckId(e.target.value)}
              className="w-full px-3 py-2 text-sm rounded bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
              placeholder="e.g. 550e8400-e29b-41d4-a716-446655440000"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
              Question (Front)
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              rows={3}
              className="w-full px-3 py-2 text-sm rounded bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors resize-y min-h-[80px]"
              placeholder="Type your question..."
            />
          </div>

          <div className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <label className="block text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                Answer (Back)
              </label>
              <span className="text-[11px] text-zinc-400 dark:text-zinc-500">Keep it concise</span>
            </div>
            <textarea
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              rows={4}
              className="w-full px-3 py-2 text-sm rounded bg-transparent border border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors resize-y min-h-[100px]"
              placeholder="Provide the core answer or definition..."
            />
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full sm:w-auto px-6 py-2 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-100 dark:hover:bg-zinc-200 dark:text-zinc-900 text-sm font-medium rounded shadow-sm flex items-center justify-center transition-all disabled:opacity-50 active:scale-[0.98]"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin mr-2" size={16} />
                  Saving...
                </>
              ) : (
                'Add Flashcard'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
