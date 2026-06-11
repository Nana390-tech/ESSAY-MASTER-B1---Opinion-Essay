import React from "react";
import { TabId } from "../types";
import { Star, MapPin, Award, CheckCircle, Navigation, Play, Milestone } from "lucide-react";

interface DashboardProps {
  currentTab: TabId;
  setCurrentTab: (tab: TabId) => void;
  completedExercises: { [key: string]: boolean };
  starsCount: number;
}

export default function Dashboard({
  currentTab,
  setCurrentTab,
  completedExercises,
  starsCount
}: DashboardProps) {
  // Road stops config
  const highwayStops = [
    {
      id: "paragraph-plan" as TabId,
      name: "Stop 1: Paragraph Plan",
      desc: "Order 4 paragraphs and sort sentences in modular outlines.",
      miles: "10 KM",
      reward: "45 Stars"
    },
    {
      id: "intro-hook" as TabId,
      name: "Stop 2: Hook Paraphrase",
      desc: "Rephrase online learning hooks and map sentence functions.",
      miles: "25 KM",
      reward: "24 Stars"
    },
    {
      id: "reasons-my" as TabId,
      name: "Stop 3: Spelling Detective",
      desc: "Find and lock 14 critical punctuation & spelling draft mistakes.",
      miles: "50 KM",
      reward: "70 Stars"
    },
    {
      id: "conclusion-conditional" as TabId,
      name: "Stop 4: Grammar Lab",
      desc: "Practice addition, contrast, and order linking words with interactive tests.",
      miles: "75 KM",
      reward: "65 Stars"
    },
    {
      id: "vocabulary-spelling" as TabId,
      name: "Stop 5: Spelling patterns",
      desc: "Solve silent consonant riddles, twin letters, and irregular verbs.",
      miles: "90 KM",
      reward: "75 Stars"
    },
    {
      id: "essay-studio" as TabId,
      name: "Stop 6: Essay Studio",
      desc: "Draft a balanced dual opinion essay (250+ Words) on topics.",
      miles: "100 KM",
      reward: "50 Stars"
    }
  ];

  const totalExercisesCount = highwayStops.length;
  const completedCount = highwayStops.filter(stop => completedExercises[stop.id]).length;
  const progressRatio = (completedCount / totalExercisesCount) * 100;

  return (
    <div id="dashboard-root" className="space-y-12">
      {/* Banner board */}
      <div className="bg-[#4ECDC4] text-slate-900 p-6 sm:p-8 rounded-[2rem] border-4 border-black relative overflow-hidden shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]">
        {/* Abstract vector road graphics as overlay background */}
        <div className="absolute inset-x-0 bottom-0 top-1/2 bg-black/10 border-t-4 border-dashed border-white/30 pointer-events-none" />
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/20 rounded-full blur-2xl" />

        <div className="relative z-10 max-w-2xl space-y-3">
          <span className="text-xs bg-black text-white font-black tracking-widest px-3 py-1 rounded-full uppercase border border-black">
            Workbook Modules
          </span>
          <h1 id="landing-title" className="text-3xl sm:text-4xl font-black tracking-tight font-display text-white drop-shadow-[2px_2px_0px_rgba(0,0,0,1)]">
            On the Road: Essay Builder 🛣️
          </h1>
          <p className="text-slate-900 text-sm font-medium leading-relaxed max-w-xl">
            Welcome to your self-paced academic writing training! Master essay components chapter-by-chapter, fix draft mistakes, and draft a balanced opinion essay of 250+ words to prepare for your writing exam.
          </p>
        </div>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center flex flex-col justify-between">
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-sans">Total Progress</span>
          <span className="text-3xl font-black text-[#2D3436] block mt-1">{Math.round(progressRatio)}%</span>
          <div className="w-full bg-gray-150 h-4 rounded-full mt-3 border-2 border-black overflow-hidden relative">
            <div className="bg-[#FFE66D] h-full rounded-full transition-all duration-300" style={{ width: `${progressRatio}%` }} />
          </div>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block font-sans">Milestones Met</span>
          <span className="text-3xl font-black text-[#2D3436] block mt-1">{completedCount} / {totalExercisesCount}</span>
          <span className="text-xs font-bold text-[#4ECDC4] mt-1 block">Completed stops</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
          <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block">Earned Star Score</span>
          <span className="text-3xl font-black text-[#FF8E72] block mt-1 flex items-center justify-center gap-1.5 font-mono">
            <Star className="w-6 h-6 fill-[#FFE66D] stroke-black" />
            {starsCount}
          </span>
          <span className="text-xs text-gray-400 mt-1 block">Accumulate from stops</span>
        </div>

        <div className="bg-white p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div className="text-center">
            <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest block">Certificate Reward</span>
            <span className="text-xs bg-[#FF8E72]/10 border border-[#FF8E72] text-[#FF8E72] py-1 px-3 mt-1.5 inline-block font-black rounded-lg">
              {progressRatio >= 100 ? "Ready to Claim! 🎉" : "Locks till 100% stop"}
            </span>
          </div>
          <button
            onClick={() => setCurrentTab("graduation")}
            disabled={progressRatio < 100}
            className="w-full bg-[#FF6B6B] hover:bg-[#ff5555] active:translate-y-0.5 border-2 border-black disabled:opacity-50 disabled:cursor-not-allowed text-white font-black text-[10px] uppercase tracking-wider py-2 rounded-xl cursor-pointer mt-3 transition-colors shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
          >
            Claim Graduate Award
          </button>
        </div>
      </div>

      {/* Highway Map Track and Milestones description */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Interactive Track Map (Column-span 4) */}
        <div className="lg:col-span-4 bg-white rounded-[2rem] p-6 text-[#2D3436] border-4 border-black shadow-[8px_8px_0px_0px_rgba(78,205,196,1)] relative min-h-[480px]">
          <h3 id="interactive-road-map" className="text-sm font-black uppercase tracking-widest text-[#2D3436] mb-8 flex items-center gap-1.5 font-sans border-b-2 border-dashed border-gray-200 pb-3">
            <Milestone className="w-5 h-5 text-[#FF6B6B]" /> Road Track Live
          </h3>

          {/* Dotted lines highway line */}
          <div className="absolute left-1/2 top-24 bottom-12 w-2.5 bg-black transform -translate-x-1/2 border-l border-r border-dashed border-white/20" />

          {/* Stop markers */}
          <div className="relative space-y-12">
            {highwayStops.map((stop, index) => {
              const active = currentTab === stop.id;
              const solved = completedExercises[stop.id];

              return (
                <div key={stop.id} className="relative flex items-center justify-between z-10">
                  {/* Left part label */}
                  <div className="w-[42%] text-right pr-4">
                    <span className="text-[10px] text-black font-black bg-[#FFE66D] py-1 px-2.5 rounded-md border-2 border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                      {stop.miles}
                    </span>
                  </div>

                  {/* Icon point in center */}
                  <button
                    onClick={() => setCurrentTab(stop.id)}
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all cursor-pointer border-2 border-black ${
                      active
                        ? "bg-[#FF6B6B] text-white scale-110 z-20 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                        : solved
                        ? "bg-[#4ECDC4] text-white scale-100 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                        : "bg-white text-gray-400 hover:bg-gray-50 hover:text-[#2D3436]"
                    }`}
                  >
                    {solved ? (
                      <span className="text-xs font-black">✓</span>
                    ) : (
                      <span className="text-xs font-black font-mono">{index + 1}</span>
                    )}
                  </button>

                  {/* Right part label */}
                  <div className="w-[42%] pl-4 text-left">
                    <button
                      onClick={() => setCurrentTab(stop.id)}
                      className={`text-[11px] font-black tracking-tight hover:underline text-left block cursor-pointer select-none leading-tight ${
                        active ? "text-[#FF6B6B]" : solved ? "text-gray-800" : "text-gray-400 font-bold"
                      }`}
                    >
                      {stop.name.replace("Stop " + (index + 1) + ": ", "")}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right stop detail list entries (Column-span 8) */}
        <div className="lg:col-span-8 space-y-4">
          <h3 id="milestone-details-label" className="text-base font-black text-[#2D3436] mb-3 font-display">
            Curriculum Milestone Details:
          </h3>

          <div className="space-y-4">
            {highwayStops.map((stop) => {
              const solved = completedExercises[stop.id];
              const active = currentTab === stop.id;

              return (
                <div
                  key={stop.id}
                  onClick={() => setCurrentTab(stop.id)}
                  className={`p-4 sm:p-5 rounded-2xl border-2 border-black transition-all cursor-pointer flex gap-4 ${
                    active
                      ? "bg-[#FFF9F2] shadow-[4px_4px_0px_0px_rgba(255,107,107,1)] translate-y-[-2px]"
                      : "bg-white hover:bg-[#FFF9F2] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                  }`}
                >
                  <div className={`p-3 rounded-xl border border-black flex items-center justify-center shrink-0 h-12 w-12 ${
                    active ? "bg-[#FFE66D]" : "bg-gray-50"
                  }`}>
                    <Navigation className={`w-5 h-5 text-black ${active ? "animate-bounce" : ""}`} />
                  </div>

                  <div className="flex-1 space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black text-[#2D3436] font-display">{stop.name}</span>
                      <span className="text-[10px] text-black bg-[#FFE66D] border border-black px-2.5 py-0.5 rounded-lg font-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                        {stop.reward}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 font-medium leading-relaxed">{stop.desc}</p>
                    <div className="flex items-center gap-2.5 pt-1.5 text-[10px]">
                      <span className={`font-bold uppercase tracking-wider ${solved ? "text-emerald-600" : "text-[#FF8E72]"}`}>
                        {solved ? "✓ Solved" : "• Needs study"}
                      </span>
                      <span className="text-gray-300 font-bold">|</span>
                      <span className="text-gray-400 font-bold">Stop Position: {stop.miles}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
