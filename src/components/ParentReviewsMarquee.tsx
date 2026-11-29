"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Star } from "lucide-react";
import { PARENT_REVIEWS } from "@/data/schoolData";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

export function ParentReviewsMarquee() {
  const trackRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(track, {
        xPercent: -50,
        repeat: -1,
        ease: "none",
        duration: 52,
      });
    }, track);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSlow = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 0.15, duration: 0.4, ease: "power2.out" });
    }
  };

  const handleResume = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, { timeScale: 1, duration: 0.4, ease: "power2.out" });
    }
  };

  const loopItems = [...PARENT_REVIEWS, ...PARENT_REVIEWS];

  return (
    <section className="bg-[#FBF9F3] border-b border-[#141A18]/12 py-20 sm:py-24 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
          Parent Voices · Rajarhat
        </span>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#182924]">
          Trusted by Sunshine Square families.
        </h2>
        <PencilUnderline color="#F2B728" className="mt-2.5 w-48 h-3.5" />
      </div>

      {/* Continuous Horizontal Marquee Stream */}
      <div
        onMouseEnter={handleSlow}
        onMouseLeave={handleResume}
        className="relative w-full overflow-hidden"
      >
        <div
          ref={trackRef}
          className="flex w-max gap-6 px-3"
        >
          {loopItems.map((review, idx) => (
            <article
              key={`${review.name}-${idx}`}
              className="w-[300px] sm:w-[350px] shrink-0 rounded-xl border border-[#141A18]/15 bg-[#FFFFFF] p-6 flex flex-col justify-between"
            >
              <div>
                {/* 5 Marigold Stars */}
                <div className="flex items-center gap-1 text-[#F2B728] mb-4" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-[#F2B728] text-[#F2B728]" />
                  ))}
                </div>

                <p className="text-sm sm:text-base leading-relaxed text-[#182924]">
                  &ldquo;{review.quote}&rdquo;
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-[#141A18]/10 flex items-baseline justify-between gap-2">
                <span className="font-serif text-xl text-[#182924]">
                  {review.name}
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4B5752]">
                  {review.context}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
