import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Pencil, Trash2, Check, X } from 'lucide-react';

export default function Flashcard({ card, onUpdate, onDelete, index }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editQuestion, setEditQuestion] = useState(card.question);
  const [editAnswer, setEditAnswer] = useState(card.answer);

  const handleFlip = (e) => {
    if (isEditing) return;
    if (e.target.closest('button') || e.target.closest('input') || e.target.closest('textarea')) return;
    setIsFlipped(!isFlipped);
  };

  const handleUpdate = () => {
    if (!editQuestion.trim() || !editAnswer.trim()) return;
    onUpdate({ ...card, question: editQuestion, answer: editAnswer });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditQuestion(card.question);
    setEditAnswer(card.answer);
    setIsEditing(false);
  };

  // Add subtle imperfection via rotation based on index
  const rotation = index % 2 === 0 ? 'hover:rotate-0' : 'hover:-rotate-0';

  return (
    <div className="w-full h-64 perspective-1000 group relative">
      <motion.div
        className={`w-full h-full relative preserve-3d cursor-pointer ${rotation} transition-transform duration-300`}
        animate={{ rotateY: isFlipped && !isEditing ? 180 : 0 }}
        transition={{ type: "spring", stiffness: 220, damping: 25 }}
        onClick={handleFlip}
      >
        {/* Front side */}
        <div className="absolute w-full h-full backface-hidden bg-white dark:bg-zinc-900 rounded-[0.5rem] shadow-sm group-hover:shadow-md border border-zinc-200 dark:border-zinc-800 p-6 flex flex-col justify-between overflow-y-auto transition-shadow duration-300">
          {isEditing ? (
            <div className="w-full h-full flex flex-col gap-3 justify-center">
              <label className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest -mb-1">Question</label>
              <textarea 
                className="w-full p-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded bg-transparent focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none text-zinc-900 dark:text-zinc-100"
                value={editQuestion}
                onChange={(e) => setEditQuestion(e.target.value)}
                rows={2}
                autoFocus
              />
              <label className="text-[10px] text-zinc-400 font-semibold uppercase tracking-widest mt-1 -mb-1">Answer</label>
              <textarea 
                className="w-full p-2.5 text-sm border border-zinc-200 dark:border-zinc-800 rounded bg-transparent focus:ring-1 focus:ring-emerald-500 focus:border-emerald-500 outline-none resize-none text-zinc-900 dark:text-zinc-100"
                value={editAnswer}
                onChange={(e) => setEditAnswer(e.target.value)}
                rows={2}
              />
            </div>
          ) : (
            <>
               <div className="flex-1 flex flex-col pt-4">
                 <h3 className="text-zinc-800 dark:text-zinc-200 text-[15px] font-medium leading-relaxed">
                   {card.question}
                 </h3>
               </div>
               <div className="flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                 <span className="text-xs text-zinc-400 dark:text-zinc-600 font-medium">Flip to reveal</span>
               </div>
            </>
          )}

          {/* Action buttons embedded in the corner */}
          <div className="absolute top-4 right-4 flex gap-1 bg-white/80 dark:bg-zinc-900/80 backdrop-blur-sm rounded opacity-0 group-hover:opacity-100 focus-within:opacity-100 transition-opacity duration-200">
            {isEditing ? (
              <>
                <button 
                  onClick={handleUpdate}
                  className="p-1.5 text-emerald-600 hover:bg-emerald-50 dark:hover:bg-emerald-900/30 rounded transition-colors"
                  title="Save"
                >
                  <Check size={14} strokeWidth={2.5}/>
                </button>
                <button 
                  onClick={handleCancel}
                  className="p-1.5 text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded transition-colors"
                  title="Cancel"
                >
                  <X size={14} strokeWidth={2.5}/>
                </button>
              </>
            ) : (
              <>
                <button 
                  onClick={(e) => { e.stopPropagation(); setIsEditing(true); }}
                  className="p-1.5 text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 dark:hover:text-zinc-200 dark:hover:bg-zinc-800 rounded transition-colors"
                  title="Edit"
                >
                  <Pencil size={14} />
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDelete(card.id); }}
                  className="p-1.5 text-zinc-400 hover:text-red-600 hover:bg-red-50 dark:hover:text-red-400 dark:hover:bg-red-900/20 rounded transition-colors"
                  title="Delete"
                >
                  <Trash2 size={14} />
                </button>
              </>
            )}
          </div>
        </div>

        {/* Back side */}
        <div className="absolute w-full h-full backface-hidden bg-zinc-50 dark:bg-zinc-800/50 rounded-[0.5rem] shadow-sm border border-zinc-200 dark:border-zinc-700 p-6 flex flex-col justify-between overflow-y-auto [transform:rotateY(180deg)]">
           <div className="flex-1 flex flex-col pt-4">
             <div className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-500 uppercase tracking-widest mb-3">Answer</div>
             <p className="text-zinc-700 dark:text-zinc-300 text-[15px] leading-relaxed">
               {card.answer}
             </p>
           </div>
           
           <div className="flex items-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <span className="text-xs text-zinc-400 dark:text-zinc-500 font-medium">Flip back</span>
           </div>
        </div>
      </motion.div>
    </div>
  );
}
