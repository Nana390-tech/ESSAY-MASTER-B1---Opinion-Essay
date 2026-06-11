import React, { useState, useEffect } from "react";
import { ESSAY_TOPICS, INITIAL_DRAFT } from "../data/lessonsData";
import { 
  Star, FileText, CheckCircle, Eye, EyeOff, 
  Clipboard, RefreshCw, Sparkles, AlertCircle,
  Printer, Download, Upload, Trash2 
} from "lucide-react";

interface EssayStudioProps {
  onComplete: (score: number) => void;
  onAddStars: (stars: number) => void;
  draftState: typeof INITIAL_DRAFT;
  setDraftState: React.Dispatch<React.SetStateAction<typeof INITIAL_DRAFT>>;
  userTopic: string;
  setUserTopic: (topic: string) => void;
}

export default function EssayStudio({
  onComplete,
  onAddStars,
  draftState,
  setDraftState,
  userTopic,
  setUserTopic
}: EssayStudioProps) {
  const activeTopic = ESSAY_TOPICS.find((t) => t.id === userTopic) || ESSAY_TOPICS[0];
  const [showSample, setShowSample] = useState(false);
  const [freeMode, setFreeMode] = useState(false);
  const [essayText, setEssayText] = useState("");

  // Export state to JSON file
  const exportStateToJSON = () => {
    const backupData = {
      version: "1.0",
      userTopic,
      freeMode,
      draftState,
      essayText,
      savedAt: new Date().toISOString()
    };
    const blob = new Blob([JSON.stringify(backupData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `essay_opinion_backup_${userTopic}_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  // Import state from uploaded JSON file
  const handleJSONUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const backup = JSON.parse(event.target?.result as string);
        if (backup && typeof backup === "object") {
          if (backup.userTopic) setUserTopic(backup.userTopic);
          if (backup.freeMode !== undefined) setFreeMode(backup.freeMode);
          if (backup.draftState) setDraftState(backup.draftState);
          if (backup.essayText !== undefined) setEssayText(backup.essayText);
          alert("Backup uploaded and restored successfully!");
        } else {
          alert("Invalid backup file structure.");
        }
      } catch (err) {
        alert("Failed to parse JSON file.");
      }
    };
    reader.readAsText(file);
  };

  // Reset current essay to original empty template
  const handleResetEssay = () => {
    if (window.confirm("Are you sure you want to completely reset your essay draft? This will clear all your writing!")) {
      setDraftState(INITIAL_DRAFT);
      setEssayText("");
      const fileInput = document.getElementById("json-import-input") as HTMLInputElement;
      if (fileInput) fileInput.value = "";
    }
  };

  const handleFieldChange = (key: keyof typeof INITIAL_DRAFT, val: string) => {
    setDraftState((prev) => ({ ...prev, [key]: val }));
  };

  // Compile full text from structured fields
  const getCompiledEssay = () => {
    if (freeMode) return essayText;

    const p1 = `${draftState.introTopic} ${draftState.introOpinion} ${draftState.introExpect}`;
    const p2 = `${draftState.body1Intro} ${draftState.body1Reason1} ${draftState.body1Exp1} ${draftState.body1Reason2} ${draftState.body1Exp2} ${draftState.body1Reason3} ${draftState.body1Exp3}`;
    const p3 = `${draftState.body2Intro} ${draftState.body2Reason1} ${draftState.body2Exp1} ${draftState.body2Reason2} ${draftState.body2Exp2} ${draftState.body2Reason3} ${draftState.body2Exp3}`;
    const p4 = `${draftState.conclusionOpinion} ${draftState.conclusionConditional}`;

    return `${p1}\n\n${p2}\n\n${p3}\n\n${p4}`.trim();
  };

  const compiledText = getCompiledEssay();
  const wordCount = compiledText ? compiledText.split(/\s+/).filter(Boolean).length : 0;

  // Evaluation Checklist
  const hasIntro =
    freeMode ||
    (draftState.introTopic.length > 10 &&
      draftState.introOpinion.length > 10 &&
      draftState.introExpect.length > 10);
  const hasBody1 =
    freeMode ||
    (draftState.body1Reason1.length > 10 &&
      draftState.body1Reason2.length > 10 &&
      draftState.body1Reason3.length > 10);
  const hasBody2 =
    freeMode ||
    (draftState.body2Reason1.length > 10 &&
      draftState.body2Reason2.length > 10 &&
      draftState.body2Reason3.length > 10);
  const hasConclusion =
    freeMode ||
    (draftState.conclusionOpinion.length > 10 && draftState.conclusionConditional.length > 10);
  const hasWordCount = wordCount >= 250;

  const isEligible = hasIntro && hasBody1 && hasBody2 && hasConclusion && hasWordCount;

  const handleAutofillFrame = () => {
    // Scaffold initial connectors to help B1 student speed up without writing raw links
    if (userTopic === "electric-cars") {
      setDraftState({
        introTopic: "Many people nowadays choose an electric car rather than a petrol car.",
        introOpinion: "In my opinion, driving an electric car is better, but some people disagree.",
        introExpect: "In this essay, I will look at both sides and give reasons for my opinion.",
        body1Intro: "I have three main reasons for my opinion.",
        body1Reason1: "My first reason is that electric cars are greener than petrol cars.",
        body1Exp1: "For example, they do not produce CO2.",
        body1Reason2: "Secondly, electric cars are quieter than petrol cars.",
        body1Exp2: "For example, a Nissan Patrol makes a lot of noise, but an electric car goes silently.",
        body1Reason3: "My third reason is that electric cars are slower.",
        body1Exp3: "This means that they are usually safer, because driving fast causes accidents, according to a newspaper article I read recently.",
        body2Intro: "However, some people think the opposite.",
        body2Reason1: "Firstly, they say that petrol cars are more exciting than electric cars, which could be true.",
        body2Exp1: "Secondly, they believe that electric cars are not good for long distances.",
        body2Reason2: "This means that they are not good for people who live a long way from their work.",
        body2Exp2: "Finally, they claim that petrol cars are more convenient.",
        body2Reason3: "For example, there are a lot of petrol stations, but not or few charging points.",
        body2Exp3: "This means that they are bad for travel.",
        conclusionOpinion: "In conclusion, I personally feel that driving an electric car is better.",
        conclusionConditional: "If everyone had an electric car, there would be less pollution."
      });
    } else if (userTopic === "smartphones") {
      setDraftState({
        introTopic: "Many people nowadays have smartphones rather than a normal phone.",
        introOpinion: "In my opinion, a smartphone is better than a normal phone, but some people disagree.",
        introExpect: "In this essay, I will look at both sides and give reasons for my opinion.",
        body1Intro: "I have three main reasons for my opinion.",
        body1Reason1: "My first reason is that you can contact friends on your smartphone.",
        body1Exp1: "For example, it is easy to call friends to meet for coffee, a meal or to see a movie.",
        body1Reason2: "Secondly, smartphones are good for social media.",
        body1Exp2: "For example, you can connect with people on Facebook or LinkedIn from your device.",
        body1Reason3: "My third reason is that there are fun games on smartphones.",
        body1Exp3: "This means that you can enjoy yourself when you are waiting for someone.",
        body2Intro: "However, some people think the opposite.",
        body2Reason1: "Firstly, they say that smartphones are easy to steal, which is probably true.",
        body2Exp1: "Secondly, they believe that smartphones are expensive.",
        body2Reason2: "For example, an iPhone costs massive amounts of money.",
        body2Exp2: "Finally, they claim that they stop students studying, according to a newspaper article I read recently.",
        body2Reason3: "This means that many students fail their high school exams.",
        body2Exp3: "This is a serious problem for education in the modern world.",
        conclusionOpinion: "In conclusion, I personally feel that smartphones are better.",
        conclusionConditional: "If everyone had a smartphone, they would spend time with a lot of friends."
      });
    } else {
      // Default fallback starters for other topics
      setDraftState({
        introTopic: `Many people nowadays prefer ${activeTopic.title} compared to alternatives.`,
        introOpinion: "In my opinion, this approach is better, but some people disagree.",
        introExpect: "In this essay, I will look at both sides and give reasons for my opinion.",
        body1Intro: "I have three main reasons for my opinion.",
        body1Reason1: "My first reason is that it keeps life simple.",
        body1Exp1: "For example, it avoids wasting too much time.",
        body1Reason2: "Secondly, it helps people gather together.",
        body1Exp2: "This means that they can talk and share experiences.",
        body1Reason3: "My third reason is that the research shows positive results.",
        body1Exp3: "This is true according to a newspaper article I read recently.",
        body2Intro: "However, some people think the opposite.",
        body2Reason1: "Firstly, they say that it can be expensive, which is probably true.",
        body2Exp1: "Secondly, they believe that some people are too lazy.",
        body2Reason2: "This means that they do not get the full benefits.",
        body2Exp2: "Finally, they claim that the old ways were better.",
        body2Reason3: "For example, they think modern classes are confusing.",
        body2Exp3: "This is why some people still avoid this method.",
        conclusionOpinion: "In conclusion, I personally feel that this way of doing things is better.",
        conclusionConditional: "If everyone tried this new approach, our world would be happier."
      });
    }
  };

  const handleLocalSubmit = () => {
    if (isEligible) {
      onAddStars(50);
      onComplete(100);
    }
  };

  useEffect(() => {
    // If user shifts to free mode, prepopulate compiled essay to prevent loss
    if (freeMode && !essayText) {
      setEssayText(getCompiledEssay());
    }
  }, [freeMode]);

  return (
    <>
      <div id="essay-studio-root" className="space-y-12 print:hidden">
        {/* Visual Hub */}
        <div className="bg-white border-4 border-black rounded-[2.5rem] p-6 sm:p-8 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
          <h2 id="essay-heading-1" className="text-2xl sm:text-3xl font-black text-[#2D3436] flex items-center gap-2 font-display">
            <FileText className="text-[#FF6B6B] stroke-[2.5]" />
            The Opinion Essay Writer Studio ✍️
          </h2>
          <p className="text-gray-600 mt-2 max-w-2xl font-semibold leading-relaxed text-sm sm:text-base">
            Select an exam topic and construct your balanced <strong>250+ word essay</strong>. 
            Use the step-by-step guide frame to ensure you don&apos;t miss transition linkers and grammar elements.
          </p>
   
          {/* Floating Topic Selector */}
          <div className="mt-6 flex flex-wrap items-center gap-4 bg-[#FFF9F2] p-4 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
            <label className="text-xs font-black text-black uppercase tracking-widest font-sans">1. Select Target Exam Question:</label>
            <select
              value={userTopic}
              onChange={(e) => {
                setUserTopic(e.target.value);
                setDraftState(INITIAL_DRAFT);
                setEssayText("");
              }}
              className="bg-white border-2 border-black text-xs rounded-lg p-2.5 font-black text-gray-800 outline-none focus:bg-[#FFE66D]"
            >
              {ESSAY_TOPICS.map((topic) => (
                <option key={topic.id} value={topic.id}>
                  {topic.title}
                </option>
              ))}
            </select>
   
            <button
              onClick={handleAutofillFrame}
              className="ml-auto text-xs font-black text-black hover:bg-[#FFE66D]/75 flex items-center gap-1.5 bg-[#FFE66D] border-2 border-black px-4 py-2.5 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#FF6B6B]" /> Scaffold Topic Answer Model
            </button>
          </div>
        </div>
   
        {/* Prompts details */}
        <div className="bg-[#FFF9F2] p-4 rounded-xl border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] text-[#2D3436]">
          <p className="text-[10px] tracking-wider uppercase font-black text-gray-500">Current Exam Question Prompt:</p>
          <p className="text-sm font-bold text-gray-900 mt-1 leading-relaxed italic">
            &ldquo;{activeTopic.prompt}&rdquo;
          </p>
        </div>

        {/* Essay Utility Toolbar (Print, Save, Restore, Reset) */}
        <div id="essay-utility-toolbar" className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 bg-white p-4 rounded-2xl border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]">
          <button
            onClick={() => window.print()}
            className="flex items-center justify-center gap-2 text-xs font-black text-black bg-[#4ECDC4] hover:bg-[#3fb8b0] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer"
            title="Print essay draft or save as a PDF document"
          >
            <Printer className="w-4 h-4 text-black" />
            Print / Save PDF 🖨️
          </button>

          <button
            onClick={exportStateToJSON}
            className="flex items-center justify-center gap-2 text-xs font-black text-black bg-[#FFE66D] hover:bg-[#edd458] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer"
            title="Export essay to JSON backup file on your device"
          >
            <Download className="w-4 h-4 text-black" />
            Export JSON Backup 💾
          </button>

          <label className="flex items-center justify-center gap-2 text-xs font-black text-black bg-[#E2F0D9] hover:bg-[#c9e2ba] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer text-center relative">
            <Upload className="w-4 h-4 text-black shrink-0" />
            <span>Upload JSON Backup 📂</span>
            <input
              id="json-import-input"
              type="file"
              accept=".json"
              onChange={handleJSONUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
          </label>

          <button
            onClick={handleResetEssay}
            className="flex items-center justify-center gap-2 text-xs font-black text-white bg-[#FF6B6B] hover:bg-[#ea5555] border-2 border-black p-3 rounded-xl shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-colors cursor-pointer"
            title="Reset your draft to start fresh for this topic"
          >
            <Trash2 className="w-4 h-4 text-white" />
            Reset Draft 🔄
          </button>
        </div>
 
      {/* Layout Split: Side checklist & Side Editor */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Editor Box */}
        <div className="lg:col-span-8 bg-white p-6 rounded-[2rem] border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
            <h3 id="drafting-header" className="text-base font-black text-[#2D3436] font-display">
              Interactive Blueprint Writer
            </h3>
            <div className="flex bg-neutral-100 p-1 rounded-lg border border-black shrink-0">
              <button
                onClick={() => setFreeMode(false)}
                className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-md cursor-pointer transition-all ${
                  !freeMode ? "bg-white text-black border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" : "text-gray-500 hover:text-gray-850"
                }`}
              >
                Structured Frame (Recommended)
              </button>
              <button
                onClick={() => setFreeMode(true)}
                className={`text-[10px] font-black uppercase tracking-wider px-3 py-1.5 rounded-md cursor-pointer transition-all ${
                  freeMode ? "bg-white text-black border border-black shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]" : "text-gray-500 hover:text-gray-850"
                }`}
              >
                Free Text Editor
              </button>
            </div>
          </div>
 
          {!freeMode ? (
            <div className="space-y-6 max-h-[600px] overflow-y-auto pr-2">
              {/* Paragraph 1 Section */}
              <div className="space-y-4">
                <span className="text-xs font-black text-black bg-[#FFE66D] border-2 border-black px-2.5 py-1.5 rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  Paragraph 1: Introduction (3 Sentences)
                </span>
                <div className="space-y-3 pl-3 border-l-2 border-black">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 1 (Topic sentence / Paraphrase):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                      value={draftState.introTopic}
                      onChange={(e) => handleFieldChange("introTopic", e.target.value)}
                      placeholder="e.g. Many people nowadays believe that doing an online course..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 2 (Your Opinion sentence):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                      value={draftState.introOpinion}
                      onChange={(e) => handleFieldChange("introOpinion", e.target.value)}
                      placeholder="e.g. In my opinion, studying on a campus is better, but some people disagree."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 3 (Roadmap Expectation):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                      value={draftState.introExpect}
                      onChange={(e) => handleFieldChange("introExpect", e.target.value)}
                      placeholder="In this essay, I will look at both sides..."
                    />
                  </div>
                </div>
              </div>
 
              {/* Paragraph 2 Section */}
              <div className="space-y-4 pt-4 border-t-2 border-black">
                <span className="text-xs font-black text-white bg-[#4ECDC4] border-2 border-black px-2.5 py-1.5 rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  Paragraph 2: Reasons (My Opinion) (7 Sentences)
                </span>
                <div className="space-y-3 pl-3 border-l-2 border-black">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 1 (Paragraph Topic sentence):</label>
                    <textarea
                      disabled
                      rows={1}
                      className="w-full bg-gray-100 border-2 border-black text-xs rounded-xl p-2.5 text-gray-500 font-extrabold resize-none"
                      value={draftState.body1Intro}
                    />
                  </div>
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">First Reason (Connector starter):</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Reason1}
                        onChange={(e) => handleFieldChange("body1Reason1", e.target.value)}
                        placeholder="My first reason is that..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">First Explanation / Example:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Exp1}
                        onChange={(e) => handleFieldChange("body1Exp1", e.target.value)}
                        placeholder="For example, they do not..."
                      />
                    </div>
                  </div>
 
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Second Reason:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Reason2}
                        onChange={(e) => handleFieldChange("body1Reason2", e.target.value)}
                        placeholder="Secondly, they are quieter..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Second Explanation / Example:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Exp2}
                        onChange={(e) => handleFieldChange("body1Exp2", e.target.value)}
                        placeholder="This means that..."
                      />
                    </div>
                  </div>
 
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Third Reason:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Reason3}
                        onChange={(e) => handleFieldChange("body1Reason3", e.target.value)}
                        placeholder="My third reason is that..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Third Explanation / News reference:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body1Exp3}
                        onChange={(e) => handleFieldChange("body1Exp3", e.target.value)}
                        placeholder="according to a newspaper article I read recently..."
                      />
                    </div>
                  </div>
                </div>
              </div>
 
              {/* Paragraph 3 Section */}
              <div className="space-y-4 pt-4 border-t-2 border-black">
                <span className="text-xs font-black text-white bg-[#FF6B6B] border-2 border-black px-2.5 py-1.5 rounded shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]">
                  Paragraph 3: Opposing Reasons (6 Sentences)
                </span>
                <div className="space-y-3 pl-3 border-l-2 border-black">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 1 (Paragraph Topic sentence):</label>
                    <textarea
                      disabled
                      rows={1}
                      className="w-full bg-gray-100 border-2 border-black text-xs rounded-xl p-2.5 text-gray-500 font-extrabold resize-none"
                      value={draftState.body2Intro}
                    />
                  </div>
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Opponent Reason 1 (belief verbs):</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Reason1}
                        onChange={(e) => handleFieldChange("body2Reason1", e.target.value)}
                        placeholder="Firstly, they say that..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Comment / Explanation (usingWhich):</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Exp1}
                        onChange={(e) => handleFieldChange("body2Exp1", e.target.value)}
                        placeholder="which could be a problem..."
                      />
                    </div>
                  </div>
 
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Opponent Reason 2:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Reason2}
                        onChange={(e) => handleFieldChange("body2Reason2", e.target.value)}
                        placeholder="Secondly, they believe that..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Opponent Explanation 2:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Exp2}
                        onChange={(e) => handleFieldChange("body2Exp2", e.target.value)}
                        placeholder="This means that..."
                      />
                    </div>
                  </div>
 
                  <div className="space-y-1.5 grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Opponent Reason 3:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Reason3}
                        onChange={(e) => handleFieldChange("body2Reason3", e.target.value)}
                        placeholder="Finally, they claim that..."
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-gray-500">Opponent Explanation 3:</label>
                      <textarea
                        rows={2}
                        className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                        value={draftState.body2Exp3}
                        onChange={(e) => handleFieldChange("body2Exp3", e.target.value)}
                        placeholder="For example, there are..."
                      />
                    </div>
                  </div>
                </div>
              </div>
 
              {/* Paragraph 4 Section */}
              <div className="space-y-4 pt-4 border-t-2 border-black">
                <span className="text-xs font-black text-white bg-black border-2 border-black px-2.5 py-1.5 rounded shadow-[1px_1px_0px_0px_rgba-[-0,0,0,1)]">
                  Paragraph 4: Conclusion (2 Sentences)
                </span>
                <div className="space-y-3 pl-3 border-l-2 border-black">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 1 (Restate Opinion):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                      value={draftState.conclusionOpinion}
                      onChange={(e) => handleFieldChange("conclusionOpinion", e.target.value)}
                      placeholder="e.g. In conclusion, I personally feel that..."
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase font-black text-gray-500">Sentence 2 (2nd Conditional Imagined consequence):</label>
                    <textarea
                      rows={2}
                      className="w-full bg-white border-2 border-black text-xs font-bold text-gray-800 rounded-xl p-2.5 outline-none focus:bg-[#FFE66D] resize-y min-h-[50px] h-auto"
                      value={draftState.conclusionConditional}
                      onChange={(e) => handleFieldChange("conclusionConditional", e.target.value)}
                      placeholder="e.g. If everyone lived in smaller houses, they would use..."
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <textarea
              className="w-full min-h-[400px] bg-white border-3 border-black rounded-2xl p-4 text-xs font-mono font-bold leading-relaxed outline-none focus:bg-[#FFF9F2]"
              value={essayText}
              onChange={(e) => setEssayText(e.target.value)}
              placeholder="Paste or write your full master balanced opinion essay here..."
            />
          )}
        </div>
 
        {/* Studio Control Rail & Checklist */}
        <div className="lg:col-span-4 flex flex-col gap-6">
          {/* Real-time metrics */}
          <div className="bg-white p-5 rounded-[2rem] border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4 text-[#2D3436]">
            <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest font-sans">Live Review Stats</h4>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#FFF9F2] p-3 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] uppercase font-black text-gray-500 block">Total Words</span>
                <span className={`text-xl font-black mt-1 block ${hasWordCount ? "text-teal-900 font-sans animate-pulse" : "text-rose-950"}`}>
                  {wordCount}
                </span>
                <span className="text-[9px] text-gray-500 font-bold mt-0.5 block">Target: 250+</span>
              </div>
 
              <div className="bg-[#FFF9F2] p-3 rounded-xl border-2 border-black text-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-[9px] uppercase font-black text-gray-500 block">Stars Reward</span>
                <span className="text-xl font-black text-black font-sans mt-1 block flex items-center justify-center gap-1">
                  <Star className="w-5 h-5 fill-[#FFE66D] stroke-black shrink-0" />
                  +50
                </span>
                <span className="text-[9px] text-gray-500 font-bold mt-0.5 block">On Completion</span>
              </div>
            </div>
 
            {/* Structured Requirement checklist */}
            <div className="space-y-2 pt-3 border-t-2 border-black text-xs font-bold">
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full border border-black ${hasIntro ? "bg-[#4ECDC4]" : "bg-neutral-200"}`} />
                <span className={hasIntro ? "text-teal-950" : "text-gray-400"}>Paragraph 1 Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full border border-black ${hasBody1 ? "bg-[#4ECDC4]" : "bg-neutral-200"}`} />
                <span className={hasBody1 ? "text-teal-950" : "text-gray-400"}>Paragraph 2 Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full border border-black ${hasBody2 ? "bg-[#4ECDC4]" : "bg-neutral-200"}`} />
                <span className={hasBody2 ? "text-teal-950" : "text-gray-400"}>Paragraph 3 Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full border border-black ${hasConclusion ? "bg-[#4ECDC4]" : "bg-neutral-200"}`} />
                <span className={hasConclusion ? "text-teal-950" : "text-gray-400"}>Paragraph 4 Complete</span>
              </div>
              <div className="flex items-center gap-2">
                <span className={`w-3 h-3 rounded-full border border-black ${hasWordCount ? "bg-[#4ECDC4] animate-bounce" : "bg-neutral-200"}`} />
                <span className={hasWordCount ? "text-teal-950" : "text-gray-400"}>Reached Word Count (250+)</span>
              </div>
            </div>
 
            {/* Validation action button */}
            <button
              onClick={handleLocalSubmit}
              disabled={!isEligible}
              className="w-full bg-[#FF6B6B] border-2 border-black text-white font-extrabold text-xs uppercase tracking-wider py-3.5 rounded-xl cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-[#ff5555] active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              🎉 Submit and Validate Essay
            </button>
          </div>
 
          {/* Model Answer Toggle panel */}
          <div className="bg-white p-5 rounded-[2rem] border-3 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] space-y-4">
            <div className="flex items-center justify-between gap-4">
              <h4 className="text-xs font-black text-gray-500 uppercase tracking-widest font-sans">Sample Models</h4>
              <button
                onClick={() => setShowSample(prev => !prev)}
                className="text-[10px] bg-[#FFE66D] hover:bg-[#ffd51a] text-black border-2 border-black font-black px-2.5 py-1 rounded transition-colors flex items-center gap-1 cursor-pointer shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
              >
                {showSample ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                {showSample ? "Hide Answers" : "Reveal Model"}
              </button>
            </div>
 
            {showSample ? (
              <div className="bg-[#FFF9F2] border-2 border-black rounded-xl p-3 max-h-[300px] overflow-y-auto space-y-3 font-sans">
                <p className="text-[10px] font-black text-black uppercase">Exam Model Answer Template ({activeTopic.title}):</p>
                <div className="text-[11px] text-gray-700 font-semibold leading-relaxed whitespace-pre-wrap font-sans">
                  {activeTopic.modelAnswer}
                </div>
              </div>
            ) : (
              <div className="bg-[#FFF9F2] border-2 border-black p-3 rounded-xl flex items-start gap-2.5">
                <AlertCircle className="w-5 h-5 text-[#FF6B6B] shrink-0 mt-0.5" />
                <p className="text-[10px] text-gray-700 font-semibold leading-relaxed font-sans">
                  Not sure what to write? Click <strong>&quot;Reveal Model&quot;</strong> above to inspect a perfectly formatted 250+ word score candidate structure!
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>

      {/* PRINT-ONLY VISUAL PORTFOLIO TEMPLATE (Solves textbox cropping issues beautifully) */}
      <div className="hidden print:block font-sans max-w-4xl mx-auto p-12 text-black bg-white space-y-8">
        <div className="border-b-4 border-black pb-5 flex justify-between items-end">
          <div>
            <h1 className="text-2xl font-black uppercase tracking-wider">Opinion Essay Submission Portfolio</h1>
            <p className="text-xs text-gray-400 font-mono mt-1 font-bold">WRITING OUTCOME MASTER REPORT</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold">Standard: B1 Academic English</p>
            <p className="text-xs font-bold text-gray-500 block mt-0.5">Date: {new Date().toLocaleDateString()}</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-neutral-50 p-4 border-2 border-black rounded-xl">
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 block mb-1">Target Essay Prompt</span>
            <p className="text-sm font-bold text-neutral-800 italic leading-relaxed">
              &ldquo;{activeTopic.prompt}&rdquo;
            </p>
          </div>

          <div className="space-y-4">
            <span className="text-[10px] font-black uppercase tracking-widest text-neutral-500 block mb-1">Student Essay Draft</span>
            
            {/* Renders paragraphs separately for elegant spacing */}
            <div className="text-sm font-serif leading-relaxed text-black space-y-4 whitespace-pre-line border-l-4 border-black pl-5">
              {compiledText || "No essay text written yet."}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t-2 border-black border-dashed flex justify-between items-center text-[10px] text-gray-500 font-mono">
          <span>Validated Score: {isEligible ? "100 / 100 (Criteria Met)" : "Incomplete (Pending Criteria)"}</span>
          <span>Word Count: {wordCount} (Target: 250+ Words)</span>
          <span>Workspace Ref: d0955dad-29fd-48e4-8fbb-d76175f4e552</span>
        </div>
      </div>
    </>
  );
}
