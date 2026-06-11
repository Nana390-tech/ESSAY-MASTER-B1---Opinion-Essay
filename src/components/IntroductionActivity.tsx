import React, { useState } from "react";
import { Star, ArrowRight, HelpCircle, Sparkles, BookOpen, Check, RefreshCw } from "lucide-react";

interface IntroductionActivityProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
}

export default function IntroductionActivity({ onComplete, onAddStars }: IntroductionActivityProps) {
  // Activity 1: Paraphrasing Builder
  const [topicNoun, setTopicNoun] = useState("");
  const [methodPart, setMethodPart] = useState("");
  const [comparisonPart, setComparisonPart] = useState("");

  const nounOptions = [
    { value: "doing an online course", label: "doing an online course (Paraphrase: Studying online)" },
    { value: "taking web-based classes", label: "taking web-based classes (Paraphrase: Studying online)" },
    { value: "learning via computer screen", label: "learning via computer screen (Paraphrase: Studying online)" }
  ];

  const methodOptions = [
    { value: "is the best method of getting", label: "is the best method of getting (Paraphrase: best way to get)" },
    { value: "is a superior approach to obtaining", label: "is a superior approach to obtaining (Paraphrase: best way to get)" },
    { value: "is an easy way of achieving", label: "is an easy way of achieving (Paraphrase: best way to get)" }
  ];

  const comparisonOptions = [
    { value: "a standard education.", label: "a standard education. (Paraphrase: a good education)" },
    { value: "high-quality qualifications.", label: "high-quality qualifications. (Paraphrase: a good education)" },
    { value: "sound knowledge.", label: "sound knowledge. (Paraphrase: a good education)" }
  ];

  const [paraphraseChecked, setParaphraseChecked] = useState(false);
  const [paraphraseSuccess, setParaphraseSuccess] = useState(false);

  // Activity 2: Introduction Sentence Matcher
  const sentenceRoles = [
    { id: "s1", sentence: "Many people nowadays choose an electric car rather than a petrol car.", role: "Topic Sentence", correctRole: "topic" },
    { id: "s2", sentence: "In my opinion, it is best to drive an electric car, but some people disagree.", role: "My Opinion", correctRole: "opinion" },
    { id: "s3", sentence: "In this essay, I will look at both sides and give reasons for my opinion.", role: "What to Expect", correctRole: "expect" }
  ];

  const [matches, setMatches] = useState<{ [key: string]: string }>({
    s1: "",
    s2: "",
    s3: ""
  });
  const [matchChecked, setMatchChecked] = useState(false);
  const [matchCorrect, setMatchCorrect] = useState(false);

  // Activity 3: Text Analysis Questions (Page 6 Questions)
  const introQuestions = [
    {
      id: "q1",
      question: "Which two words or phrase in Sentence 3 mean 'discuss'?",
      options: [
        "give reasons",
        "look at both",
        "look at",
        "In this essay"
      ],
      correctIdx: 2,
      explanation: "'Look at' is a direct phrasal verb that means 'discuss' or 'evaluate' in academic essays."
    },
    {
      id: "q2",
      question: "What does the word 'both' mean here?",
      options: [
        "Only the petrol car people",
        "Only my favorite view",
        "Two opposite views or sides",
        "Electric cars and bicycles"
      ],
      correctIdx: 2,
      explanation: "'Both' refers to the two opposing arguments surrounding the topic: electric cars vs petrol cars."
    },
    {
      id: "q3",
      question: "What are the two prepositions in highlighted sentences: 'look ___ both sides' and 'give reasons ___ my opinion'?",
      options: [
        "on / for",
        "at / for",
        "to / with",
        "at / directly"
      ],
      correctIdx: 1,
      explanation: "We look at things, and we give reasons for our beliefs or opinions."
    },
    {
      id: "q4",
      question: "Where is the major pause comma located in 'In my opinion... but some people disagree'?",
      options: [
        "Before the word 'but'",
        "After 'In my opinion' and before 'but'",
        "Only after the whole sentence",
        "Nowhere, commas are optional"
      ],
      correctIdx: 1,
      explanation: "There are two commas! One after the introductory phrase ('In my opinion,') and one before the coordinating conjunction (', but some people disagree.')."
    }
  ];

  const [qAnswers, setQAnswers] = useState<{ [key: string]: number }>({});
  const [qSubmitted, setQSubmitted] = useState<{ [key: string]: boolean }>({});

  const checkParaphrase = () => {
    if (topicNoun && methodPart && comparisonPart) {
      setParaphraseChecked(true);
      setParaphraseSuccess(true);
      onAddStars(10);
      tryComplete();
    }
  };

  const checkIntroMatching = () => {
    const isCorrect = matches.s1 === "topic" && matches.s2 === "opinion" && matches.s3 === "expect";
    setMatchChecked(true);
    setMatchCorrect(isCorrect);
    if (isCorrect) {
      onAddStars(10);
      tryComplete();
    }
  };

  const handleQAnswer = (qId: string, idx: number) => {
    setQAnswers(prev => ({ ...prev, [qId]: idx }));
    setQSubmitted(prev => ({ ...prev, [qId]: true }));
    const originalQ = introQuestions.find(q => q.id === qId);
    if (originalQ && originalQ.correctIdx === idx) {
      onAddStars(5);
    }
    tryComplete();
  };

  const tryComplete = () => {
    // If the paraphrase constructor, role matcher and all questions are done, complete tab
    const questionsDone = introQuestions.every(q => qSubmitted[q.id] !== undefined);
    if (paraphraseSuccess && matchCorrect && questionsDone) {
      onComplete(100);
    }
  };

  return (
    <div id="intro-activity-root" className="space-y-12">
      {/* Intro Dashboard */}
      <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
        <h2 id="intro-heading-1" className="text-2xl sm:text-3xl font-black text-[#2D3436] flex items-center gap-2 font-display">
          <BookOpen className="text-[#FF6B6B] stroke-[2.5]" />
          The Introduction Formula Lab 🧪
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl font-semibold leading-relaxed text-sm sm:text-base">
          A perfect Paragraph 1 has exactly <strong>3 sentences</strong>. It introduces the debate, 
          states your opinion, and lets the reader know what to expect. No more, no less!
        </p>
 
        {/* Visual Blueprint */}
        <div id="intro-blueprint" className="mt-6 bg-[#FFF9F2] p-5 rounded-2xl border-2 border-black space-y-4 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-slate-800">
          <h4 className="text-xs font-black text-[#FF6B6B] tracking-wider uppercase">The Three Sentence Blueprint</h4>
          <div className="space-y-2">
            <div className="flex items-start gap-3">
              <span className="text-[10px] font-black bg-[#FFE66D] text-black border border-black px-2 py-0.5 rounded shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">Sentence 1</span>
              <div>
                <p className="text-xs font-black text-gray-900 font-display">Topic Sentence (Hook)</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">Rephrased essay topic comparison so you do not copy the question's exact words!</p>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-2 border-t border-black/15">
              <span className="text-[10px] font-black bg-[#FF8E72]/30 text-black border border-black px-2 py-0.5 rounded shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">Sentence 2</span>
              <div>
                <p className="text-xs font-black text-gray-900 font-display">Opinion Sentence</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">Drafts your side. Formula: <em>&quot;In my opinion, [opinion], but some people disagree.&quot;</em></p>
              </div>
            </div>
            <div className="flex items-start gap-3 pt-2 border-t border-black/15">
              <span className="text-[10px] font-black bg-[#4ECDC4]/30 text-black border border-black px-2 py-0.5 rounded shrink-0 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">Sentence 3</span>
              <div>
                <p className="text-xs font-black text-gray-900 font-display">What to Expect (Roadmap)</p>
                <p className="text-xs text-gray-500 font-medium mt-0.5">Formula: <em>&quot;In this essay, I will look at both sides and give reasons for my opinion.&quot;</em></p>
              </div>
            </div>
          </div>
        </div>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Lab 1: Paraphrase Constructor */}
        <div id="paraphrase-constructor-card" className="bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#4ECDC4] text-white border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Interactive Lab
              </span>
              <span className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                10 Stars
              </span>
            </div>
 
            <h3 id="paraphrase-title" className="text-lg font-black text-slate-900 font-display">
              Activity 1: The Paraphrasing Builder 🔄
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-5 font-semibold">
              Copying words from the question causes you to lose massive points!
              Let's rephrase this topic: <strong>&quot;Studying online is the best way to get a good education.&quot;</strong>
            </p>
 
            <div className="space-y-4">
              <div className="space-y-1.55">
                <label className="text-[11px] font-black text-[#2D3436] uppercase tracking-wider">1. Rephrase the subject (&quot;Studying online&quot;):</label>
                <select
                  value={topicNoun}
                  onChange={(e) => {
                    setTopicNoun(e.target.value);
                    setParaphraseChecked(false);
                  }}
                  className="w-full bg-[#FFF9F2] border-2 border-black rounded-xl p-3 text-xs font-bold text-gray-800 focus:bg-[#FFE66D] outline-none"
                >
                  <option value="">-- Choose Paraphrase --</option>
                  {nounOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
 
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-[#2D3436] uppercase tracking-wider">2. Rephrase the main action (&quot;best way to get&quot;):</label>
                <select
                  value={methodPart}
                  onChange={(e) => {
                    setMethodPart(e.target.value);
                    setParaphraseChecked(false);
                  }}
                  className="w-full bg-[#FFF9F2] border-2 border-black rounded-xl p-3 text-xs font-bold text-gray-800 focus:bg-[#FFE66D] outline-none"
                >
                  <option value="">-- Choose Paraphrase --</option>
                  {methodOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
 
              <div className="space-y-1.5">
                <label className="text-[11px] font-black text-[#2D3436] uppercase tracking-wider">3. Rephrase the rest (&quot;a good education&quot;):</label>
                <select
                  value={comparisonPart}
                  onChange={(e) => {
                    setComparisonPart(e.target.value);
                    setParaphraseChecked(false);
                  }}
                  className="w-full bg-[#FFF9F2] border-2 border-black rounded-xl p-3 text-xs font-bold text-gray-800 focus:bg-[#FFE66D] outline-none"
                >
                  <option value="">-- Choose Paraphrase --</option>
                  {comparisonOptions.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>
 
            {/* Compiled Topic Sentence Review */}
            {topicNoun && methodPart && comparisonPart && (
              <div className="mt-6 p-4 bg-white border-2 border-black rounded-xl shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                <p className="text-[10px] font-black text-[#FF6B6B] uppercase tracking-widest">Your topic sentence hook:</p>
                <p className="text-xs font-bold text-[#2D3436] mt-2 leading-relaxed">
                  Many people nowadays believe that <strong className="text-[#FF6B6B]">{topicNoun}</strong> <strong className="text-indigo-800">{methodPart}</strong> <strong className="text-[#4ECDC4]">{comparisonPart}</strong>
                </p>
              </div>
            )}
          </div>
 
          <div className="mt-6 pt-4 border-t-2 border-black">
            <button
              onClick={checkParaphrase}
              disabled={!topicNoun || !methodPart || !comparisonPart}
              className="w-full bg-[#FF6B6B] disabled:opacity-50 disabled:cursor-not-allowed hover:bg-[#ff5555] text-white border-2 border-black font-black text-xs rounded-xl py-3 px-4 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 cursor-pointer"
            >
              Confirm and Save Paraphrase Sentence
            </button>
            {paraphraseChecked && paraphraseSuccess && (
              <p className="text-center text-xs text-[#4ECDC4] font-black mt-3 animate-pulse">
                🌟 Magnificent Paragraph Hook Sentence! Added to your toolbox. +10 Stars!
              </p>
            )}
          </div>
        </div>
 
        {/* Lab 2: Introduction Role Matcher */}
        <div id="intro-role-matcher-card" className="bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#FF8E72] text-white border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Matching Lab
              </span>
              <span className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                10 Stars
              </span>
            </div>
 
            <h3 id="role-title" className="text-lg font-black text-slate-900 font-display">
              Activity 2: Map Sentence Roles 🗺️
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-5 font-semibold">
              Select the correct structural mission (Role) of each introductory sentence from the sample Electric Cars introduction.
            </p>
 
            <div className="space-y-4">
              {sentenceRoles.map((item) => (
                <div key={item.id} className="p-4 bg-[#FFF9F2] border-2 border-black rounded-xl space-y-3 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <p className="text-xs font-bold text-gray-800 leading-relaxed italic">
                    &quot;{item.sentence}&quot;
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1 border-t border-black/10">
                    <span className="text-[10px] font-black text-black">MAPS TO:</span>
                    <select
                      value={matches[item.id]}
                      onChange={(e) => {
                        setMatches(prev => ({ ...prev, [item.id]: e.target.value }));
                        setMatchChecked(false);
                      }}
                      className="bg-white border-2 border-black text-xs font-extrabold text-gray-800 rounded-lg p-1.5 focus:bg-[#FFE66D] outline-none"
                    >
                      <option value="">-- Choose Role --</option>
                      <option value="topic">Part A: Topic Sentence (Rephrases Hook)</option>
                      <option value="opinion">Part B: Author Opinion (Sets Side)</option>
                      <option value="expect">Part C: Reader Roadmap (Tells What to Expect)</option>
                    </select>
                  </div>
                </div>
              ))}
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t-2 border-black">
            <button
              onClick={checkIntroMatching}
              className="w-full bg-[#FFE66D] hover:bg-[#ffd51a] text-black border-2 border-black font-black text-xs rounded-xl py-3 px-4 transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center gap-2 cursor-pointer"
            >
              Verify Sentence Roles
            </button>
            {matchChecked && (
              <div
                className={`mt-3 p-3 text-xs font-black border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-center ${
                  matchCorrect
                    ? "bg-[#4ECDC4]/20 text-teal-900"
                    : "bg-[#FF6B6B]/25 text-rose-950"
                }`}
              >
                {matchCorrect
                  ? "🎉 Spot on! Sentence roles mapping is 100% correct. You earned +10 Stars!"
                  : "❌ Wrong mapping! Hint: Sentence 1 is the hook (topic), Sentence 2 holds 'opinion' (opinion), and Sentence 3 says what you will look at (roadmap). Try again!"}
              </div>
            )}
          </div>
        </div>
      </div>
 
      {/* Activity 3: Mini Question Cards */}
      <div id="intro-questions" className="bg-white rounded-[2rem] border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(255,230,109,1)] text-[#2D3436]">
        <h3 id="analysis-questions-title" className="text-lg font-black text-[#2D3436] mb-2 font-display flex items-center gap-2 border-b-2 border-dashed border-gray-200 pb-3">
          <HelpCircle className="text-[#FF6B6B] animate-bounce stroke-[2.5]" />
          Activity 3: Essay Analysis Challenge 🧠
        </h3>
        <p className="text-xs text-gray-500 font-bold mb-6">
          B1 Exam Tip: Knowing prepositions, pauses, and syntax in introductory sentences helps you avoid grammar point deductions!
        </p>
 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {introQuestions.map((q) => {
            const chosen = qAnswers[q.id];
            const isDone = qSubmitted[q.id];
            const isCorrect = chosen === q.correctIdx;
 
            return (
              <div key={q.id} className="p-4 bg-[#FFF9F2] border-2 border-black rounded-2xl flex flex-col justify-between shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
                <div>
                  <h4 className="text-xs font-black text-slate-800 leading-relaxed font-display">
                    {q.question}
                  </h4>
                  <div className="mt-4 space-y-2.5">
                    {q.options.map((opt, oIdx) => (
                      <button
                        key={opt}
                        onClick={() => !isDone && handleQAnswer(q.id, oIdx)}
                        disabled={isDone}
                        className={`w-full text-left font-bold text-[11px] p-3 rounded-xl border-2 border-black transition-all flex items-center justify-between cursor-pointer ${
                          isDone
                            ? oIdx === q.correctIdx
                              ? "bg-[#4ECDC4] text-white"
                              : oIdx === chosen
                              ? "bg-[#FF6B6B] text-white"
                              : "bg-gray-100 text-gray-400 border-gray-350"
                            : "bg-white hover:bg-[#FFE66D] hover:translate-y-[-1px] text-[#2D3436] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
                        }`}
                      >
                        <span>{opt}</span>
                        {isDone && oIdx === q.correctIdx && (
                          <span className="bg-black text-white text-[9px] px-1.5 py-0.5 rounded font-black">CORRECT</span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
 
                {isDone && (
                  <div className={`mt-4 p-3.5 rounded-lg text-xs leading-relaxed border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${isCorrect ? "bg-[#4ECDC4]/20 text-teal-900" : "bg-white text-slate-800"}`}>
                    <p className="font-black flex items-center gap-1 font-display">
                      {isCorrect ? "⭐ Correct!" : "💡 Explanation!"}
                    </p>
                    <p className="mt-1 font-semibold">{q.explanation}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
