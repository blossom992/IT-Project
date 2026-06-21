import React from "react";
import FlipCard from "./FlipCard";
import front from "./assets/desktopOne.png";
import back from "./assets/desktopTwo.png";
import customizeIcon from "./assets/flashcards-customize.svg";
import scanIcon from "./assets/flashcards-scan.svg";
import starIcon from "./assets/flashcards-star.svg";

function QuoteTwo() {
  const tools = [
    {
      icon: customizeIcon,
      title: "Organize courses",
      text: "Group PDFs by session, semester, level, and course code.",
    },
    {
      icon: scanIcon,
      title: "Import PDFs",
      text: "Prepare a smooth frontend flow for uploading department materials.",
    },
    {
      icon: starIcon,
      title: "Save key cards",
      text: "Mark important converted questions for focused revision.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-[#071b4d] px-4 py-14 text-white sm:px-6 lg:px-8 lg:py-20">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(159,232,255,0.22),transparent_28%),linear-gradient(145deg,rgba(7,27,77,1),rgba(11,79,215,0.78),rgba(109,93,252,0.42))]" />
      <div className="relative">
      <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_0.9fr]">
        <FlipCard frontImage={front} backImage={back} />

        <div>
          <p className="text-sm font-black uppercase tracking-[0.18em] text-[#9fe8ff]">ASES tools</p>
          <h2 className="mt-3 text-balance text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
            A cleaner workflow for departmental revision
          </h2>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
            The frontend is ready to guide students from finding past PDFs to revising with generated
            flashcards, without making the interface feel crowded.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <button className="glass-button-dark rounded-full px-5 py-3 text-sm font-black text-white">
              Browse archive
            </button>
            <button className="glass-button-dark rounded-full px-5 py-3 text-sm font-black text-white">
              Upload material
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 grid max-w-7xl gap-4 sm:grid-cols-3 lg:mt-16">
        {tools.map((tool) => (
          <article
            key={tool.title}
            className="glass-panel rounded-[1.5rem] p-6 text-center transition hover:-translate-y-1"
          >
            <img src={tool.icon} alt="" className="mx-auto size-16" />
            <h3 className="mt-5 text-lg font-black">{tool.title}</h3>
            <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/68">{tool.text}</p>
          </article>
        ))}
      </div>
      </div>
    </section>
  );
}

export default QuoteTwo;
