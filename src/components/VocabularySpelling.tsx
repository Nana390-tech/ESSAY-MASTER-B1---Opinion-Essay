import React, { useState } from "react";
import { Star, FileCheck, Keyboard, Eye, Check, AlertCircle, HelpCircle } from "lucide-react";

interface VocabularySpellingProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
}

export default function VocabularySpelling({ onComplete, onAddStars }: VocabularySpellingProps) {
  // Game 1: Spell Essential Opinion Essay Words! (Page 10, 13, 17 spelling fixes)
  const spellingQuiz = [
    { id: "opinion", misspelled: "opinon", correct: "opinion", context: "In my opinion, living in a house is better.", label: "In my ________, living in a house is better.", hint: "Noun: your personal view or belief." },
    { id: "however", misspelled: "howevr", correct: "however", context: "However, some people think the opposite.", label: "________, some people think the opposite.", hint: "Transitional linker: showing contrast / opposite view." },
    { id: "secondly", misspelled: "secndly", correct: "secondly", context: "Secondly, they believe that flats are noisy.", label: "________, they believe that flats are noisy.", hint: "Transitional linker: introducing the second reason." },
    { id: "believe", misspelled: "belive", correct: "believe", context: "Secondly, they believe that flats are dangerous.", label: "Secondly, they ________ that flats are dangerous.", hint: "Verb: to accept that something is true." },
    { id: "conclusion", misspelled: "conclution", correct: "conclusion", context: "In conclusion, I feel that houses are better.", label: "In ________, I feel that houses are better.", hint: "Noun: the final paragraph or decision of an essay." }
  ];

  const [spellingAnswers, setSpellingAnswers] = useState<{ [key: string]: string }>({});
  const [spellingChecks, setSpellingChecks] = useState<{ [key: string]: boolean }>({});
  const [spellingShowErr, setSpellingShowErr] = useState<{ [key: string]: boolean }>({});

  const handleInputChange = (id: string, val: string) => {
    setSpellingAnswers(prev => ({ ...prev, [id]: val }));
    // Hide error banner once the student changes input text
    setSpellingShowErr(prev => ({ ...prev, [id]: false }));
  };

  const verifySpellingAnswer = (id: string, correctVal: string) => {
    const userVal = (spellingAnswers[id] || "").trim().toLowerCase();
    const isCorrect = userVal === correctVal.toLowerCase();
    
    const updatedSpellingChecks = { ...spellingChecks, [id]: isCorrect };
    setSpellingChecks(updatedSpellingChecks);
    
    if (isCorrect) {
      setSpellingShowErr(prev => ({ ...prev, [id]: false }));
      if (!spellingChecks[id]) {
        onAddStars(5);
      }
    } else {
      setSpellingShowErr(prev => ({ ...prev, [id]: true }));
    }

    if (
      spellingQuiz.every(q => updatedSpellingChecks[q.id]) &&
      doubleLetterQuiz.every((_, idx) => doubleChecks[idx]) &&
      verbSolved.length === irregularOptions.length
    ) {
      onComplete(100);
    }
  };

  // Game 2: Double Letters quiz (Words from essay with double letters)
  const doubleLetterQuiz = [
    { text: "We ch_ _se to drive electric cars.", answer: "oo", word: "choose", hint: "Contains a double vowel for the 'oo' sound." },
    { text: "Writing an e_ _ay of 250 words is challenging.", answer: "ss", word: "essay", hint: "A standard academic writing format." },
    { text: "Some people disag_ _e with my opinion.", answer: "ee", word: "disagree", hint: "Opposing of agree; has double 'e' at the end." },
    { text: "Studying in online courses is di_ _icult.", answer: "ff", word: "difficult", hint: "It has a double 'f' next to each other." },
    { text: "If we changed cars, there would be less po_ _ution.", answer: "ll", word: "pollution", hint: "Damage to clean air; contains a double 'l'." }
  ];

  const [doubleAnswers, setDoubleAnswers] = useState<{ [key: string]: string }>({});
  const [doubleChecks, setDoubleChecks] = useState<{ [key: string]: boolean }>({});

  const handleDoubleCheck = (id: string, user: string, answer: string) => {
    setDoubleAnswers(prev => ({ ...prev, [id]: user }));
    const cleanUser = user.trim().toLowerCase();
    const isCorrect = cleanUser === answer;
    
    const updatedDoubleChecks = { ...doubleChecks, [id]: isCorrect };
    setDoubleChecks(updatedDoubleChecks);
    
    if (isCorrect && !doubleChecks[id]) {
      onAddStars(5);
    }

    if (
      spellingQuiz.every(q => spellingChecks[q.id]) &&
      doubleLetterQuiz.every((_, idx) => updatedDoubleChecks[idx]) &&
      verbSolved.length === irregularOptions.length
    ) {
      onComplete(100);
    }
  };

  // Game 3: Rapid Irregular Past Simple connectors (Page 31)
  const irregularOptions = [
    { verb: "be", past: "was/were" },
    { verb: "go", past: "went" },
    { verb: "have", past: "had" },
    { verb: "make", past: "made" },
    { verb: "do", past: "did" },
    { verb: "take", past: "took" },
    { verb: "write", past: "wrote" },
    { verb: "read", past: "read" },
    { verb: "get", past: "got" },
    { verb: "buy", past: "bought" }
  ];

  const [selectedVerb, setSelectedVerb] = useState("");
  const [selectedPast, setSelectedPast] = useState("");
  const [verbSolved, setVerbSolved] = useState<string[]>([]);

  const handleIrregularMatch = (v: string, p: string) => {
    const originalPair = irregularOptions.find(o => o.verb === v);
    if (originalPair && originalPair.past === p) {
      const newlySolved = [...verbSolved, v];
      setVerbSolved(newlySolved);
      onAddStars(5);
      // Reset selections
      setSelectedVerb("");
      setSelectedPast("");

      // Check ultimate completion
      if (
        spellingQuiz.every(q => spellingChecks[q.id]) &&
        doubleLetterQuiz.every((_, idx) => doubleChecks[idx]) &&
        newlySolved.length === irregularOptions.length
      ) {
        onComplete(100);
      }
    } else {
      // wrong selection cue
      setSelectedVerb("");
      setSelectedPast("");
    }
  };

  const handleVerbClick = (verb: string) => {
    if (selectedPast) {
      handleIrregularMatch(verb, selectedPast);
    } else {
      setSelectedVerb(verb);
    }
  };

  const handlePastClick = (past: string) => {
    if (selectedVerb) {
      handleIrregularMatch(selectedVerb, past);
    } else {
      setSelectedPast(past);
    }
  };

  const isSpellingQuizComplete = spellingQuiz.every(q => spellingChecks[q.id]);
  const isDoubleQuizComplete = doubleLetterQuiz.every((_, idx) => doubleChecks[idx]);
  const isIrregularComplete = verbSolved.length === irregularOptions.length;

  return (
    <div id="vocab-spelling-root" className="space-y-12">
      {/* Visual Header */}
      <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
        <h2 id="vocab-heading-1" className="text-2xl sm:text-3xl font-black text-[#2D3436] flex items-center gap-2 font-display">
              <Keyboard className="text-[#FF6B6B] stroke-[2.5]" />
              Vocabulary & Spelling Workshop 📝
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl font-semibold leading-relaxed text-sm sm:text-base">
              Correct spelling and standard verbs are critical factors for your vocabulary exam score. 
              Master academic double letters, solve the workbook silent consonants mystery, and link irregular past simple words properly!
            </p>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Essay Spelling Lab */}
        <div id="essay-spelling-lab" className="bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#FFE66D] text-black border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Opinion Essay Spelling
              </span>
              <span id="star-tracker" className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                Score: {spellingQuiz.filter(q => spellingChecks[q.id]).length} / 5
              </span>
            </div>

            <h3 id="essay-spelling-label" className="text-lg font-black text-[#2D3436] font-display">
              Activity 1: Spell Essay Words! ✍️
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-5 font-semibold">
              Correct the spelling of these frequently misspelled opinion essay words to complete the sentences properly.
            </p>

            <div className="space-y-4">
              {spellingQuiz.map((q) => {
                const answered = spellingAnswers[q.id] || "";
                const isCorrect = spellingChecks[q.id] || false;
                const showErr = spellingShowErr[q.id] || false;

                return (
                  <div key={q.id} className="p-3.5 bg-[#FFF9F2] border-2 border-black rounded-xl space-y-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-dashed border-gray-300 pb-1.5">
                      <span className="text-[11px] font-black text-rose-700 bg-rose-50 border border-rose-300 px-2 py-0.5 rounded">
                        Misspelled: &quot;{q.misspelled}&quot;
                      </span>
                      <span className="text-[10px] text-gray-500 font-bold italic">
                        {q.hint}
                      </span>
                    </div>

                    <p className="text-xs font-semibold text-gray-800 leading-relaxed font-sans">{q.label}</p>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        value={answered}
                        disabled={isCorrect}
                        onChange={(e) => handleInputChange(q.id, e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" && !isCorrect) {
                            verifySpellingAnswer(q.id, q.correct);
                          }
                        }}
                        placeholder="Type correct spelling..."
                        className={`flex-1 p-2 border-2 border-black font-black text-xs rounded-lg outline-none focus:bg-[#FFE66D] ${
                          isCorrect ? "bg-[#4ECDC4]/20 text-teal-900 border-dashed" : "bg-white text-gray-850"
                        }`}
                      />
                      {isCorrect ? (
                        <span className="text-[10px] uppercase font-black px-3 py-2 border-2 border-black rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] leading-none bg-[#4ECDC4] text-white flex items-center gap-1">
                          <Check className="w-3 h-3 stroke-[3]" /> Yes!
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => verifySpellingAnswer(q.id, q.correct)}
                          className="text-[10px] uppercase font-black px-3 py-2 border-2 border-black rounded shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] leading-none bg-[#FFE66D] hover:bg-[#FFE66D]/80 text-black cursor-pointer transition-transform duration-75 active:translate-y-[2px]"
                        >
                          Check 🔍
                        </button>
                      )}
                    </div>

                    {showErr && (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-red-650 bg-red-50 border-2 border-red-200 p-2 rounded-lg animate-shake">
                        <AlertCircle className="w-4 h-4 text-[#FF6B6B]" />
                        <span>Incorrect spelling! Please check your double letters, vowels, or silent parts and try again.</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t-2 border-black">
            {isSpellingQuizComplete ? (
              <p className="text-center font-black text-teal-900 text-xs flex items-center justify-center gap-1">
                🌟 Essay spelling perfectly mastered! You are ready to write with precision!
              </p>
            ) : (
              <p className="text-center font-bold text-gray-500 text-xs">
                Correct all spelling mistakes to claim 25 stars total.
              </p>
            )}
          </div>
        </div>
 
        {/* Double Letters Lab */}
        <div id="double-letters-lab" className="bg-white border-3 border-black rounded-[2rem] p-6 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#4ECDC4] text-white border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Double Letter Grids
              </span>
              <span className="flex items-center gap-1 text-xs text-black font-black bg-white border-2 border-black px-2.5 py-1 rounded-full shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                Score: {doubleLetterQuiz.filter((_, idx) => doubleChecks[idx]).length} / 5
              </span>
            </div>
 
            <h3 id="double-letters-label" className="text-lg font-black text-[#2D3436] font-display">
              Activity 2: Missing Double Letters! ⌨️
            </h3>
            <p className="text-gray-500 text-xs mt-1 mb-5 font-semibold">
              Type the missing double vowels or consonants (e.g. <strong>oo</strong>, <strong>ss</strong>, <strong>ff</strong>, <strong>ll</strong>, etc.) to complete the sentence gap.
            </p>
 
            <div className="space-y-4">
              {doubleLetterQuiz.map((q, idx) => {
                const userVal = doubleAnswers[idx] || "";
                const isCorrect = doubleChecks[idx];
 
                return (
                  <div key={idx} className="p-3.5 bg-[#FFF9F2] border-2 border-black rounded-xl space-y-2.5 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    <p className="text-xs font-bold text-gray-800 leading-relaxed font-sans">{q.text}</p>
                    <div className="flex items-center gap-3">
                      <input
                        type="text"
                        maxLength={2}
                        value={userVal}
                        onChange={(e) => handleDoubleCheck(idx.toString(), e.target.value, q.answer)}
                        placeholder="--"
                        className={`w-12 text-center p-1.5 border-2 border-black font-black text-xs rounded-lg outline-none focus:bg-[#FFE66D] ${
                          isCorrect ? "bg-[#4ECDC4]/20 text-teal-900" : "bg-white text-gray-850"
                        }`}
                      />
                      <span className="text-[10px] text-gray-500 font-extrabold uppercase">
                        {isCorrect ? "✓ Solved: " + q.word : "Hint: " + q.hint}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
 
          <div className="mt-8 pt-4 border-t-2 border-black">
            {isDoubleQuizComplete ? (
              <p className="text-center font-black text-teal-900 border-2 border-black p-2.5 rounded-xl bg-[#4ECDC4]/20 text-xs uppercase tracking-wide">
                ⭐ Double Spelling Patterns complete! Perfect spelling logs.
              </p>
            ) : (
              <p className="text-center font-bold text-gray-500 text-xs">
                Type the correct matching twin characters to unlock credentials.
              </p>
            )}
          </div>
        </div>
      </div>
 
      {/* Activity 3: Irregular Verbs Memory Connector (Page 31) */}
      <div id="irregular-past-connector" className="bg-white rounded-[2rem] border-4 border-black p-6 shadow-[8px_8px_0px_0px_rgba(255,230,109,1)]">
        <h3 id="irregular-past-label" className="text-lg font-black text-[#2D3436] mb-2 font-display flex items-center gap-2 border-b-2 border-dashed border-gray-200 pb-3">
          <FileCheck className="text-[#FF6B6B] animate-bounce stroke-[2.5]" />
          Activity 3: Irregular Past Simple Connector ⚡
        </h3>
        <p className="text-xs text-gray-500 mb-6 leading-relaxed font-semibold">
          Second Conditional structures require irregular past verbs in the <strong>&quot;If...&quot;</strong> clause (e.g., <em>&quot;If everyone <strong>had</strong> a computer...&quot;</em>). Connect the base verb to its correct irregular past simple spelling!
        </p>
 
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Base Verbs Column */}
          <div>
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 font-display">Base Infinitive Verbs:</p>
            <div className="grid grid-cols-2 gap-3">
              {irregularOptions.map((item) => {
                const solved = verbSolved.includes(item.verb);
                const active = selectedVerb === item.verb;
 
                return (
                  <button
                    key={item.verb}
                    disabled={solved}
                    onClick={() => handleVerbClick(item.verb)}
                    className={`p-3 text-xs font-black rounded-xl border-2 border-black text-center transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                      solved
                        ? "bg-[#4ECDC4] border-2 border-black text-white pointer-events-none opacity-85"
                        : active
                        ? "bg-[#FF6B6B] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-102"
                        : "bg-white text-gray-700 hover:bg-[#FFE66D]"
                    }`}
                  >
                    {item.verb} {solved && "✓"}
                  </button>
                );
              })}
            </div>
          </div>
 
          {/* Past Simple Column */}
          <div>
            <p className="text-xs font-black text-gray-500 uppercase tracking-widest mb-3 font-display font-sans">Irregular Past Forms:</p>
            <div className="grid grid-cols-2 gap-3">
              {/* Shuffle/Map the past keys independently or sort differently so it's a real puzzle */}
              {[...irregularOptions]
                .sort((a, b) => a.past.localeCompare(b.past))
                .map((item) => {
                  const solved = verbSolved.includes(item.verb);
                  const active = selectedPast === item.past;
 
                  return (
                    <button
                      key={item.past}
                      disabled={solved}
                      onClick={() => handlePastClick(item.past)}
                      className={`p-3 text-xs font-black font-mono rounded-xl border-2 border-black text-center transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] ${
                        solved
                          ? "bg-[#4ECDC4] border-2 border-black text-white pointer-events-none opacity-85"
                          : active
                          ? "bg-[#FF6B6B] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] scale-102"
                          : "bg-white text-gray-700 hover:bg-[#FFE66D]"
                      }`}
                    >
                      {item.past}
                    </button>
                  );
                })}
            </div>
          </div>
        </div>
 
        {/* Completion details */}
        {isIrregularComplete && (
          <div className="mt-8 p-4 bg-[#4ECDC4]/20 text-[#2D3436] text-center text-xs font-black rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            🥇 Master connection formed! You linked all base verbs to their irregular past matching profiles cleanly. You are ready to produce essays!
          </div>
        )}
      </div>
    </div>
  );
}
