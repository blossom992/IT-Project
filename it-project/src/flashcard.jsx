import React, { useEffect, useState } from "react";

function QuizletFlashcard({ question, answer, index }) {
  const [enter, setEnter] = useState(false);
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setEnter(true), 150 + index * 120);
    return () => clearTimeout(timer);
  }, [index]);

  return (
    <button
      type="button"
      aria-label={`Flip card: ${question}`}
      className={`group h-48 w-full min-w-[15rem] cursor-pointer select-none rounded-[1.5rem] text-left transition-all duration-700 preserve-3d sm:h-56 ${
        enter ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      }`}
      style={{ zIndex: 10 - index, perspective: "1000px" }}
      onClick={() => setFlipped(!flipped)}
    >
      <div
        className={`relative h-full w-full transition-transform duration-700 preserve-3d group-hover:-translate-y-1 ${
          flipped ? "rotate-y-180" : ""
        }`}
      >
        <div className="absolute inset-0 flex flex-col justify-between rounded-[1.5rem] border border-white/40 bg-[linear-gradient(145deg,#0b4fd7,#6d5dfc)] p-6 text-white shadow-xl shadow-[#0b4fd7]/20 backface-hidden">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-[#dff7ff]">Question</span>
          <span className="text-balance text-xl font-black leading-tight sm:text-2xl">{question}</span>
          <span className="text-sm font-bold text-white/70">Tap to reveal</span>
        </div>

        <div className="absolute inset-0 flex flex-col justify-between rounded-[1.5rem] border border-blue-100 bg-white p-6 text-slate-900 shadow-xl shadow-blue-950/10 rotate-y-180 backface-hidden">
          <span className="text-xs font-black uppercase tracking-[0.18em] text-[#0b4fd7]">Answer</span>
          <span className="text-lg font-bold leading-relaxed">{answer}</span>
          <span className="text-sm font-bold text-slate-500">Tap to flip back</span>
        </div>
      </div>
    </button>
  );
}

export default QuizletFlashcard;


