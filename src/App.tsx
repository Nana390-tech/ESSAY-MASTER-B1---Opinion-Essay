import React, { useState, useEffect } from "react";
import { UserProgress, TabId } from "./types";
import { CONNECTING_WORDS, INITIAL_DRAFT } from "./data/lessonsData";
import Dashboard from "./components/Dashboard";
import PlanActivity from "./components/PlanActivity";
import IntroductionActivity from "./components/IntroductionActivity";
import SpellingDetective from "./components/SpellingDetective";
import GrammarLab from "./components/GrammarLab";
import VocabularySpelling from "./components/VocabularySpelling";
import EssayStudio from "./components/EssayStudio";
import Graduation from "./components/Graduation";
import { Star, Milestone, Compass, Award, FileText, CheckCircle2 } from "lucide-react";

export default function App() {
  // Try to restore user session from localStorage
  const [progress, setProgress] = useState<UserProgress>(() => {
    try {
      const persisted = localStorage.getItem("opinion_essay_builder_session_v1");
      if (persisted) {
        return JSON.parse(persisted);
      }
    } catch (e) {
      console.warn("Storage loading failed, starting afresh:", e);
    }
    return {
      currentTab: "road-map",
      completedExercises: {},
      scores: {},
      stars: 0,
      essayTopic: "electric-cars",
      essayDraft: { ...INITIAL_DRAFT },
      studentName: "",
      certificateEarned: false
    };
  });

  // Save changes to localStorage on any state shift
  useEffect(() => {
    try {
      localStorage.setItem("opinion_essay_builder_session_v1", JSON.stringify(progress));
    } catch (e) {
      console.warn("Failed persisting session state:", e);
    }
  }, [progress]);

  const activeTab = (progress.currentTab || "road-map") as TabId;

  const setTab = (newTab: TabId) => {
    setProgress((prev) => ({ ...prev, currentTab: newTab }));
  };

  const handleExerciseComplete = (tabName: string, earnedStars: number) => {
    setProgress((prev) => {
      const updatedDone = { ...prev.completedExercises, [tabName]: true };
      const nextStars = prev.completedExercises[tabName] ? prev.stars : prev.stars + earnedStars;
      return {
        ...prev,
        completedExercises: updatedDone,
        stars: nextStars
      };
    });
  };

  const handleAddStars = (stars: number) => {
    setProgress((prev) => ({
      ...prev,
      stars: prev.stars + stars
    }));
  };

  const setDraftState = (updater: any) => {
    setProgress((prev) => {
      const nextDraft = typeof updater === "function" ? updater(prev.essayDraft) : updater;
      return {
        ...prev,
        essayDraft: nextDraft
      };
    });
  };

  const setStudentName = (name: string) => {
    setProgress((prev) => ({ ...prev, studentName: name }));
  };

  const setEssayTopic = (topic: string) => {
    setProgress((prev) => ({ ...prev, essayTopic: topic }));
  };

  const handleIssueCertificate = () => {
    setProgress((prev) => ({ ...prev, certificateEarned: true }));
  };

  return (
    <div id="app-container" className="min-h-screen bg-[#FFF9F2] text-[#2D3436] font-sans flex flex-col justify-between">
      {/* Visual Navigation Header wrapper */}
      <header className="bg-white border-b-4 border-[#FF6B6B] sticky top-0 z-50 shadow-sm print:hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            {/* Vibrant Palette E-learning block */}
            <div className="w-10 h-10 bg-[#4ECDC4] rounded-xl flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transform -rotate-3">
              <span className="text-white font-black text-xl font-display">🛣️</span>
            </div>
            <div>
              <span className="text-lg font-black tracking-tight block text-[#2D3436] font-display">ESSAY MASTER <span className="text-[#FF6B6B]">B1</span></span>
              <span className="text-[10px] text-gray-500 block font-bold leading-none uppercase tracking-wider">On the Road Pathways ESL Workbook</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1.5 bg-[#FFE66D] px-4 py-2 rounded-xl border-2 border-black text-[#2D3436] font-black font-mono shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] select-none">
              <Star className="w-4 h-4 fill-amber-500 stroke-black animate-pulse" />
              <span className="text-xs tracking-wider">{progress.stars} STARS</span>
            </div>

            {progress.studentName && (
              <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-extrabold text-[#2D3436] bg-[#FF8E72]/15 border-2 border-black px-3.5 py-1.5 rounded-xl font-sans shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                🎓 {progress.studentName}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Container workspace */}
      <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex-1 flex flex-col gap-8">
        {/* Navigation sub-rail */}
        <div className="bg-white border-3 border-black p-3 rounded-2xl flex flex-wrap items-center gap-2 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] print:hidden">
          <button
            onClick={() => setTab("road-map")}
            className={`flex items-center gap-1.5 text-xs font-bold px-4 py-3 rounded-xl cursor-pointer transition-all border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] ${
              activeTab === "road-map"
                ? "bg-[#4ECDC4] text-white -translate-y-[2px]"
                : "bg-white text-[#2D3436] hover:bg-gray-50 hover:translate-y-[-1px]"
            }`}
          >
            <Compass className="w-4 h-4 text-current" /> Highway Track
          </button>

          <span className="hidden md:inline text-black/20 self-center font-bold px-1 text-xl">/</span>

          {[
            { id: "paragraph-plan" as TabId, label: "1. The Plan" },
            { id: "intro-hook" as TabId, label: "2. The Intro" },
            { id: "reasons-my" as TabId, label: "3. Spelling Audits" },
            { id: "conclusion-conditional" as TabId, label: "4. The Grammar" },
            { id: "vocabulary-spelling" as TabId, label: "5. Vocab & Spelling" },
            { id: "essay-studio" as TabId, label: "6. Draft Studio" }
          ].map((item) => {
            const solved = progress.completedExercises[item.id];
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setTab(item.id)}
                className={`text-xs font-black px-3.5 py-3 rounded-xl cursor-pointer transition-all border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 ${
                  isActive
                    ? "bg-[#FF6B6B] text-white -translate-y-[2px]"
                    : "bg-white text-[#2D3436] hover:bg-gray-50 hover:translate-y-[-1px]"
                }`}
              >
                <span>{item.label}</span>
                {solved && <span className="bg-[#4ECDC4] text-white text-[9px] px-1 py-0.2 rounded font-black border border-black">✓</span>}
              </button>
            );
          })}

          <span className="hidden md:inline text-black/20 self-center font-bold px-1 text-xl">/</span>

          <button
            onClick={() => setTab("graduation")}
            className={`flex items-center gap-1.5 text-xs font-black px-4 py-3 rounded-xl transition-all border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
              activeTab === "graduation"
                ? "bg-[#FFE66D] text-[#2D3436] -translate-y-[2px]"
                : "bg-amber-100/40 text-amber-900 hover:bg-amber-100 hover:translate-y-[-1px]"
            }`}
          >
            <Award className="w-4 h-4" /> Graduation Cert
          </button>
        </div>

        {/* Dynamic component workspace content */}
        <div id="tab-viewport" className="tab-pane-container min-h-[480px]">
          {activeTab === "road-map" && (
            <Dashboard
              currentTab={activeTab}
              setCurrentTab={setTab}
              completedExercises={progress.completedExercises}
              starsCount={progress.stars}
            />
          )}

          {activeTab === "paragraph-plan" && (
            <PlanActivity
              onComplete={(sc) => handleExerciseComplete("paragraph-plan", sc)}
              onAddStars={handleAddStars}
            />
          )}

          {activeTab === "intro-hook" && (
            <IntroductionActivity
              onComplete={(sc) => handleExerciseComplete("intro-hook", sc)}
              onAddStars={handleAddStars}
            />
          )}

          {activeTab === "reasons-my" && (
            <SpellingDetective
              onComplete={(sc) => handleExerciseComplete("reasons-my", sc)}
              onAddStars={handleAddStars}
            />
          )}

          {activeTab === "conclusion-conditional" && (
            <GrammarLab
              onComplete={(sc) => handleExerciseComplete("conclusion-conditional", sc)}
              onAddStars={handleAddStars}
            />
          )}

          {activeTab === "vocabulary-spelling" && (
            <VocabularySpelling
              onComplete={(sc) => handleExerciseComplete("vocabulary-spelling", sc)}
              onAddStars={handleAddStars}
            />
          )}

          {activeTab === "essay-studio" && (
            <EssayStudio
              onComplete={(sc) => handleExerciseComplete("essay-studio", sc)}
              onAddStars={handleAddStars}
              draftState={progress.essayDraft}
              setDraftState={setDraftState}
              userTopic={progress.essayTopic}
              setUserTopic={setEssayTopic}
            />
          )}

          {activeTab === "graduation" && (
            <Graduation
              onComplete={handleIssueCertificate}
              starsCount={progress.stars}
              studentName={progress.studentName}
              setStudentName={setStudentName}
              essayTopic={progress.essayTopic}
            />
          )}
        </div>
      </main>

      {/* Visual, non-cluttered informational study footer with Gary and Nazila credit */}
      <footer className="bg-slate-900 text-slate-400 py-6 text-center border-t border-slate-800 text-xs print:hidden">
        <div className="max-w-7xl mx-auto px-4 space-y-1.5 font-sans">
          <p>
            Curriculum content adapted from **Gary Pathare (DMC Foundations)**, prepared for ESL classroom success.
          </p>
          <p className="text-slate-500">
            Interactive digital learning system. Earn certifications upon compiling a flawless 250+ word essay draft.
          </p>
          <p className="text-slate-500 font-semibold tracking-wide text-[11px] pt-1">
            Designed by: Nazila Motahari.
          </p>
        </div>
      </footer>
    </div>
  );
}
