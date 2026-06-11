import React, { useState, useEffect, useRef } from "react";
import { Star, Award, AwardIcon, Sparkles, Printer, User, Milestone, Share2, Check } from "lucide-react";

interface GraduationProps {
  onComplete: () => void;
  starsCount: number;
  studentName: string;
  setStudentName: (name: string) => void;
  essayTopic: string;
}

export default function Graduation({
  onComplete,
  starsCount,
  studentName,
  setStudentName,
  essayTopic
}: GraduationProps) {
  const [submittedName, setSubmittedName] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Simple, lightweight canvas particle confetti generator
  useEffect(() => {
    if (!canvasRef.current || !submittedName) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight * 0.8);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight * 0.8;
    };
    window.addEventListener("resize", handleResize);

    const particles: any[] = [];
    const colors = ["#8B5CF6", "#EC4899", "#3B82F6", "#10B981", "#F59E0B", "#EF4444"];

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height - height,
        r: Math.random() * 5 + 3,
        d: Math.random() * 50 + 20, // density
        color: colors[Math.floor(Math.random() * colors.length)],
        tilt: Math.random() * 10 - 5,
        tiltAngleIncremental: Math.random() * 0.05 + 0.03,
        tiltAngle: Math.random() * Math.PI,
        velocity: Math.random() * 3 + 2
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      particles.forEach((p, idx) => {
        p.tiltAngle += p.tiltAngleIncremental;
        p.y += p.velocity;
        p.tilt = Math.sin(p.tiltAngle - idx / 3) * 6;

        ctx.beginPath();
        ctx.lineWidth = p.r / 2;
        ctx.strokeStyle = p.color;
        ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
        ctx.lineTo(p.x + p.tilt, p.y + p.tilt + p.r / 2);
        ctx.stroke();

        if (p.y > height) {
          particles[idx] = {
            ...p,
            x: Math.random() * width,
            y: -20,
            tiltAngle: Math.random() * Math.PI
          };
        }
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
    };
  }, [submittedName]);

  const handlePrint = () => {
    window.print();
  };

  const getTopicLabel = () => {
    switch (essayTopic) {
      case "electric-cars": return "Electric vs Petrol Cars Debate";
      case "smartphones": return "Smartphones vs Normal Phones Debate";
      case "studying-online": return "Online Learning vs Campuses Balance";
      case "school-best-days": return "School Days Childhood Life Analysis";
      case "work-age": return "Retirement Pension Economics Debate";
      default: return "Academic Opinion Essay Writing Structure";
    }
  };

  return (
    <div id="graduation-root" className="relative space-y-12">
      {/* Dynamic Confetti Canvas Layer */}
      {submittedName && (
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none z-10 opacity-70"
        />
      )}

      {/* Input Stage */}
      {!submittedName ? (
        <div className="max-w-md mx-auto bg-white p-8 rounded-[2.5rem] border-4 border-black shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] text-[#2D3436] text-center space-y-6">
          <div className="mx-auto w-16 h-16 rounded-full bg-[#FFE66D] flex items-center justify-center border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <Award className="w-8 h-8 text-black stroke-[2.5]" />
          </div>

          <div className="space-y-1.5">
            <h3 id="grad-setup-title" className="text-xl font-black text-[#2D3436] font-display">
              Claim Your Certificate!
            </h3>
            <p className="text-xs text-gray-600 font-semibold leading-relaxed">
              Wonderful job! You have fully completed the self-paced 4-paragraph opinion essay workbook course. Enter your name below to register your completion certificate.
            </p>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="text-xs font-black text-gray-500 uppercase tracking-widest block">Student Full Name:</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <User className="h-5 w-5 text-black" />
                </span>
                <input
                  type="text"
                  required
                  value={studentName}
                  onChange={(e) => setStudentName(e.target.value)}
                  placeholder="e.g. Abdullah Alzahrani"
                  className="w-full bg-[#FFF9F2] border-2 border-black rounded-xl py-3 pl-10 pr-4 text-sm font-bold text-[#2D3436] focus:bg-[#FFE66D] outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => {
                if (studentName.trim().length > 2) {
                  setSubmittedName(true);
                  onComplete();
                }
              }}
              disabled={studentName.trim().length < 3}
              className="w-full bg-[#FF6B6B] border-2 border-black text-white font-black text-xs uppercase tracking-wider rounded-xl py-3.5 cursor-pointer shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all hover:bg-[#ff5555] active:translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Issue Completion Certificate
            </button>
          </div>
        </div>
      ) : (
        <div className="max-w-3xl mx-auto space-y-8 animate-fade-in text-[#2D3436]">
          {/* Action Toolbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b-2 border-black pb-4">
            <div>
              <h3 id="graduated-title" className="text-xl font-black text-black font-display">
                Congratulations, {studentName}! 🎉
              </h3>
              <p className="text-xs text-gray-600 font-extrabold mt-1">
                You scored an amazing <strong>{starsCount} stars</strong> on your self-paced opinion essay workbook tasks.
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={handlePrint}
                className="bg-[#FFE66D] hover:bg-[#ffd51a] text-black border-2 border-black font-black text-xs px-4 py-2.5 rounded-xl transition-all shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center gap-1.5 cursor-pointer active:translate-y-0.5"
              >
                <Printer className="w-4 h-4" /> Export / Print Certificate
              </button>
              <button
                onClick={() => setSubmittedName(false)}
                className="bg-white hover:bg-neutral-50 border-2 border-black text-black font-black text-xs px-3 py-2.5 rounded-xl transition-all shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] cursor-pointer active:translate-y-0.5"
              >
                Change Name
              </button>
            </div>
          </div>

          {/* Golden Certificate layout */}
          <div id="printable-certificate" className="bg-white border-4 border-black rounded-[2.5rem] p-8 sm:p-14 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] relative text-center space-y-8 overflow-hidden max-w-2xl mx-auto text-[#2D3436]">
            {/* Watermark badge backdrop */}
            <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
              <AwardIcon className="w-96 h-96 text-black" />
            </div>

            {/* Certificate Header details */}
            <div className="space-y-4">
              <span className="text-[10px] tracking-widest uppercase font-black text-[#FF6B6B] block">Official Certification of Merit</span>
              
              {/* Horizontal line with Essay Master B1 centered in the middle of it */}
              <div className="relative flex items-center justify-center my-4">
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className="w-full border-t-2 border-black"></div>
                </div>
                <div className="relative z-10 px-4">
                  <h1 className="text-2xl sm:text-3xl font-black text-black font-display tracking-tight bg-[#FFE66D] border-2 border-black py-2 rounded-xl inline-block px-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
                    ESSAY MASTER B1
                  </h1>
                </div>
              </div>
            </div>

            {/* Statement block */}
            <div className="space-y-3 text-black">
              <p className="text-xs italic text-gray-500 font-semibold">This is proudly issued to acknowledge that:</p>
              <p className="text-3xl font-black text-[#2D3436] tracking-wide py-2 border-b-2 border-dashed border-black max-w-sm mx-auto font-display">
                {studentName}
              </p>
              <p className="text-xs text-black/80 font-bold leading-relaxed mt-4 max-w-md mx-auto">
                has successfully completed all milestones of the self-paced, interactive module 
                <strong> Opinion Essay Structure & Spelling Master</strong>, calibrated for ESL classrooms with a CEFR standard of <strong>B1</strong>.
              </p>
            </div>

            {/* Curriculum milestones */}
            <div className="border-2 border-black p-4 rounded-2xl bg-[#FFF9F2] max-w-sm mx-auto flex justify-around text-center gap-2 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              <div>
                <span className="text-sm font-black text-black block">4-PAR</span>
                <span className="text-[8px] text-gray-500 block uppercase font-bold tracking-wider">Formula</span>
              </div>
              <span className="text-black font-bold">|</span>
              <div>
                <span className="text-sm font-black text-black block">B1</span>
                <span className="text-[8px] text-gray-500 block uppercase font-bold tracking-wider">CEFR LEVEL</span>
              </div>
              <span className="text-black font-bold">|</span>
              <div>
                <span className="text-sm font-black text-black block">250+</span>
                <span className="text-[8px] text-gray-500 block uppercase font-bold tracking-wider">Words Drafted</span>
              </div>
            </div>

            {/* Issuing Body details */}
            <div className="pt-6 border-t-2 border-black max-w-sm mx-auto text-center">
              <span className="text-[8px] text-gray-500 block uppercase font-black tracking-widest">ISSUING BODY</span>
              <span className="text-xs font-black text-black block mt-1 tracking-wide">
                HCT English Prep Course
              </span>
            </div>

            {/* Seal graphics */}
            <div className="absolute bottom-4 right-4 sm:bottom-8 sm:right-8 w-18 h-18 border-4 border-black rounded-full flex items-center justify-center font-black text-[9px] text-black uppercase rotate-12 bg-[#FFE66D] shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
              <div className="text-center leading-none">
                <span>GS</span>
                <strong className="block text-[6px] tracking-wide mt-0.5">APPROVED</strong>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
