import React, { useState } from "react";
import { Star, Wand, Check, RefreshCw, BookOpen, Sparkles, ArrowRight, AlertCircle, CheckCircle } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface GrammarLabProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
}

type TabType = "lessons" | "quiz";

interface LessonCategory {
  title: string;
  id: string;
  color: string;
  bgLight: string;
  borderColor: string;
  textColor: string;
  icon: string;
  purpose: string;
  items: {
    word: string;
    meaning: string;
    example: string;
    tip: string;
  }[];
}

const LESSONS: LessonCategory[] = [
  {
    title: "Addition ➕",
    id: "addition",
    color: "bg-[#4ECDC4]",
    bgLight: "bg-[#E6F9F5]",
    borderColor: "border-[#4ECDC4]",
    textColor: "text-[#147a71]",
    icon: "➕",
    purpose: "Use these linkers to introduce extra facts, supporting data, or newer reasons that reinforce your thesis.",
    items: [
      {
        word: "In addition",
        meaning: "To insert a brand new related detail or supporting idea into your paragraph.",
        example: "Online classes are highly flexible. In addition, they save students travel time.",
        tip: "Place a comma immediately after 'In addition' when starting a sentence in B1 writing."
      },
      {
        word: "Furthermore",
        meaning: "To offer a stronger, more formal point supporting your core opinion.",
        example: "Playing team sports builds confidence. Furthermore, kids learn valuable cooperation.",
        tip: "A highly valued formal connector. Capitalize and add a comma right after it."
      },
      {
        word: "Moreover",
        meaning: "To append an extra layer of weight, stating an even more convincing reason.",
        example: "Excessive screen use tires the eyes. Moreover, it limits physical play outdoors.",
        tip: "Best utilized when your subsequent argument is stronger or highly serious."
      }
    ]
  },
  {
    title: "Contrast 🔄",
    id: "contrast",
    color: "bg-[#FF6B6B]",
    bgLight: "bg-[#FFF2F2]",
    borderColor: "border-[#FF6B6B]",
    textColor: "text-[#b22d2d]",
    icon: "🔄",
    purpose: "Use these to transition to opposing arguments, introduce other perspectives, or highlight disadvantages.",
    items: [
      {
        word: "However",
        meaning: "To introduce a direct limitation or opposing point contrasting with the previous sentence.",
        example: "Living in a large house provides massive space. However, it requires a lot of upkeep energy.",
        tip: "This is the king of contrast devices! Put a comma immediately after it."
      },
      {
        word: "On the other hand",
        meaning: "To propose a separate, opposing stance structure in a balanced argumentative way.",
        example: "Central apartments are extremely convenient. On the other hand, houses offer a private garden.",
        tip: "Standard practice uses this to launch the whole paragraph about the opposite of your opinion."
      },
      {
        word: "In contrast",
        meaning: "Specially highlights a stark, active difference between two situations.",
        example: "Using public transit saves money. In contrast, operating raw conventional vehicles is costly.",
        tip: "Use this when they are direct opposites (e.g. cold vs hot, expensive vs free)."
      }
    ]
  },
  {
    title: "Order & Sequence 🔢",
    id: "order",
    color: "bg-[#FFE66D]",
    bgLight: "bg-[#FFFDF2]",
    borderColor: "border-black",
    textColor: "text-amber-950",
    icon: "🔢",
    purpose: "Use these to list your points step-by-step or to signal transitions to conclusions beautifully.",
    items: [
      {
        word: "To begin with / Firstly",
        meaning: "Signals the launch of your first main point inside your essay.",
        example: "To begin with, we must look at the environmental impact of electric transport engines.",
        tip: "Perfect for starting your very first supporting paragraph (Paragraph 2)."
      },
      {
        word: "Secondly",
        meaning: "Sequences the second point seamlessly after the first has been explained.",
        example: "Secondly, choosing modern remote careers eliminates daily highway commuter stress.",
        tip: "Always ensure you have used 'Firstly' or 'To begin with' earlier in that block."
      },
      {
        word: "Finally",
        meaning: "Introduces the final argument or supportive detail inside a single paragraph.",
        example: "Finally, taking regular walks outdoors is completely free of charge.",
        tip: "Reserved for the third or final bullet point in a paragraph structure."
      },
      {
        word: "In conclusion",
        meaning: "Alerts the grader that you are summarizing your perspectives and restating your opinion.",
        example: "In conclusion, while apartments represent modern ease, houses remain the ultimate shelter.",
        tip: "Always use this to open the very final paragraph of your opinion essay (Paragraph 4)."
      }
    ]
  }
];

interface MCQQuestion {
  id: string;
  sentence: string;
  options: string[];
  correct: string;
  explanation: string;
}

const MCQ_QUESTIONS: MCQQuestion[] = [
  {
    id: "mcq_1",
    sentence: "Living with teammates teaches students how to split chores. ____________, it helps them lower their monthly bills.",
    options: ["However", "In addition", "In conclusion"],
    correct: "In addition",
    explanation: "Excellent! 'In addition' is correct because we are adding another positive point about roommates."
  },
  {
    id: "mcq_2",
    sentence: "Many people love the excitement of big fast-paced cities. ____________, the loud streets can cause sleep problems.",
    options: ["Furthermore", "Secondly", "However"],
    correct: "However",
    explanation: "Spot-on! 'However' is correct because the second sentence shows a drawback/contrast to the city excitement."
  },
  {
    id: "mcq_3",
    sentence: "____________, I believe that electric cars are better for our Earth because they produce zero direct pollution.",
    options: ["Furthermore", "In conclusion", "On the other hand"],
    correct: "In conclusion",
    explanation: "Perfect! 'In conclusion' is ideal because it summarizes the entire stance in the final paragraph."
  },
  {
    id: "mcq_4",
    sentence: "Public buses carry dozens of passengers at the same time. ____________, they reduce traffic congestion on roads.",
    options: ["Moreover", "On the other hand", "To begin with"],
    correct: "Moreover",
    explanation: "Awesome! 'Moreover' is an addition device that strongly boosts the argument about public transit."
  },
  {
    id: "mcq_5",
    sentence: "Private schools offer very small classes with individual care. ____________, the fees are extremely expensive.",
    options: ["Finally", "Furthermore", "In contrast"],
    correct: "In contrast",
    explanation: "Great job! 'In contrast' highlights the massive difference between high care and high cost."
  }
];

const GAPFILL_QUIZ = {
  gaps: [
    {
      id: "gap1",
      correct: "To begin with",
      options: ["To begin with", "However", "In conclusion"],
      textBefore: "",
      textAfter: ", some people believe that wearing uniform clothes makes everyone equal in school."
    },
    {
      id: "gap2",
      correct: "Furthermore",
      options: ["On the other hand", "Furthermore", "In contrast"],
      textBefore: " ",
      textAfter: ", teachers argue that it saves parents money since they don't have to buy trend-led clothing."
    },
    {
      id: "gap3",
      correct: "However",
      options: ["Moreover", "Secondly", "However"],
      textBefore: " ",
      textAfter: ", other people disagree and argue that uniforms stop students' creativity."
    },
    {
      id: "gap4",
      correct: "Secondly",
      options: ["Secondly", "To begin with", "In conclusion"],
      textBefore: " ",
      textAfter: ", they believe that standard clothes can be uncomfortable in extremely hot climates."
    },
    {
      id: "gap5",
      correct: "In conclusion",
      options: ["On the other hand", "In addition", "In conclusion"],
      textBefore: " ",
      textAfter: ", I believe that school uniforms are excellent because they create a quiet, professional study environment."
    }
  ]
};

export default function GrammarLab({ onComplete, onAddStars }: GrammarLabProps) {
  const [activeWorkspace, setActiveWorkspace] = useState<TabType>("lessons");

  // Lessons Exploration logic
  const [activeCategory, setActiveCategory] = useState<string>("addition");
  const [expandedLearnWord, setExpandedLearnWord] = useState<string | null>(null);
  const [categoriesVisited, setCategoriesVisited] = useState<{ [key: string]: boolean }>({
    addition: true
  });
  const [lessonStarsCollected, setLessonStarsCollected] = useState(false);

  const handleCategorySwitch = (catId: string) => {
    setActiveCategory(catId);
    setExpandedLearnWord(null);
    setCategoriesVisited(prev => {
      const next = { ...prev, [catId]: true };
      // Check if they visited all three: addition, contrast, and order
      if (next.addition && next.contrast && next.order && !lessonStarsCollected) {
        onAddStars(20);
        setLessonStarsCollected(true);
      }
      return next;
    });
  };

  // MCQ Quiz State
  const [mcqGuesses, setMcqGuesses] = useState<{ [key: string]: string }>({});
  const [mcqChecked, setMcqChecked] = useState(false);
  const [mcqAllCorrect, setMcqAllCorrect] = useState(false);
  const [mcqShowErrors, setMcqShowErrors] = useState(false);

  const handleMcqSelect = (questionId: string, value: string) => {
    setMcqGuesses(prev => ({ ...prev, [questionId]: value }));
    setMcqShowErrors(false);
  };

  const handleVerifyMCQ = () => {
    let allRight = true;
    MCQ_QUESTIONS.forEach(q => {
      if (mcqGuesses[q.id] !== q.correct) {
        allRight = false;
      }
    });

    setMcqChecked(true);
    if (allRight) {
      setMcqAllCorrect(true);
      if (!mcqAllCorrect) {
        onAddStars(20);
      }
      checkGraduation(true, gapfillAllCorrect);
    } else {
      setMcqShowErrors(true);
    }
  };

  // Gapfill State
  const [gapAnswers, setGapAnswers] = useState<{ [key: string]: string }>({
    gap1: "",
    gap2: "",
    gap3: "",
    gap4: "",
    gap5: ""
  });
  const [gapChecked, setGapChecked] = useState(false);
  const [gapfillAllCorrect, setGapfillAllCorrect] = useState(false);
  const [gapShowErrors, setGapShowErrors] = useState(false);

  const handleGapChange = (gapId: string, value: string) => {
    setGapAnswers(prev => ({ ...prev, [gapId]: value }));
    setGapShowErrors(false);
  };

  const handleVerifyGapfill = () => {
    let allRight = true;
    GAPFILL_QUIZ.gaps.forEach(g => {
      if (gapAnswers[g.id] !== g.correct) {
        allRight = false;
      }
    });

    setGapChecked(true);
    if (allRight) {
      setGapfillAllCorrect(true);
      if (!gapfillAllCorrect) {
        onAddStars(25);
      }
      checkGraduation(mcqAllCorrect, true);
    } else {
      setGapShowErrors(true);
    }
  };

  const checkGraduation = (mcqPassed: boolean, gapfillPassed: boolean) => {
    if (mcqPassed && gapfillPassed) {
      onComplete(100);
    }
  };

  const isQuizUnlocked = lessonStarsCollected;

  return (
    <div id="grammar-lab-root" className="space-y-8">
      {/* Neo-brutalist Main Header Block */}
      <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[10px] font-black bg-[#FFE66D] text-black border-2 border-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                Grammar Stop 4 🗺️
              </span>
              <span className="text-[10px] font-black bg-[#4ECDC4] text-white border-2 border-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                B1 Level
              </span>
            </div>
            <h2 className="text-2xl sm:text-3.5xl font-black text-[#2D3436] flex items-center gap-2 font-display">
              <Wand className="text-[#FF6B6B] stroke-[2.5]" />
              Transitional Devices Lab 🔮
            </h2>
            <p className="text-gray-600 max-w-2xl font-semibold leading-relaxed text-xs sm:text-sm">
              We are learning how to link sentences together perfectly. Master <strong>Addition</strong>, <strong>Contrast</strong>, and <strong>Order Devices</strong> commonly used to secure band score increases in your opinion essays.
            </p>
          </div>

          {/* Quick Tabs to toggle between Interactive Lessons and the Quiz */}
          <div className="bg-[#FFF9F2] p-2 rounded-2.5xl border-3 border-black flex flex-row font-display text-xs font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] gap-1 shrink-0 self-start lg:self-center">
            <button
              onClick={() => setActiveWorkspace("lessons")}
              className={`px-4 sm:px-5 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                activeWorkspace === "lessons"
                  ? "bg-[#4ECDC4] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-[1px]"
                  : "text-gray-650 hover:bg-neutral-50"
              }`}
            >
              <BookOpen className="w-4 h-4" />
              1. Learn Transitions 💡
            </button>
            <button
              onClick={() => setActiveWorkspace("quiz")}
              className={`px-4 sm:px-5 py-3 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 ${
                activeWorkspace === "quiz"
                  ? "bg-[#FF6B6B] text-white border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] -translate-y-[1px]"
                  : "text-gray-650 hover:bg-neutral-50"
              }`}
            >
              <Sparkles className="w-4 h-4" />
              2. Quick Practice Test 🎯
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {activeWorkspace === "lessons" ? (
          <motion.div
            key="lessons-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Top explanation board with progression metric */}
            <div className="bg-[#FFFDF2] border-3 border-black rounded-3xl p-5 sm:p-6 shadow-[5px_5px_0px_0px_rgba(0,0,0,1)] flex flex-col md:flex-row items-center justify-between gap-5">
              <div className="space-y-1">
                <h3 className="text-md sm:text-lg font-black text-black font-display flex items-center gap-2">
                  <span>🚀 Interactive Workshop</span>
                </h3>
                <p className="text-xs text-[#2D3436] font-semibold leading-relaxed max-w-xl">
                  Each of the three boxes below explains a type of transition device. Click each button below to unlock knowledge. Click cards to reveal complete usage, examples, and tips.
                </p>
              </div>

              {/* Reward Meter for Reading */}
              <div className="p-4 bg-white border-2 border-black rounded-2xl flex items-center gap-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] shrink-0">
                <div className="w-10 h-10 bg-[#FFE66D] border-2 border-black rounded-xl flex items-center justify-center font-bold text-lg text-black">
                  💰
                </div>
                <div>
                  <span className="text-[10px] text-gray-400 block font-black leading-none uppercase">Progression Bonus</span>
                  <span className="text-xs font-black text-[#2D3436] mt-1 block">
                    {lessonStarsCollected ? (
                      <span className="text-teal-600 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 stroke-[3]" /> Read All: Earned +20 Stars!
                      </span>
                    ) : (
                      <span>Read 3 Modules to unlock +20 Stars!</span>
                    )}
                  </span>
                  <div className="flex gap-1 mt-1.5">
                    {["addition", "contrast", "order"].map((id) => (
                      <span
                        key={id}
                        className={`w-3.5 h-3.5 rounded-full border border-black ${
                          categoriesVisited[id] ? "bg-[#4ECDC4]" : "bg-gray-150"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Interactive Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
              {/* Category Options sidebar column (Span 1) */}
              <div className="lg:col-span-1 space-y-3">
                {LESSONS.map((cat) => {
                  const isActive = activeCategory === cat.id;
                  const isRead = categoriesVisited[cat.id];
                  return (
                    <button
                      key={cat.id}
                      onClick={() => handleCategorySwitch(cat.id)}
                      className={`w-full p-4 border-3 border-black text-left rounded-2xl font-display text-xs font-black tracking-wide shadow-[3.5px_3.5px_0px_0px_rgba(0,0,0,1)] transition-transform active:translate-y-0.5 cursor-pointer flex items-center justify-between border-dashed ${
                        isActive
                          ? `${cat.color} text-black -translate-y-[2px]`
                          : "bg-white hover:bg-neutral-50 text-gray-750"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-sm">{cat.icon}</span>
                        <span>{cat.title}</span>
                      </span>
                      {isRead && (
                        <span className="text-[9px] bg-white text-teal-800 border border-black font-black px-1.5 py-0.2 rounded-full shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] uppercase">
                          Read ✓
                        </span>
                      )}
                    </button>
                  );
                })}

                <div className="bg-[#FFF9F2] p-4 rounded-2xl border-2 border-black flex flex-col items-center text-center space-y-2 mt-6">
                  <span className="text-[2rem]">💡</span>
                  <span className="text-[10px] font-black uppercase text-gray-400">ESL Pro Tip</span>
                  <p className="text-[10px] sm:text-xs font-bold text-[#2D3436] leading-relaxed">
                    Always use the correct connector type. If you show opposing opinions, use <strong>However</strong> or <strong>On the other hand</strong>.
                  </p>
                </div>
              </div>

              {/* Expansive Details Area (Span 3) */}
              <div className="lg:col-span-3">
                {LESSONS.filter((cat) => cat.id === activeCategory).map((cat) => (
                  <div
                    key={cat.id}
                    className="bg-white border-3 border-[#2D3436] rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6"
                  >
                    {/* Header info */}
                    <div className="border-b-2 border-dashed border-gray-200 pb-4">
                      <h4 className="text-lg font-black text-gray-850 font-display flex items-center gap-2">
                        <span>{cat.icon}</span>
                        <span>Category: {cat.title} Function</span>
                      </h4>
                      <p className={`text-xs font-bold mt-2 leading-relaxed ${cat.textColor}`}>
                        {cat.purpose}
                      </p>
                    </div>

                    {/* Word explanation list */}
                    <div className="space-y-4">
                      {cat.items.map((item) => {
                        const isExpanded = expandedLearnWord === item.word;
                        return (
                          <div
                            key={item.word}
                            className={`border-2 border-black rounded-2xl transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                              isExpanded ? `${cat.bgLight} overflow-hidden` : "bg-white"
                            }`}
                          >
                            {/* Card clicking bar header */}
                            <button
                              onClick={() =>
                                setExpandedLearnWord(isExpanded ? null : item.word)
                              }
                              className="w-full p-4 text-left flex items-center justify-between font-display text-sm font-black cursor-pointer bg-white group hover:bg-neutral-50 rounded-t-xl"
                            >
                              <span className="flex items-center gap-2 text-gray-850">
                                <span className={`w-2.5 h-2.5 rounded-full ${cat.color} border border-black`} />
                                <span className="font-mono text-xs sm:text-sm bg-gray-50 border border-neutral-300 px-2 py-0.5 rounded italic">
                                  {item.word}
                                </span>
                              </span>
                              <span className="text-xs font-bold text-gray-400 group-hover:text-black flex items-center gap-1">
                                {isExpanded ? "Collapse ⬆️" : "Launch Details ➡️"}
                              </span>
                            </button>

                            {/* Collapsible interior wrapper */}
                            {isExpanded && (
                              <div className="p-4 border-t-2 border-black space-y-3 font-sans text-xs">
                                <div className="space-y-1">
                                  <strong className="text-[10px] text-gray-400 uppercase tracking-wider block">
                                    Definition / Purpose:
                                  </strong>
                                  <p className="font-semibold text-gray-800 leading-relaxed text-xs">
                                    {item.meaning}
                                  </p>
                                </div>

                                <div className="bg-white border-2 border-dashed border-neutral-300 p-3 rounded-lg space-y-1 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                                  <strong className="text-[10px] text-[#4ECDC4] uppercase tracking-wider block">
                                    Exam-ready Essay Example:
                                  </strong>
                                  <p className="font-mono text-[11px] text-gray-700 leading-relaxed">
                                    &ldquo;{item.example}&rdquo;
                                  </p>
                                </div>

                                <div className="p-2.5 bg-[#FFF9F2] border border-[#FFE66D] rounded-lg text-amber-950 font-bold leading-normal text-[11px] flex gap-2">
                                  <span className="text-sm">⚠️</span>
                                  <div>
                                    <strong className="uppercase text-[9px] tracking-wider block">
                                      Punctuation/Grammar Tip:
                                    </strong>
                                    {item.tip}
                                  </div>
                                </div>
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Footer cue to help student proceed */}
                    <div className="pt-3 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                      {lessonStarsCollected ? (
                        <div className="flex items-center gap-1.5 text-teal-700 font-extrabold">
                          <CheckCircle className="w-5 h-5 text-[#4ECDC4]" />
                          <span>All modules checked! You have unlocked the Quick Practice Test!</span>
                        </div>
                      ) : (
                        <span className="text-gray-400 font-bold">
                          💡 Please check other modules (addition, contrast, order) in the left panel to complete the interactive workshop bonus!
                        </span>
                      )}

                      <button
                        onClick={() => setActiveWorkspace("quiz")}
                        className="bg-[#FF6B6B] hover:bg-[#ff5555] active:translate-y-0.5 text-white font-black px-4 py-2 border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer flex items-center gap-2.5"
                      >
                        Start the Test <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="quiz-view"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="space-y-8"
          >
            {/* Warning if they didn't finished lessons first */}
            {!isQuizUnlocked && (
              <div className="bg-amber-50 border-3 border-[#FFE66D] p-4 rounded-2xl flex items-start gap-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-[#2C3E50]">
                <AlertCircle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs font-bold leading-relaxed space-y-1">
                  <p className="font-extrabold uppercase text-[10px] tracking-wider text-amber-900">
                    Suggestion: Lessons Incomplete
                  </p>
                  <p>
                    You can complete this quiz right now, but exploring the 3 lesson modules first earns you <strong>+20 Stars</strong> and unlocks standard preparation hints.
                  </p>
                  <button
                    onClick={() => setActiveWorkspace("lessons")}
                    className="text-[10px] uppercase font-black text-amber-800 underline block hover:text-black mt-2"
                  >
                    Go Back to Lessons ➡️
                  </button>
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Part A: Multiple Choice Questions */}
              <div className="bg-white border-3 border-black rounded-[2.5rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
                <div>
                  <span className="text-[10px] font-black bg-[#4ECDC4] text-white border-2 border-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                    Part A: Sentence Challenge (+20 Stars)
                  </span>
                  <h3 className="text-lg font-black text-black mt-3 font-display">
                    Transition Device Alignment
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mt-1">
                    Select the transitional device which is logically the best fitting option to complete the sentences properly.
                  </p>
                </div>

                <div className="space-y-5 max-h-[440px] overflow-y-auto pr-1">
                  {MCQ_QUESTIONS.map((q, qIndex) => {
                    const chosen = mcqGuesses[q.id] || "";
                    const isRight = chosen === q.correct;
                    const qChecked = mcqChecked;

                    return (
                      <div
                        key={q.id}
                        className="p-4 bg-[#FFF9F2] border-2 border-black rounded-xl space-y-3 shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
                      >
                        <div className="flex gap-2.5 items-start">
                          <span className="text-[10px] font-black bg-white border border-black px-1.5 py-0.5 rounded font-mono shrink-0">
                            Q{qIndex + 1}
                          </span>
                          <p className="text-xs font-bold text-[#2D3436] leading-relaxed italic">
                            &ldquo;{q.sentence}&rdquo;
                          </p>
                        </div>

                        {/* Interactive Option Buttons */}
                        <div className="flex flex-wrap gap-2 pt-1">
                          {q.options.map((opt) => {
                            const isOptSelected = chosen === opt;
                            return (
                              <button
                                key={opt}
                                type="button"
                                disabled={mcqAllCorrect}
                                onClick={() => handleMcqSelect(q.id, opt)}
                                className={`px-3.5 py-1.5 border-2 border-black text-[10px] font-black rounded-lg shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-transform active:scale-95 duration-75 cursor-pointer ${
                                  isOptSelected
                                    ? "bg-[#FFE66D] text-black -translate-y-[1px]"
                                    : "bg-white hover:bg-neutral-50 text-gray-700"
                                }`}
                              >
                                {opt}
                              </button>
                            );
                          })}

                          {qChecked && (
                            <span
                              className={`text-[9px] uppercase font-black px-2 py-1 select-none border border-black rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] leading-none ${
                                isRight ? "bg-[#4ECDC4] text-white" : "bg-[#FF6B6B] text-white animate-shake"
                              }`}
                            >
                              {isRight ? "Correct ✓" : "Review ✕"}
                            </span>
                          )}
                        </div>

                        {qChecked && isRight && (
                          <div className="text-[10px] text-gray-500 font-bold leading-normal pt-1 flex items-start gap-1">
                            <span className="text-teal-600">✓</span>
                            <span>{q.explanation}</span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {mcqShowErrors && !mcqAllCorrect && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-red-750 bg-red-50 border-2 border-red-200 p-2.5 rounded-lg animate-shake">
                    <AlertCircle className="w-4 h-4 text-[#FF6B6B]" />
                    <span>Some questions have incorrect or empty selections. Review your answers and try again.</span>
                  </div>
                )}

                {mcqAllCorrect ? (
                  <div className="p-3.5 bg-teal-50 border-2 border-black rounded-xl text-teal-900 font-black text-xs text-center flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-[#4ECDC4]" />
                    <span>✓ Part A Completed successfully! Earned +20 Stars.</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleVerifyMCQ}
                    className="w-full bg-[#4ECDC4] hover:bg-[#3dbdb3] active:translate-y-0.5 text-white font-extrabold text-xs uppercase tracking-wider py-3 border-2 border-black rounded-xl transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  >
                    Check Part A Answers
                  </button>
                )}
              </div>

              {/* Part B: Essay Gapfill Paragraph */}
              <div className="bg-white border-3 border-black rounded-[2.5rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] font-black bg-[#FFE66D] text-black border-2 border-black px-3 py-1 rounded-full uppercase tracking-wider shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]">
                    Part B: Paragraph Gapfill (+25 Stars)
                  </span>
                  <h3 className="text-lg font-black text-black mt-3 font-display">
                    Interactive Transition Gapfill
                  </h3>
                  <p className="text-xs text-gray-500 font-semibold leading-relaxed mt-1">
                    Fill the paragraph below about school uniform benefits & drawbacks. Pick the ideal transition word from the dropdown at each gap.
                  </p>
                </div>

                {/* Styled Essay Notebook Sheet representing the Gapfill */}
                <div className="bg-[#FFFDF6] p-5 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative overflow-hidden">
                  <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-red-200" /> {/* Margins cue */}
                  <div className="pl-6 space-y-4 text-xs font-bold text-gray-800 leading-relaxed font-sans">
                    <h4 className="text-center font-display uppercase tracking-widest text-xs font-black text-[#FF6B6B] mb-2">
                      Essay Body Outline: Uniform Policy
                    </h4>

                    {GAPFILL_QUIZ.gaps.map((gap, index) => {
                      const userVal = gapAnswers[gap.id] || "";
                      const isCorrect = userVal === gap.correct;
                      const hasGraded = gapChecked;

                      return (
                        <span key={gap.id} className="inline flex-wrap">
                          {gap.textBefore}
                          <select
                            disabled={gapfillAllCorrect}
                            value={userVal}
                            onChange={(e) => handleGapChange(gap.id, e.target.value)}
                            className={`border-2 border-black font-black text-[10px] md:text-xs rounded-lg px-1.5 py-1 inline-block text-gray-850 outline-none cursor-pointer focus:bg-[#FFE66D] transition-transform duration-75 ${
                              hasGraded
                                ? isCorrect
                                  ? "bg-[#4ECDC4]/25 text-teal-950 border-dashed"
                                  : "bg-[#FF6B6B]/20 text-red-950 border-dashed animate-shake"
                                : "bg-white"
                            }`}
                          >
                            <option value="">-- Choose Linker --</option>
                            {gap.options.map((o) => (
                              <option key={o} value={o}>
                                {o}
                              </option>
                            ))}
                          </select>
                          {gap.textAfter}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {gapShowErrors && !gapfillAllCorrect && (
                  <div className="flex items-center gap-1.5 text-[11px] font-bold text-red-750 bg-red-50 border-2 border-red-200 p-2.5 rounded-lg animate-shake">
                    <AlertCircle className="w-4 h-4 text-[#FF6B6B]" />
                    <span>Some transitional gaps are incorrect or empty. Look at the logical flow of arguments and try again.</span>
                  </div>
                )}

                {gapfillAllCorrect ? (
                  <div className="p-3.5 bg-teal-50 border-2 border-black rounded-xl text-teal-900 font-black text-xs text-center flex items-center justify-center gap-2">
                    <CheckCircle className="w-5 h-5 text-[#4ECDC4]" />
                    <span>✓ Part B Completed successfully! Earned +25 Stars.</span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={handleVerifyGapfill}
                    className="w-full bg-[#FF6B6B] hover:bg-[#ff5555] active:translate-y-0.5 text-white font-extrabold text-xs uppercase tracking-wider py-3 border-2 border-black rounded-xl transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer"
                  >
                    Check Part B Paragraph
                  </button>
                )}
              </div>
            </div>

            {/* Overall Complete / Ribbon Banner */}
            {mcqAllCorrect && gapfillAllCorrect && (
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-[#FFE66D] p-5 sm:p-6 border-4 border-black rounded-3xl text-center space-y-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] text-[#2C3E50]"
              >
                <div className="text-4xl">👑</div>
                <h3 className="text-lg font-black font-display text-black">
                  Grammar Lab Fully Mastered!
                </h3>
                <p className="text-xs font-bold leading-relaxed max-w-lg mx-auto">
                  Fantastic! You have successfully learned transition patterns and cleared all assessments. Ready to apply this structure to your main B1 essay writing page.
                </p>
                <div className="p-2 border-2 border-dashed border-black rounded-xl bg-white text-xs font-extrabold inline-block text-black px-6 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] font-mono">
                  ✨ +65 STARS COLLECTED TOTAL ✨
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
