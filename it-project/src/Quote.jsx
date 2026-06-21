import React, { useEffect, useState } from "react";
import QuizletFlashcard from "./flashcard";
import "./animations.css";
import heroBackground from "./assets/Landing-Page-bg.png";
import creationIcon from "./assets/flashcards-creation.svg";
import examIcon from "./assets/flashcards-exam.svg";
import studyIcon from "./assets/flashcards-study.svg";

function IntroSplash({ onFinish }) {
  useEffect(() => {
    const timer = setTimeout(() => onFinish(), 1300);
    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#071b4d] text-white">
      <div
        className="flex flex-col items-center justify-center space-y-4"
        style={{
          animation: "introIn 0.6s ease-out forwards, introOut 0.6s ease-out 0.85s forwards",
        }}
      >
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">ASES Vault</h1>
        <p className="text-lg opacity-80">Past papers, PDFs, and smarter revision.</p>
      </div>
    </div>
  );
}

function Quote() {
  const cards = [
    {
      question: "What is software engineering?",
      answer: "The disciplined process of designing, building, testing, and maintaining software systems.",
    },
    {
      question: "Why use past questions?",
      answer: "They reveal exam patterns, repeated concepts, and the depth of answers lecturers expect.",
    },
    {
      question: "What can PDF-to-flashcards help with?",
      answer: "It turns long notes and handouts into quick questions you can revise anywhere.",
    },
  ];

  const [showSplash, setShowSplash] = useState(true);
  const [animateHero, setAnimateHero] = useState(false);
  const [animateCards, setAnimateCards] = useState(false);
  const [bgY, setBgY] = useState(0);

  useEffect(() => {
    if (!showSplash) {
      const heroTimer = setTimeout(() => setAnimateHero(true), 100);
      const cardTimer = setTimeout(() => setAnimateCards(true), 700);
      return () => {
        clearTimeout(heroTimer);
        clearTimeout(cardTimer);
      };
    }
  }, [showSplash]);

  useEffect(() => {
    const onScroll = () => setBgY(window.scrollY * 0.18);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="relative overflow-x-hidden bg-[#f7fbff] text-slate-950">
      {showSplash && <IntroSplash onFinish={() => setShowSplash(false)} />}

      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden bg-[#071b4d] text-white">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-70"
          style={{
            backgroundImage: `url(${heroBackground})`,
            transform: `translateY(${bgY}px) scale(1.04)`,
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(7,27,77,0.96),rgba(11,79,215,0.82)_52%,rgba(109,93,252,0.72))]" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#f7fbff] to-transparent" />

        <div className="relative z-10 mx-auto grid min-h-[calc(100vh-4rem)] max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-20">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/14 px-4 py-2 text-sm font-bold text-[#eaf7ff] opacity-0 shadow-xl shadow-blue-950/10 backdrop-blur-xl"
              style={{ animation: animateHero ? "fadeSlideUp 0.6s ease-out forwards" : "" }}
            >
              <span className="size-2 rounded-full bg-[#9fe8ff]" />
              Association of Software Engineering Students
            </div>
            <h1
              className="max-w-3xl text-balance text-4xl font-black leading-[1.05] opacity-0 sm:text-5xl lg:text-6xl"
              style={{ animation: animateHero ? "fadeSlideUp 0.6s ease-out 0.1s forwards" : "" }}
            >
              One front desk for ASES study materials
            </h1>
            <p
              className="mt-6 max-w-2xl text-pretty text-base leading-8 text-white/82 opacity-0 sm:text-lg lg:text-xl"
              style={{ animation: animateHero ? "fadeSlideUp 0.6s ease-out 0.25s forwards" : "" }}
            >
              Browse departmental past PDFs, prepare with quick flashcards, and keep course resources
              organized in a calm frontend your team can connect to real data later.
            </p>
            <div
              className="mt-8 flex flex-col gap-3 opacity-0 sm:flex-row"
              style={{ animation: animateHero ? "popIn 0.45s ease-out 0.45s forwards" : "" }}
            >
              <button className="glass-button-dark rounded-full px-6 py-4 text-sm font-black text-white">
                Access past PDFs
              </button>
              <button className="glass-button-dark rounded-full px-6 py-4 text-sm font-black text-white">
                Convert to flashcards
              </button>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { icon: creationIcon, title: "Past PDF archive", text: "Find exam files by level, semester, and course." },
              { icon: examIcon, title: "Revision-ready", text: "Shape PDFs into practice prompts and quick checks." },
              { icon: studyIcon, title: "Department focused", text: "Built for ASES courses, students, and shared study." },
            ].map((item, index) => (
              <article
                key={item.title}
                className="glass-panel group rounded-[1.5rem] p-5 opacity-0 transition hover:-translate-y-1"
                style={{
                  animation: animateHero
                    ? `slideInRight 0.55s ease-out ${0.5 + index * 0.15}s forwards`
                    : "",
                }}
              >
                <div className="flex items-center gap-4">
                  <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-white shadow-lg shadow-blue-950/10 transition group-hover:rotate-3">
                    <img src={item.icon} className="size-11" alt="" />
                  </span>
                  <div>
                    <h2 className="text-lg font-black text-white">{item.title}</h2>
                    <p className="mt-1 text-sm leading-6 text-white/72">{item.text}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-black uppercase tracking-[0.18em] text-[#0b4fd7]">Frontend preview</p>
            <h2 className="mt-2 text-3xl font-black text-slate-950 sm:text-4xl">Interactive study cards</h2>
            <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
              These sample cards show how converted PDFs could feel once the backend work is connected.
            </p>
          </div>
          
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card, idx) => (
            <div
              key={card.question}
              className="opacity-0"
              style={{
                animation: animateCards ? `fadeSlideUp 0.6s ease-out ${idx * 0.15}s forwards` : "",
              }}
            >
              <QuizletFlashcard index={idx} question={card.question} answer={card.answer} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default Quote;
