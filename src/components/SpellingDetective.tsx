import React, { useState } from "react";
import { Star, ShieldAlert, BadgeInfo, CheckCircle, RefreshCw, Wand2 } from "lucide-react";

interface SpellingDetectiveProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
}

interface ErrorWord {
  id: string;
  originalText: string;
  correctText: string;
  errorType: "spelling" | "punctuation";
  explanation: string;
  hint: string;
}

export default function SpellingDetective({ onComplete, onAddStars }: SpellingDetectiveProps) {
  // Game 1: My Side Paragraph Errors (Electric Cars - Pg 10)
  const paragraph1Errors: ErrorWord[] = [
    {
      id: "e1_1",
      originalText: "opinon",
      correctText: "opinion",
      errorType: "spelling",
      hint: "Add an 'i' between 'n' and 'o' to spell this word correctly.",
      explanation: "'opinon' is a common spelling mistake. The correct spelling is 'opinion'."
    },
    {
      id: "e1_2",
      originalText: "that,",
      correctText: "that",
      errorType: "punctuation",
      hint: "Remove the comma after the introductory linker 'that'.",
      explanation: "Do not put a comma after the word 'that' in 'reason is that...'"
    },
    {
      id: "e1_3",
      originalText: "Secndly,",
      correctText: "Secondly,",
      errorType: "spelling",
      hint: "Needs an 'o'. It comes from the ordinal word 'second'.",
      explanation: "'Secndly' is missing an 'o'. It should be written as 'Secondly,'."
    },
    {
      id: "e1_4",
      originalText: "for",
      correctText: "For",
      errorType: "punctuation",
      hint: "Remember to capitalize the first letter of a sentence after a full stop.",
      explanation: "The start of a sentence ('For example,') must always begin with a capital letter."
    },
    {
      id: "e1_5",
      originalText: "reson",
      correctText: "reason",
      errorType: "spelling",
      hint: "Contains a silent 'a'. It stems from Latin roots.",
      explanation: "'reson' is spelled incorrectly. The correct spelling is 'reason'."
    },
    {
      id: "e1_6",
      originalText: "that,",
      correctText: "that",
      errorType: "punctuation",
      hint: "Remove the comma after 'that'. It disrupts the flow of the clause.",
      explanation: "Like before, avoid introducing unsolicited commas after 'that' in 'means that they...'"
    }
  ];

  // Game 2: Opposite Side Paragraph Errors (Unhealthy Sports - Pg 17)
  const paragraph2Errors: ErrorWord[] = [
    {
      id: "e2_1",
      originalText: "However",
      correctText: "However,",
      errorType: "punctuation",
      hint: "Remember to add a comma directly after introductory transition words.",
      explanation: "Always place a comma after sentence connectors like 'However,', 'Firstly,', etc."
    },
    {
      id: "e2_2",
      originalText: "Fistly",
      correctText: "Firstly,",
      errorType: "spelling",
      hint: "Needs an 'r'. It's based on the word 'first'.",
      explanation: "'Fistly' has multiple errors. It is spelling 'Firstly' and needs a following comma."
    },
    {
      id: "e2_3",
      originalText: "thet",
      correctText: "that",
      errorType: "spelling",
      hint: "Change the vowel. It should be 'that'.",
      explanation: "The subordinating conjunction is spelled 'that', not 'thet'."
    },
    {
      id: "e2_4",
      originalText: "clame",
      correctText: "claim",
      errorType: "spelling",
      hint: "Use 'ai' vowel blend instead of 'a_e'.",
      explanation: "'clame' is a phonetic error. The correct English spelling is 'claim'."
    },
    {
      id: "e2_5",
      originalText: "coud",
      correctText: "could",
      errorType: "spelling",
      hint: "Needs a silent letter 'l' which matches the spelling pattern -ould.",
      explanation: "'coud' is missing the silent letter 'l'. The correct form is 'could'."
    },
    {
      id: "e2_6",
      originalText: "example",
      correctText: "example,",
      errorType: "punctuation",
      hint: "Place a comma to isolate transition phrases like 'For example'.",
      explanation: "You must put a comma after introductory example indicators like 'For example,'."
    },
    {
      id: "e2_7",
      originalText: "finally,",
      correctText: "Finally,",
      errorType: "punctuation",
      hint: "Start sentences with a capital letter.",
      explanation: "The connector 'Finally,' starts a new sentence, so it requires a capital F."
    },
    {
      id: "e2_8",
      originalText: "belive",
      correctText: "believe",
      errorType: "spelling",
      hint: "Use the rule: 'i before e except after c'.",
      explanation: "'belive' is incorrect. The correct spelling is 'believe'."
    }
  ];

  const [activeTab, setActiveTab] = useState<"paragraph1" | "paragraph2">("paragraph1");

  // Selection states
  const [selectedError, setSelectedError] = useState<ErrorWord | null>(null);
  const [inputValue, setInputValue] = useState("");
  const [feedback, setFeedback] = useState<{ status: "idle" | "error" | "success"; text: string }>({
    status: "idle",
    text: ""
  });

  // Track resolved errors
  const [resolvedErrors, setResolvedErrors] = useState<{ [key: string]: boolean }>({});

  const errorsToUse = activeTab === "paragraph1" ? paragraph1Errors : paragraph2Errors;

  const handleWordClick = (wordMap: ErrorWord) => {
    setSelectedError(wordMap);
    setInputValue("");
    setFeedback({ status: "idle", text: "" });
  };

  const handleCheckCorrection = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedError) return;

    if (inputValue.trim().toLowerCase() === selectedError.correctText.toLowerCase()) {
      setFeedback({
        status: "success",
        text: `🎉 Marvelous job! Correct! \n\nExplanation: ${selectedError.explanation}`
      });
      setResolvedErrors(prev => ({ ...prev, [selectedError.id]: true }));
      onAddStars(5);

      // Check if all are complete
      const totalForThis = errorsToUse.length;
      const newlyResolved = { ...resolvedErrors, [selectedError.id]: true };
      const solvedCurrent = errorsToUse.filter(e => newlyResolved[e.id]).length;
      
      if (solvedCurrent === totalForThis) {
        // Evaluate overall completion
        const p1Solved = paragraph1Errors.every(e => newlyResolved[e.id]);
        const p2Solved = paragraph2Errors.every(e => newlyResolved[e.id]);
        if (p1Solved && p2Solved) {
          onComplete(100);
        }
      }
    } else {
      setFeedback({
        status: "error",
        text: `❌ Not quite! Attempt: "${inputValue}". Hint: ${selectedError.hint}`
      });
    }
  };

  const getParagraphText = () => {
    if (activeTab === "paragraph1") {
      return (
        <span className="leading-loose select-none font-sans text-gray-700">
          I have three main reasons for my{" "}
          {renderInteractiveWord("e1_1", "opinon")} . My first reason is{" "}
          {renderInteractiveWord("e1_2", "that,")} electric cars are greener than petrol cars. For example, they do not produce CO2.{" "}
          {renderInteractiveWord("e1_3", "Secndly,")} electric cars are quieter than petrol cars.{" "}
          {renderInteractiveWord("e1_4", "for")} example, a Nissan Patrol makes a lot of noise, but an electric car goes silently. My third{" "}
          {renderInteractiveWord("e1_5", "reson")} is{" "}
          {renderInteractiveWord("e1_6", "that,")} electric cars are slower. This means that they are usually safer, because driving fast causes accidents, according to a newspaper article I read recently.
        </span>
      );
    } else {
      return (
        <span className="leading-loose select-none font-sans text-gray-700">
          {renderInteractiveWord("e2_1", "However")} some people think the opposite.{" "}
          {renderInteractiveWord("e2_2", "Fistly")} they say{" "}
          {renderInteractiveWord("e2_3", "thet")} children who do not like sport should not have to do it, which I don’t agree with. Secondly, they{" "}
          {renderInteractiveWord("e2_4", "clame")} that some young people are too unhealthy to play sports, which{" "}
          {renderInteractiveWord("e2_5", "coud")} be a problem. For{" "}
          {renderInteractiveWord("e2_6", "example")} children who are very fat cannot play football.{" "}
          {renderInteractiveWord("e2_7", "finally,")} they{" "}
          {renderInteractiveWord("e2_8", "belive")} that some schools do not have places where children can do sports.
        </span>
      );
    }
  };

  const renderInteractiveWord = (id: string, defaultText: string) => {
    const isResolved = resolvedErrors[id];
    const isSelected = selectedError?.id === id;
    const targetError = errorsToUse.find(e => e.id === id);

    if (!targetError) return <span>{defaultText}</span>;

    return (
      <button
        onClick={() => handleWordClick(targetError)}
        className={`px-1.5 py-0.5 mx-0.5 rounded-md font-mono text-xs font-black transition-all cursor-pointer ${
          isResolved
            ? "bg-[#4ECDC4]/20 text-teal-950 border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)]"
            : isSelected
            ? "bg-[#FFE66D] text-black border-2 border-black ring-1 ring-black scale-103 shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            : "bg-[#FF6B6B]/20 text-[#FF6B6B] hover:bg-[#FF6B6B]/45 border-2 border-dashed border-black"
        }`}
      >
        {isResolved ? targetError.correctText : defaultText}
      </button>
    );
  };

  const currentSolvedCount = errorsToUse.filter(e => resolvedErrors[e.id]).length;
  const isTabFullySolved = currentSolvedCount === errorsToUse.length;

  return (
    <div id="spelling-detective-root" className="space-y-12">
      {/* Title Panel */}
      <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
        <h2 id="detective-heading-1" className="text-2xl sm:text-3xl font-black text-[#2D3436] flex items-center gap-2 font-display">
          <ShieldAlert className="text-[#FF6B6B] stroke-[2.5]" />
          Punctuation & Spelling Detective 🔍
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl font-semibold leading-relaxed text-sm sm:text-base">
          Writing examiners penalize silly grammar and spelling slips terribly. 
          Audit and arrest the mistakes inside these actual student practice drafts to earn points!
        </p>

        {/* Multi-chapter mode tabs */}
        <div className="flex flex-wrap gap-3 mt-6">
          <button
            onClick={() => {
              setActiveTab("paragraph1");
              setSelectedError(null);
            }}
            className={`font-black text-xs px-4 py-3 rounded-xl cursor-pointer transition-all border-2 border-black ${
              activeTab === "paragraph1"
                ? "bg-[#FF6B6B] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white text-gray-800 hover:bg-[#FFE66D] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            }`}
          >
            Level 1: My Side Draft (6 Bugs)
          </button>
          <button
            onClick={() => {
              setActiveTab("paragraph2");
              setSelectedError(null);
            }}
            className={`font-black text-xs px-4 py-3 rounded-xl cursor-pointer transition-all border-2 border-black ${
              activeTab === "paragraph2"
                ? "bg-[#FF6B6B] text-white shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]"
                : "bg-white text-gray-800 hover:bg-[#FFE66D] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]"
            }`}
          >
            Level 2: Opposite Side Draft (8 Bugs)
          </button>
        </div>
      </div>

      {/* Main Game Interface */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Paragraph panel (Column-span 7) */}
        <div className="lg:col-span-7 bg-white p-6 sm:p-8 rounded-[2rem] border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4">
              <span className="text-[10px] font-black bg-[#FFE66D] text-black border border-black px-3 py-1 rounded-full uppercase tracking-wider">
                Active Evidence File
              </span>
              <span className="text-xs text-black bg-white px-2.5 py-1 rounded-full font-black border-2 border-black flex items-center gap-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <Star className="w-4 h-4 fill-[#FFE66D] stroke-black" />
                Score: {currentSolvedCount} / {errorsToUse.length} Solved (+5 Stars/Bug)
              </span>
            </div>

            <h3 id="evidence-title-label" className="text-base font-black text-[#2D3436] mb-3 font-display">
              Click on any highlighted <span className="text-[#FF6B6B]">dashed word</span> to examine it:
            </h3>

            {/* Simulated clipboard document layout */}
            <div className="bg-[#FFF9F2] rounded-2xl p-6 sm:p-8 border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] relative max-w-xl mx-auto overflow-hidden">
              {getParagraphText()}
            </div>
          </div>

          <div className="mt-8 pt-4 border-t-2 border-black">
            {isTabFullySolved ? (
              <div className="p-4 bg-[#4ECDC4]/20 border-2 border-black rounded-xl text-center text-teal-950 text-xs font-black flex items-center justify-center gap-2">
                <CheckCircle className="text-[#4ECDC4]" />
                Evidence File Solved! All errors arrested. Fantastic auditing work!
              </div>
            ) : (
              <p className="text-center font-bold text-gray-500 text-xs">
                Click on each error word, identify the mistake, and enter the corrected form exactly (with matching commas or capital letters where appropriate).
              </p>
            )}
          </div>
        </div>

        {/* Detective Tool side-editor (Column-span 5) */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {selectedError ? (
            <div className="bg-white p-6 rounded-[2rem] border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-5">
              <div className="flex items-center justify-between">
                <span className="text-[10px] bg-[#FFE66D] text-black border border-black px-2.5 py-1 rounded font-black flex items-center gap-1 leading-none uppercase shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  <BadgeInfo className="w-4 h-4" /> Bug Identified
                </span>
                <span className="text-xs font-extrabold text-[#2D3436] uppercase tracking-widest font-mono">
                  Type: {selectedError.errorType}
                </span>
              </div>

              <div>
                <span className="text-[10px] uppercase font-black text-gray-500 tracking-wider">Suspect word:</span>
                <p className="text-3xl font-black text-[#FF6B6B] mt-1 font-mono tracking-wider select-none">{selectedError.originalText}</p>
              </div>

              {resolvedErrors[selectedError.id] ? (
                <div className="space-y-3">
                  <div className="bg-[#4ECDC4]/20 p-4 border-2 border-black rounded-xl text-[#2D3436]">
                    <p className="text-[10px] font-black text-teal-950 uppercase">Status: Corrected</p>
                    <p className="text-sm font-black mt-1">Written as: &quot;{selectedError.correctText}&quot;</p>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed bg-white border border-gray-200 p-3 rounded-lg font-medium">
                    {selectedError.explanation}
                  </p>
                </div>
              ) : (
                <form onSubmit={handleCheckCorrection} className="space-y-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-black text-gray-700">Type the corrected format exactly:</label>
                    <input
                      type="text"
                      required
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      placeholder="e.g. opinion"
                      className="w-full bg-white border-2 border-black rounded-lg p-3 text-sm text-gray-800 outline-none focus:bg-[#FFE66D]"
                      autoFocus
                    />
                  </div>

                  {feedback.status === "error" && (
                    <div className="p-3.5 bg-[#FF6B6B]/25 text-[#2D3436] text-xs font-black rounded-xl border-2 border-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] leading-relaxed">
                      {feedback.text}
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-[#FF6B6B] hover:bg-[#ff5555] text-white border-2 border-black font-black text-xs uppercase tracking-wider rounded-xl py-3 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] cursor-pointer transition-all flex items-center justify-center gap-2"
                  >
                    <Wand2 className="w-4 h-4 text-white" /> Apply correction
                  </button>
                </form>
              )}

              {feedback.status === "success" && (
                <div className="p-4 bg-[#4ECDC4]/20 text-[#2D3436] text-xs font-black rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] leading-relaxed space-y-1">
                  <p className="font-extrabold text-[#4ECDC4] text-sm font-display">⭐ Bravo!</p>
                  <p>{feedback.text}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white border-3 border-dashed border-black rounded-[2rem] p-8 text-center flex flex-col items-center justify-center min-h-[220px]">
              <ShieldAlert className="w-12 h-12 text-[#FF6B6B] stroke-2 animate-bounce" />
              <h4 className="font-black text-gray-700 mt-3 font-sans text-sm">No Suspect Examined</h4>
              <p className="text-xs text-gray-500 font-semibold mt-1 max-w-xs leading-relaxed">
                To start auditing, click on any of the reddish highlighted words or punctuation errors in the interactive evidence paragraph on the left.
              </p>
            </div>
          )}

          {/* Quick Explanation Aid */}
          <div className="bg-[#FFF9F2] border-2 border-black rounded-2xl p-5 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
            <h4 className="font-black text-black text-xs flex items-center gap-1.5 uppercase tracking-wide font-display">
              🕵️‍♂️ Case Solver Rules
            </h4>
            <ul className="text-[11px] text-gray-700 mt-3.5 space-y-2 list-disc pl-4 font-sans font-semibold">
              <li><strong>Spelling errors</strong> usually happen due to missing silent letters (e.g. <em>reason</em> with 'a', <em>Secondly</em> preserving the root).</li>
              <li><strong>Punctuation errors</strong> usually appear as extraneous commas after introducing 'that' (e.g. <em>&quot;means that they...&quot;</em> has NO comma!).</li>
              <li>Introductory transition words always need capitalization and a following comma (e.g. <em>However,</em>, <em>Finally,</em>).</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
