"use client";

import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { MONTESSORI_AREAS } from "@/data/schoolData";
import { SubjectDoodle } from "@/components/illustrations/SubjectDoodles";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

gsap.registerPlugin(ScrollTrigger);

export function SubjectShowcase() {
  const [selectedId, setSelectedId] = useState(MONTESSORI_AREAS[0].id);
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  const activeIdx = MONTESSORI_AREAS.findIndex((a) => a.id === selectedId);
  const safeIdx = activeIdx >= 0 ? activeIdx : 0;
  const activeArea = MONTESSORI_AREAS[safeIdx];

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "+=2400",
        pin: true,
        scrub: true,
        onUpdate: (self) => {
          const nextIdx = Math.min(
            MONTESSORI_AREAS.length - 1,
            Math.floor(self.progress * MONTESSORI_AREAS.length)
          );
          const nextId = MONTESSORI_AREAS[nextIdx]?.id;
          if (nextId) {
            setSelectedId((prev) => (prev === nextId ? prev : nextId));
          }
        },
      });
    });

    return () => mm.revert();
  }, []);

  useEffect(() => {
    const content = contentRef.current;
    if (!content) return;
    gsap.fromTo(
      content,
      { opacity: 0.65, y: 6 },
      { opacity: 1, y: 0, duration: 0.3, ease: "power2.out" }
    );
  }, [selectedId]);

  return (
    <section
      ref={sectionRef}
      className="bg-[#FBF9F3] py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-b border-[#141A18]/12"
    >
      <div className="mx-auto max-w-7xl">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            Five Montessori Disciplines
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#182924] leading-[1.06]">
            Hands-on craft across five living disciplines.
          </h2>
          <PencilUnderline color="#F2B728" className="mt-2.5 w-52 h-3.5" />
        </div>

        {/* Editorial Split Layout: Left Discipline Index + Right Spotlight */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-start">
          {/* Left: Clean Vertical Selector List (01–05) */}
          <div
            className="lg:col-span-5 divide-y divide-[#141A18]/12 border-y border-[#141A18]/12"
            role="tablist"
            aria-label="Montessori Disciplines"
          >
            {MONTESSORI_AREAS.map((area, idx) => {
              const isSelected = area.id === activeArea.id;
              return (
                <button
                  key={area.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(area.id)}
                  className={`group relative w-full text-left py-4 sm:py-5 px-4 transition-colors flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B728] ${
                    isSelected ? "bg-[#F2EFE6]/70" : "hover:bg-[#F2EFE6]/40"
                  }`}
                >
                  <span
                    className={`absolute left-0 top-3 bottom-3 w-1 rounded-full transition-all duration-300 ${
                      isSelected ? "bg-[#F2B728] opacity-100" : "opacity-0"
                    }`}
                    aria-hidden="true"
                  />

                  <div className="flex items-baseline gap-4 pl-2">
                    <span
                      className={`font-serif text-2xl transition-colors ${
                        isSelected ? "text-[#D96B4F]" : "text-[#4B5752]"
                      }`}
                    >
                      0{idx + 1}
                    </span>
                    <div>
                      <div className="font-serif text-2xl text-[#182924]">
                        {area.title}
                      </div>
                      <div className="mt-0.5 text-xs text-[#4B5752]">
                        {area.subtitle}
                      </div>
                    </div>
                  </div>

                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                      isSelected
                        ? "translate-x-1 text-[#182924]"
                        : "text-[#4B5752]/50 group-hover:translate-x-1 group-hover:text-[#182924]"
                    }`}
                  />
                </button>
              );
            })}
          </div>

          {/* Right: Clean Editorial Spotlight Panel (No Materials Block) */}
          <div
            role="tabpanel"
            className="lg:col-span-7 rounded-2xl border border-[#141A18]/15 bg-[#FFFFFF] p-8 sm:p-10 shadow-[0_18px_40px_-14px_rgba(24,41,36,0.16),0_4px_12px_-4px_rgba(24,41,36,0.06)]"
          >
            <div
              ref={contentRef}
              className="grid grid-cols-1 sm:grid-cols-12 gap-8 items-center"
            >
              <div className="sm:col-span-8 space-y-4">
                <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#D96B4F]">
                  0{safeIdx + 1} · {activeArea.subtitle}
                </div>

                <h3 className="font-serif text-3xl sm:text-4xl text-[#182924]">
                  {activeArea.title}
                </h3>

                <p className="text-base leading-relaxed text-[#4B5752]">
                  {activeArea.description}
                </p>
              </div>

              <div className="sm:col-span-4 flex justify-center">
                <div className="rounded-2xl bg-[#FBF9F3] border border-[#141A18]/10 p-5">
                  <SubjectDoodle id={activeArea.id} className="w-28 h-28" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
