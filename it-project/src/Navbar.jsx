import React, { useState } from "react";
import MenuPortal from "./MenuPortal";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/50 bg-white/78 text-slate-950 shadow-sm shadow-blue-950/5 backdrop-blur-2xl">
      <nav className="mx-auto flex min-h-16 w-full max-w-7xl items-center gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <button
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen(true)}
          className="glass-button grid size-11 shrink-0 place-items-center rounded-full text-[#0b4fd7] focus:outline-none focus:ring-2 focus:ring-[#6d5dfc]/35"
        >
          <svg
            className="size-6"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            aria-hidden="true"
          >
            <path d="M4 6h16" />
            <path d="M4 12h16" />
            <path d="M4 18h16" />
          </svg>
        </button>

        <a href="#" className="hidden min-w-fit text-xl font-black tracking-tight text-[#071b4d] sm:block">
          ASES Vault
        </a>

        <div className="relative min-w-0 flex-1 sm:mx-4">
          <input
            type="text"
            className="h-11 w-full rounded-full border border-blue-100/80 bg-white/82 px-4 pl-11 text-sm font-semibold text-slate-900 shadow-inner shadow-blue-950/5 outline-none transition placeholder:text-slate-400 focus:border-[#6d5dfc]/55 focus:ring-4 focus:ring-[#6d5dfc]/15"
            placeholder="Search courses, past PDFs, flashcards"
          />
          <svg
            className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-slate-400"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.3-4.3" />
          </svg>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            aria-label="Create flashcard set"
            className="glass-button grid size-11 place-items-center rounded-full text-[#0b4fd7] focus:outline-none focus:ring-2 focus:ring-[#6d5dfc]/35"
          >
            <svg
              className="size-5"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2.5"
              aria-hidden="true"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </button>
          <button className="glass-button hidden rounded-full px-5 py-2.5 text-sm font-black text-[#071b4d] sm:inline-flex">
            Upload PDF
          </button>
        </div>
      </nav>

      <MenuPortal isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  );
}

export default Navbar;

