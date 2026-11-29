"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Clock } from "lucide-react";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

gsap.registerPlugin(ScrollTrigger);

const RULER_STAGES = [
  {
    tick: "1.8y",
    ageRange: "1.8 – 2.5 Years",
    stageName: "First Steps in a Group",
    description:
      "Starting out in a group is gentle and unhurried. Little ones practice pouring, spooning, learning new words, and moving around safely.",
    keyAreas: [
      "Moving with better balance and hand control",
      "New words, songs, and simple stories",
      "Doing small things for themselves",
    ],
    dailyRhythm:
      "Morning welcome circle, hands-on tray activities, outdoor play, and songs.",
  },
  {
    tick: "2.5y",
    ageRange: "2.5 – 3.5 Years",
    stageName: "Everyday Skills & Senses",
    description:
      "Children practice buttoning and zipping, pouring water and grains, folding cloths, and watering plants—building steady hands and longer focus that get them ready for writing.",
    keyAreas: [
      "Dressing frames, pouring, and spooning",
      "Matching colors and textures",
      "Politeness, sharing, and waiting for a turn",
    ],
    dailyRhythm:
      "Quiet morning work time, snack time together, and story circles.",
  },
  {
    tick: "3.5y",
    ageRange: "3.5 – 4.5 Years",
    stageName: "Senses, Sounds & Early Numbers",
    description:
      "Using classic Montessori materials like the Pink Tower, Brown Stair, and sound cylinders, children spot sizes and patterns while learning letter sounds and counting.",
    keyAreas: [
      "Comparing sizes and shapes with wooden blocks and solids",
      "Letter sounds and early word games",
      "Counting and number rods",
    ],
    dailyRhythm:
      "Guided hands-on activities, small sound games, plants, and art.",
  },
  {
    tick: "4.5y – 6y",
    ageRange: "4.5 – 6 Years",
    stageName: "Reading, Math & Getting Ready for Big School",
    description:
      "Older children build words with movable letters, learn place value and basic math with beads, and explore maps, nature, and art while helping younger kids.",
    keyAreas: [
      "Building words and reading simple books",
      "Adding and place value with golden beads",
      "World maps, plants, and helping classmates",
    ],
    dailyRhythm:
      "Longer focused work, helping younger peers, bead math, and nature/world topics.",
  },
];

const MILESTONE_LABELS = ["1.8y", "2.5y", "3.5y", "4.5y", "6y"];

export function VerticalWoodenRuler() {
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerRef = useRef<HTMLDivElement>(null);
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    const pointer = pointerRef.current;
    if (!container || !pointer) return;

    const ctx = gsap.context(() => {
      // Smoothly glide the indicator pill down the vertical ruler as user scrolls
      gsap.to(pointer, {
        top: "88%",
        ease: "none",
        scrollTrigger: {
          trigger: container,
          start: "top 30%",
          end: "bottom 70%",
          scrub: 0.4,
        },
      });

      const stageEls = gsap.utils.toArray<HTMLElement>(".ruler-stage-block");
      stageEls.forEach((el, idx) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 55%",
          end: "bottom 45%",
          onEnter: () => setActiveStageIdx(idx),
          onEnterBack: () => setActiveStageIdx(idx),
        });
      });
    }, container);

    return () => ctx.revert();
  }, []);

  const activeMilestoneIndex = Math.min(activeStageIdx, MILESTONE_LABELS.length - 1);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-1 lg:grid-cols-[200px_1fr] gap-12 items-start"
    >
      {/* Left Column: Sticky Vertical Wooden Ruler */}
      <aside className="hidden lg:block sticky top-28">
        <div className="relative h-[520px] w-full rounded-2xl border-2 border-[#141A18] bg-[#F2B728] p-5 shadow-[6px_6px_0px_#141A18] flex flex-col justify-between">
          {/* Horizontal tick marks along right edge */}
          <div
            className="pointer-events-none absolute right-0 top-6 bottom-6 flex flex-col justify-between items-end"
            aria-hidden="true"
          >
            {Array.from({ length: 33 }).map((_, i) => (
              <span
                key={i}
                className={`h-[1.5px] bg-[#141A18]/65 ${
                  i % 8 === 0 ? "w-6" : i % 4 === 0 ? "w-4" : "w-2.5"
                }`}
              />
            ))}
          </div>

          {/* Sliding Terracotta / Brass Indicator Pill */}
          <div
            ref={pointerRef}
            style={{ top: "6%" }}
            className="pointer-events-none absolute -right-4 z-10 flex items-center gap-1 rounded-full border-2 border-[#141A18] bg-[#D96B4F] px-3 py-1 text-[11px] font-bold text-white shadow"
          >
            <span>{RULER_STAGES[activeStageIdx]?.tick ?? "1.8y"}</span>
          </div>

          {/* Milestone Labels Spaced Vertically */}
          {MILESTONE_LABELS.map((label, idx) => {
            const isHighlighted =
              idx === activeMilestoneIndex ||
              (activeStageIdx === 3 && idx === 4);
            return (
              <div
                key={label}
                className={`relative z-0 font-serif text-2xl transition-colors duration-200 ${
                  isHighlighted
                    ? "text-[#141A18] font-bold underline decoration-[#141A18] decoration-2 underline-offset-4"
                    : "text-[#141A18]/55"
                }`}
              >
                {label}
              </div>
            );
          })}
        </div>
      </aside>

      {/* Right Column: Stacked Scrollable Stage Sections */}
      <div className="divide-y divide-[#141A18]/15">
        {RULER_STAGES.map((stage, idx) => (
          <article
            key={stage.ageRange}
            className="ruler-stage-block py-14 first:pt-2 last:pb-6 space-y-5"
          >
            <div className="flex items-center gap-4">
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#182924] border-b-2 border-[#F2B728] pb-0.5">
                {stage.ageRange}
              </span>
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
                Stage 0{idx + 1}
              </span>
            </div>

            <h3 className="font-serif text-3xl sm:text-4xl text-[#182924]">
              {stage.stageName}
            </h3>
            <PencilUnderline color="#F2B728" className="w-44 h-3.5" />

            <p className="text-base sm:text-lg leading-relaxed text-[#4B5752] max-w-2xl">
              {stage.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
              <div>
                <h4 className="text-xs font-bold uppercase tracking-[0.16em] text-[#182924] mb-3">
                  What they learn
                </h4>
                <ul className="space-y-2">
                  {stage.keyAreas.map((area) => (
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

              <div className="rounded-2xl border border-[#141A18]/15 bg-[#FFFFFF] p-5 shadow-[0_18px_40px_-14px_rgba(24,41,36,0.18),0_4px_12px_-4px_rgba(24,41,36,0.08)] hover:-translate-y-1 transition-transform duration-300">
                <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#182924] mb-2">
                  <Clock className="h-4 w-4 text-[#F2B728]" />
                  <span>Daily routine</span>
                </h4>
                <p className="text-sm leading-relaxed text-[#4B5752]">
                  {stage.dailyRhythm}
                </p>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
