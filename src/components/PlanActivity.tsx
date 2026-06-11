import React, { useState } from "react";
import { APARTMENT_ESSAY_PARTS, ParagraphPart } from "../data/lessonsData";
import { ArrowUp, ArrowDown, CheckCircle, HelpCircle, Sparkles, Star } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface PlanActivityProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
}

export default function PlanActivity({ onComplete, onAddStars }: PlanActivityProps) {
  // Activity 1: Standard Plan Matching (Initialized with blank values)
  const [planAnswers, setPlanAnswers] = useState<string[]>(["", "", "", ""]);

  const planOptions = [
    { desc: "Reasons for the opposite opinion", correctTitle: "Paragraph 3" },
    { desc: "Introduction (+ my opinion)", correctTitle: "Paragraph 1" },
    { desc: "Conclusion (+ my opinion)", correctTitle: "Paragraph 4" },
    { desc: "Reasons for my opinion", correctTitle: "Paragraph 2" }
  ];

  const [planChecked, setPlanChecked] = useState(false);
  const [planCorrect, setPlanCorrect] = useState(false);

  // Activity 2: Paragraph Sorts
  const [currentSortType, setCurrentSortType] = useState<"intro" | "reason" | "opposite" | "conclusion">("intro");
  
  // Load initial unsorted parts for current sub-group
  const getUnsortedParts = (type: "intro" | "reason" | "opposite" | "conclusion") => {
    const items = APARTMENT_ESSAY_PARTS.filter(p => p.paragraphType === type);
    const shuffled = [...items];
    if (type === "intro") {
      // Correct order is [i1, i2, i3] (Topic, Opinion, Roadmap). We scramble it to: [i3, i1, i2]
      return [shuffled[2], shuffled[0], shuffled[1]];
    } else if (type === "conclusion") {
      // Correct order is [c1, c2]. We scramble it to: [c2, c1]
      return [shuffled[1], shuffled[0]];
    } else if (type === "reason") {
      // Scramble 7 elements deterministically to be out of order
      return [shuffled[3], shuffled[5], shuffled[1], shuffled[6], shuffled[0], shuffled[4], shuffled[2]];
    } else if (type === "opposite") {
      // Scramble 6 elements deterministically to be out of order
      return [shuffled[4], shuffled[1], shuffled[5], shuffled[2], shuffled[0], shuffled[3]];
    }
    return shuffled;
  };

  const [sortedIntro, setSortedIntro] = useState<ParagraphPart[]>(getUnsortedParts("intro"));
  const [sortedReason, setSortedReason] = useState<ParagraphPart[]>(getUnsortedParts("reason"));
  const [sortedOpposite, setSortedOpposite] = useState<ParagraphPart[]>(getUnsortedParts("opposite"));
  const [sortedConclusion, setSortedConclusion] = useState<ParagraphPart[]>(getUnsortedParts("conclusion"));

  const [sortChecked, setSortChecked] = useState<{ [key: string]: boolean }>({
    intro: false,
    reason: false,
    opposite: false,
    conclusion: false,
  });

  const [sortSuccess, setSortSuccess] = useState<{ [key: string]: boolean }>({
    intro: false,
    reason: false,
    opposite: false,
    conclusion: false,
  });

  const getList = () => {
    switch (currentSortType) {
      case "intro": return sortedIntro;
      case "reason": return sortedReason;
      case "opposite": return sortedOpposite;
      case "conclusion": return sortedConclusion;
    }
  };

  const setList = (newList: ParagraphPart[]) => {
    switch (currentSortType) {
      case "intro": setSortedIntro(newList); break;
      case "reason": setSortedReason(newList); break;
      case "opposite": setSortedOpposite(newList); break;
      case "conclusion": setSortedConclusion(newList); break;
    }
  };

  const handleMove = (index: number, direction: "up" | "down") => {
    const list = [...getList()];
    if (direction === "up" && index > 0) {
      const temp = list[index];
      list[index] = list[index - 1];
      list[index - 1] = temp;
    } else if (direction === "down" && index < list.length - 1) {
      const temp = list[index];
      list[index] = list[index + 1];
      list[index + 1] = temp;
    }
    setList(list);
    // Reset check status for the active paragraph sorting
    setSortChecked(prev => ({ ...prev, [currentSortType]: false }));
  };

  const checkPlanMatching = () => {
    const isCorrect = planAnswers.every((ans, idx) => {
      return ans === planOptions[idx].correctTitle;
    });

    setPlanChecked(true);
    setPlanCorrect(isCorrect);
    if (isCorrect) {
      onAddStars(5);
    }
  };

  const checkSort = (type: "intro" | "reason" | "opposite" | "conclusion") => {
    let currentList: ParagraphPart[] = [];
    switch (type) {
      case "intro": currentList = sortedIntro; break;
      case "reason": currentList = sortedReason; break;
      case "opposite": currentList = sortedOpposite; break;
      case "conclusion": currentList = sortedConclusion; break;
    }

    // Check against the expected order
    const isCorrect = currentList.every((item, index) => {
      // Find the item of same id in the reference list
      const refItem = APARTMENT_ESSAY_PARTS.find(p => p.id === item.id);
      return refItem ? refItem.originalOrder === index + 1 : false;
    });

    setSortChecked(prev => ({ ...prev, [type]: true }));
    setSortSuccess(prev => ({ ...prev, [type]: isCorrect }));

    if (isCorrect) {
      onAddStars(10);
      // If all sorted subsections are complete, trigger tab graduation/success
      const updatedSuccesses = { ...sortSuccess, [type]: true };
      if (updatedSuccesses.intro && updatedSuccesses.reason && updatedSuccesses.opposite && updatedSuccesses.conclusion) {
        onComplete(100);
      }
    }
  };

  return (
    <div id="plan-activity-root" className="space-y-12">
      {/* Introduction Card */}
      <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
        <h2 id="plan-heading-1" className="text-2xl sm:text-3xl font-black text-[#2D3436] flex items-center gap-2 font-display">
          <Sparkles className="text-[#FF6B6B] animate-pulse stroke-[2.5]" />
          The Paragraph Plan Road Map 🗺️
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl text-sm sm:text-base font-medium leading-relaxed">
          Before taking the highway to writing a magnificent 250+ word essay, you must master the 
          <strong> 4-Paragraph Plan</strong>. Every balanced opinion essay is split into four distinct milestones!
        </p>
 
        {/* Milestone Cards Visual */}
        <div id="milestones-row" className="grid grid-cols-1 sm:grid-cols-4 gap-4 mt-8">
          {[
            { tag: "1", title: "Paragraph 1", label: "Introduction", detail: "Hook + Your Opinion + Roadmap" },
            { tag: "2", title: "Paragraph 2", label: "My Side", detail: "3 Solid Reasons & Explanations" },
            { tag: "3", title: "Paragraph 3", label: "Opposite Side", detail: "Opposing beliefs + Comments ('Which')" },
            { tag: "4", title: "Paragraph 4", label: "Conclusion", detail: "Restated Opinion + Second Conditional" },
          ].map((milestone) => (
            <div
              key={milestone.tag}
              className="bg-white rounded-2xl p-4 border-2 border-black shadow-[4px_4px_0px_0px_rgba(78,205,196,1)] flex flex-col justify-between"
            >
              <div>
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#FFE66D] border-2 border-black text-[#2D3436] font-black text-sm mb-3">
                  {milestone.tag}
                </span>
                <h4 className="font-black text-[#2D3436] font-display">{milestone.title}</h4>
                <p className="text-[#FF6B6B] text-xs font-bold uppercase tracking-wider">{milestone.label}</p>
              </div>
              <p className="text-xs text-gray-500 font-semibold mt-3 bg-[#FFF9F2] p-2.5 rounded-xl border border-black/40">{milestone.detail}</p>
            </div>
          ))}
        </div>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Interactive Exercise 1: Match the Paragraph Plan */}
        <div id="match-exercise" className="lg:col-span-5 bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#FFE66D] text-black border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Warm-up Task
              </span>
              <span className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                5 Stars
              </span>
            </div>
            <h3 id="plan-heading-warmup" className="text-lg font-black text-slate-900 font-display">
              Exercise 1: Match the Paragraph Plans
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-6">
              Read the targets and choose the index matching the standard balanced essay structure template.
            </p>
 
            <div className="space-y-4">
              {planOptions.map((opt, index) => (
                <div key={index} className="flex flex-col gap-2 p-3.5 bg-[#FFF9F2] border-2 border-black rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <span className="text-xs font-bold text-[#2D3436] flex-1 leading-relaxed">{opt.desc}</span>
                    <select
                      value={planAnswers[index]}
                      onChange={(e) => {
                        const next = [...planAnswers];
                        next[index] = e.target.value;
                        setPlanAnswers(next);
                        setPlanChecked(false);
                      }}
                      className="bg-white border-2 border-black text-xs rounded-lg px-2.5 py-1.5 font-black text-gray-800 focus:bg-[#FFE66D] outline-none cursor-pointer shrink-0"
                    >
                      <option value="">-- Choose Paragraph --</option>
                      <option value="Paragraph 1">Paragraph 1</option>
                      <option value="Paragraph 2">Paragraph 2</option>
                      <option value="Paragraph 3">Paragraph 3</option>
                      <option value="Paragraph 4">Paragraph 4</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t-2 border-black">
            <button
              onClick={checkPlanMatching}
              className="w-full bg-[#FF6B6B] hover:bg-[#ff5555] active:translate-y-0.5 text-white font-black text-xs rounded-xl py-3 px-4 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              Verify Paragraph Plan Match
            </button>
            {planChecked && (
              <div
                className={`mt-3 p-3.5 rounded-xl text-center text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                  planCorrect
                    ? "bg-[#4ECDC4]/20 text-teal-900"
                    : "bg-[#FF6B6B]/25 text-rose-950"
                }`}
              >
                {planCorrect
                  ? "🎉 Amazing! You have correctly matched the Paragraph Plan! +5 Stars!"
                  : "❌ Oh! Some paragraphs are misplaced. Standard model structure goes: 1. Intro -> 2. Reasons For -> 3. Reasons Opposite -> 4. Conclusion. Try again!"}
              </div>
            )}
          </div>
        </div>
 
        {/* Interactive Exercise 2: Sort sentences for Apartment vs. House Essay */}
        <div id="sort-exercise" className="lg:col-span-7 bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#4ECDC4] text-white border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Full Essay Sorter
              </span>
              <span className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                40 Stars Total (10/Part)
              </span>
            </div>
            <h3 id="plan-heading-sorter" className="text-lg font-black text-[#2D3436] font-display">
              Exercise 2: Put the Essay in Order! 🏡🏢
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-5 leading-relaxed font-semibold">
              Below is a model balanced opinion essay about whether it is better to live in a <strong>House</strong> or an <strong>Apartment</strong>.
              Arrange the sentences in each paragraph into their logical, structured flow:
            </p>
 
            {/* Sub-selector tabs */}
            <div className="flex flex-wrap gap-2 mb-6">
              {(["intro", "reason", "opposite", "conclusion"] as const).map((type) => {
                const labelMap = {
                  intro: "Par 1: Intro",
                  reason: "Par 2: My Side",
                  opposite: "Par 3: Opposite Side",
                  conclusion: "Par 4: Conclusion",
                };
                return (
                  <button
                    key={type}
                    onClick={() => setCurrentSortType(type)}
                    className={`text-xs font-black px-3.5 py-2.5 rounded-xl transition-all border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer ${
                      currentSortType === type
                        ? "bg-[#FFE66D] text-black -translate-y-[1px]"
                        : "bg-white text-gray-700 hover:bg-gray-55"
                    }`}
                  >
                    {labelMap[type]}
                    {sortSuccess[type] && " ✓"}
                  </button>
                );
              })}
            </div>
 
            {/* Active List */}
            <div className="space-y-3 bg-[#FFF9F2] p-4 rounded-2xl border-2 border-dashed border-black min-h-[180px]">
              <AnimatePresence mode="popLayout">
                {getList().map((item, idx) => (
                  <motion.div
                    layout
                    key={item.id}
                    className="flex items-start gap-3 bg-white p-3.5 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group"
                  >
                    <div className="flex flex-col gap-1.5 pt-0.5">
                      <button
                        onClick={() => handleMove(idx, "up")}
                        disabled={idx === 0}
                        className={`p-1 rounded-md cursor-pointer hover:bg-[#FFE66D] border border-black/35 transition-colors ${
                          idx === 0 ? "opacity-30 pointer-events-none" : ""
                        }`}
                        title="Move Up"
                      >
                        <ArrowUp className="w-3 h-3 text-[#2D3436]" />
                      </button>
                      <button
                        onClick={() => handleMove(idx, "down")}
                        disabled={idx === getList().length - 1}
                        className={`p-1 rounded-md cursor-pointer hover:bg-[#FFE66D] border border-black/35 transition-colors ${
                          idx === getList().length - 1 ? "opacity-30 pointer-events-none" : ""
                        }`}
                        title="Move Down"
                      >
                        <ArrowDown className="w-3 h-3 text-[#2D3436]" />
                      </button>
                    </div>
 
                    <div className="flex-1 text-xs font-bold text-gray-800 leading-relaxed font-sans">
                      {item.text}
                    </div>
 
                    <span className="text-[10px] font-black text-black bg-[#FFE66D] px-2 py-1 rounded border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] shrink-0 self-center">
                      Line {idx + 1}
                    </span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t-2 border-black">
            <button
              onClick={() => checkSort(currentSortType)}
              className="w-full bg-[#4ECDC4] hover:bg-[#3dbdb3] text-slate-900 border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] font-extrabold text-xs rounded-xl py-3 px-4 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle className="w-4 h-4" /> Verify {currentSortType === "intro" ? "Paragraph 1" : currentSortType === "reason" ? "Paragraph 2" : currentSortType === "opposite" ? "Paragraph 3" : "Paragraph 4"} Order
            </button>
 
            {sortChecked[currentSortType] && (
              <div
                className={`mt-4 p-3.5 rounded-xl text-center text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                  sortSuccess[currentSortType]
                    ? "bg-[#4ECDC4]/20 text-teal-900"
                    : "bg-[#FF6B6B]/25 text-rose-950"
                }`}
              >
                {sortSuccess[currentSortType] ? (
                  <span className="flex items-center justify-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-teal-600 animate-spin" />
                    Correct! The paragraph flow is perfect. You earned +10 Stars for this paragraph!
                  </span>
                ) : (
                  "❌ Some sentences are out of order. Keep reorganizing! Look closely at transition cues and paragraph outline templates."
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
