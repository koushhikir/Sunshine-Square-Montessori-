"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Clock } from "lucide-react";
import { CORE_QUOTES, CURRICULUM_STAGES } from "@/data/schoolData";
import {
  EraserSvg,
  PencilSvg,
  PencilUnderline,
} from "@/components/illustrations/SchoolDoodles";

gsap.registerPlugin(ScrollTrigger);

export function EraserQuoteSwitcher() {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [displayedIdx, setDisplayedIdx] = useState(0);
  const [isWiping, setIsWiping] = useState(false);
  const eraserRef = useRef<HTMLDivElement>(null);
  const quoteWrapRef = useRef<HTMLQuoteElement>(null);
  const underlineRef = useRef<HTMLDivElement>(null);

  const handleSelect = (idx: number) => {
    if (idx === selectedIdx || isWiping) return;
    setSelectedIdx(idx);
    setIsWiping(true);

    const eraser = eraserRef.current;
    const quoteEl = quoteWrapRef.current;
    if (!eraser || !quoteEl) {
      setDisplayedIdx(idx);
      setIsWiping(false);
      return;
    }

    const tl = gsap.timeline({
      onComplete: () => setIsWiping(false),
    });

    // Phase 1: Keep previous quote visible, sweep eraser left-to-right & wipe it clean
    tl.set(eraser, { x: "-15%", opacity: 1 })
      .to(
        eraser,
        { x: "105%", duration: 0.22, ease: "power2.inOut" },
        0
      )
      .to(
        quoteEl,
        {
          clipPath: "inset(0% 0% 0% 100%)",
          opacity: 0,
          duration: 0.2,
          ease: "power2.in",
        },
        0.02
      )
      // Phase 2: Swap to new quote & settle upward cleanly
      .call(() => {
        setDisplayedIdx(idx);
      })
      .set(eraser, { opacity: 0 })
      .set(quoteEl, { clipPath: "inset(0% 0% 0% 0%)", y: 8, opacity: 0 })
      .to(quoteEl, {
        y: 0,
        opacity: 1,
        duration: 0.22,
        ease: "power2.out",
      });

    if (underlineRef.current) {
      tl.fromTo(
        underlineRef.current,
        { scaleX: 0, transformOrigin: "left center" },
        { scaleX: 1, duration: 0.25, ease: "power2.out" },
        "<0.05"
      );
    }
  };

  const current = CORE_QUOTES[displayedIdx];

  return (
    <div className="space-y-6">
      <div className="relative overflow-hidden rounded-2xl border border-[#141A18]/15 bg-[#FFFFFF] p-7 sm:p-10 shadow-[0_18px_40px_-14px_rgba(24,41,36,0.18),0_4px_12px_-4px_rgba(24,41,36,0.08)] hover:-translate-y-1 transition-transform duration-300">
        {/* Eraser sweeping left-to-right */}
        <div
          ref={eraserRef}
          className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 z-20 opacity-0 flex items-center gap-2"
          aria-hidden="true"
        >
          <EraserSvg className="w-16 h-11 -rotate-12 drop-shadow-md" />
        </div>

        <blockquote ref={quoteWrapRef} className="relative z-0">
          <p className="font-serif text-3xl sm:text-4xl leading-[1.22] text-[#141A18]">
            &ldquo;{current.text}&rdquo;
          </p>
          <div ref={underlineRef} className="mt-3">
            <PencilUnderline color="#F2B728" className="w-40 h-3" />
          </div>
          <footer className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#141A18]/12 pt-4 text-xs">
            <span className="font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
              — {current.attribution}
            </span>
            <span className="font-medium text-[#4B5752]">
              {isWiping ? "Wiping slate clean for next quote" : current.context}
            </span>
          </footer>
        </blockquote>
      </div>

      <div className="flex flex-wrap items-center gap-2.5">
        {CORE_QUOTES.map((q, idx) => (
          <button
            key={q.attribution}
            type="button"
            onClick={() => handleSelect(idx)}
            className={`rounded-full px-4 py-2 text-xs font-bold transition-colors ${
              idx === selectedIdx
                ? "bg-[#182924] text-[#FBF9F3]"
                : "border border-[#141A18]/20 bg-white text-[#141A18] hover:border-[#F2B728]"
            }`}
          >
            {q.attribution}
          </button>
        ))}
        {isWiping && (
          <span className="ml-2 text-xs italic text-[#4B5752]">
            Wiping slate clean for next quote…
          </span>
        )}
      </div>
    </div>
  );
}

const RULER_TICKS = [
  { label: "1.8y", stageIdx: 0, percent: 8 },
  { label: "2.5y", stageIdx: 0, percent: 28 },
  { label: "3.5y", stageIdx: 1, percent: 52 },
  { label: "4.5y", stageIdx: 2, percent: 74 },
  { label: "6y", stageIdx: 2, percent: 94 },
];

export function WoodenRulerScale() {
  const [activeTickIdx, setActiveTickIdx] = useState(0);
  const pointerRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  const currentTick = RULER_TICKS[activeTickIdx] ?? RULER_TICKS[0];
  const activeStage = CURRICULUM_STAGES[currentTick.stageIdx] ?? CURRICULUM_STAGES[0];

  useEffect(() => {
    if (pointerRef.current) {
      gsap.to(pointerRef.current, {
        left: `${currentTick.percent}%`,
        duration: 0.4,
        ease: "power3.out",
      });
    }
    if (panelRef.current) {
      gsap.fromTo(
        panelRef.current,
        { opacity: 0.45, y: 8 },
        { opacity: 1, y: 0, duration: 0.35, ease: "power2.out" }
      );
    }
  }, [activeTickIdx, currentTick.percent]);

  return (
    <div className="space-y-10">
      <div className="relative rounded-2xl border-2 border-[#141A18] bg-[#F2B728] px-4 pt-4 pb-5 sm:px-8 shadow-sm">
        <div className="flex justify-between px-1 mb-4" aria-hidden="true">
          {Array.from({ length: 49 }).map((_, i) => (
            <span
              key={i}
              className={`w-[1.5px] bg-[#141A18]/65 ${
                i % 12 === 0 ? "h-5" : i % 6 === 0 ? "h-3.5" : "h-2"
              }`}
            />
          ))}
        </div>

        <div
          ref={pointerRef}
          style={{ left: `${currentTick.percent}%` }}
          className="hidden sm:flex absolute -top-4 -translate-x-1/2 flex-col items-center pointer-events-none"
        >
          <span className="rounded-full border-2 border-[#141A18] bg-[#D96B4F] px-3 py-0.5 text-[11px] font-bold text-white shadow">
            {currentTick.label}
          </span>
        </div>

        <div className="flex flex-wrap justify-between gap-2">
          {RULER_TICKS.map((tick, idx) => {
            const active = idx === activeTickIdx;
            return (
              <button
                key={tick.label}
                type="button"
                onClick={() => setActiveTickIdx(idx)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#182924] text-[#FBF9F3]"
                    : "bg-[#FBF9F3]/85 text-[#141A18] hover:bg-white"
                }`}
              >
                {tick.label}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={panelRef}
        className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start border-t border-[#141A18]/15 pt-8"
      >
        <div className="lg:col-span-7 space-y-4">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            {activeStage.ageRange}
          </div>
          <h3 className="font-serif text-3xl sm:text-4xl text-[#141A18]">
            {activeStage.stageName}
          </h3>
          <PencilUnderline color="#F2B728" className="w-44 h-3.5" />
          <p className="text-base leading-relaxed text-[#4B5752]">
            {activeStage.description}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-6">
          <div>
            <h4 className="text-xs font-bold uppercase tracking-[0.18em] text-[#141A18] mb-3">
              Key Milestones
            </h4>
            <ul className="space-y-2">
              {activeStage.keyAreas.map((area) => (
                <li
                  key={area}
                  className="flex items-start gap-2.5 text-sm text-[#141A18]"
                >
                  <Check className="h-4 w-4 shrink-0 mt-0.5 text-[#D96B4F]" />
                  <span>{area}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#141A18]/15 pt-4">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#141A18] mb-2.5">
              <Clock className="h-4 w-4 text-[#F2B728]" />
              <span>Daily Flow</span>
            </h4>
            <ul className="space-y-1.5 text-sm text-[#4B5752]">
              {activeStage.dailyRhythm.map((step) => (
                <li key={step}>• {step}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScrollTracingPencil() {
  const lineRef = useRef<SVGPathElement>(null);
  const pencilRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const line = lineRef.current;
    if (!wrap || !line) return;

    const ctx = gsap.context(() => {
      const len = line.getTotalLength();
      gsap.set(line, { strokeDasharray: len, strokeDashoffset: len });
      gsap.to(line, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: wrap,
          start: "top 85%",
          end: "top 30%",
          scrub: 0.5,
        },
      });
      if (pencilRef.current) {
        gsap.to(pencilRef.current, {
          x: 160,
          ease: "none",
          scrollTrigger: {
            trigger: wrap,
            start: "top 85%",
            end: "top 30%",
            scrub: 0.5,
          },
        });
      }
    }, wrap);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={wrapRef} className="relative flex items-center py-2" aria-hidden="true">
      <svg viewBox="0 0 260 20" fill="none" className="w-56 h-5">
        <path
          ref={lineRef}
          d="M4 12C65 4 175 4 254 11"
          stroke="#F2B728"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
      </svg>
      <div ref={pencilRef} className="-ml-48 -mt-4">
        <PencilSvg className="w-8 h-8" />
      </div>
    </div>
  );
}
