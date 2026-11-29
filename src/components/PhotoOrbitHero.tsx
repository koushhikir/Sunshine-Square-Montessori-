"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ADMISSION_GOOGLE_FORM_URL, SCHOOL_INFO } from "@/data/schoolData";

const ORBIT_PHOTOS = [
  { id: "o1", src: "/images/gallery/gal15.jpg", alt: "Montessori wooden puzzles and guides" },
  { id: "o2", src: "/images/gallery/gal13.jpg", alt: "Prepared Montessori classroom" },
  { id: "o3", src: "/images/gallery/gal16.jpg", alt: "Early numeracy 1 to 10 sequencing" },
  { id: "o4", src: "/images/gallery/gal22.jpg", alt: "Morning circle on the mat" },
  { id: "o5", src: "/images/gallery/gal20.jpg", alt: "Market place role-play" },
  { id: "o6", src: "/images/gallery/gal2.jpg", alt: "Indoor activity and play studio" },
  { id: "o7", src: "/images/gallery/gal11.jpg", alt: "Basanta Utsav flower celebration" },
  { id: "o8", src: "/images/gallery/gal1.jpg", alt: "Cultural celebration dress-up" },
  { id: "o9", src: "/images/gallery/gal5.jpg", alt: "Annual Sports Day sunflower march" },
  { id: "o10", src: "/images/gallery/gal14.jpg", alt: "Indoor discovery studio" },
  { id: "o11", src: "/images/gallery/gal3.jpg", alt: "Annual Sports Day track start" },
  { id: "o12", src: "/images/gallery/gal6.jpg", alt: "Sports Day medal ceremony" },
  { id: "o13", src: "/images/gallery/gal18.jpg", alt: "Pom-pom warm-up on the lawn" },
  { id: "o14", src: "/images/gallery/gal21.jpg", alt: "Janmashtami circle on the mat" },
];

// True = letter sits IN FRONT of the orbiting ring (z-20); False = behind (z-0)
const LINE_1_CHARS = [
  { char: "S", front: false },
  { char: "U", front: true },
  { char: "N", front: false },
  { char: "S", front: true },
  { char: "H", front: true },
  { char: "I", front: false },
  { char: "N", front: true },
  { char: "E", front: false },
];

const LINE_2_CHARS = [
  { char: "S", front: true },
  { char: "Q", front: false },
  { char: "U", front: true },
  { char: "A", front: true },
  { char: "R", front: false },
  { char: "E", front: true },
];

function WovenHeadline({ layer }: { layer: "back" | "front" }) {
  const isFrontLayer = layer === "front";
  return (
    <div
      className={`flex flex-col items-center text-center select-none px-2 ${
        isFrontLayer ? "pointer-events-none" : ""
      }`}
      aria-hidden={isFrontLayer ? "true" : undefined}
    >
      <div className="font-display font-black uppercase tracking-[-0.035em] leading-[0.86] text-[clamp(3.3rem,12.5vw,10.5rem)]">
        <div className="text-[#182924]">
          {LINE_1_CHARS.map((item, i) => {
            const visible = isFrontLayer ? item.front : true;
            return (
              <span key={i} className={visible ? "opacity-100" : "opacity-0"}>
                {item.char}
              </span>
            );
          })}
        </div>
        <div className="text-[#F2B728] drop-shadow-[0_2px_0_#141A18]">
          {LINE_2_CHARS.map((item, i) => {
            const visible = isFrontLayer ? item.front : true;
            return (
              <span key={i} className={visible ? "opacity-100" : "opacity-0"}>
                {item.char}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function PhotoOrbitHero() {
  const ringRef = useRef<HTMLDivElement>(null);
  const tweenRef = useRef<gsap.core.Tween | null>(null);

  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      tweenRef.current = gsap.to(ring, {
        rotation: 360,
        repeat: -1,
        ease: "none",
        duration: 40,
      });
    }, ring);

    return () => {
      tweenRef.current = null;
      ctx.revert();
    };
  }, []);

  const handleSlowDown = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 0.25,
        duration: 0.45,
        ease: "power2.out",
      });
    }
  };

  const handleResumeSpeed = () => {
    if (tweenRef.current) {
      gsap.to(tweenRef.current, {
        timeScale: 1,
        duration: 0.45,
        ease: "power2.out",
      });
    }
  };

  return (
    <section className="relative drafting-paper border-b border-[#141A18]/12 py-10 sm:py-14 px-4 sm:px-6 lg:px-8 overflow-x-clip">
      <div className="mx-auto max-w-7xl flex flex-col items-center">
        {/* Stage: Interleaved Text (z-0 & z-20) + Large Rotating Photo Ring (z-10) */}
        <div
          onMouseEnter={handleSlowDown}
          onMouseLeave={handleResumeSpeed}
          className="relative flex items-center justify-center w-full max-w-[1280px] h-[380px] sm:h-[580px] md:h-[680px] lg:h-[780px] xl:h-[840px]"
          style={
            {
              "--orbit-r": "clamp(142px, 28vw, 355px)",
            } as React.CSSProperties
          }
        >
          {/* Back Text Layer (z-0) */}
          <h1 className="relative z-0">
            <WovenHeadline layer="back" />
          </h1>

          {/* Rotating Photo Ring (z-10) */}
          <div
            ref={ringRef}
            className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center"
          >
            {ORBIT_PHOTOS.map((item, idx) => {
              const angle = (idx / ORBIT_PHOTOS.length) * 360;
              return (
                <div
                  key={item.id}
                  className="pointer-events-auto absolute top-1/2 left-1/2"
                  style={{
                    transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(calc(-1 * var(--orbit-r)))`,
                  }}
                >
                  <figure
                    className="cursor-default group block w-[58px] h-[46px] sm:w-[96px] sm:h-[76px] md:w-[116px] md:h-[92px] lg:w-[136px] lg:h-[106px] xl:w-[144px] xl:h-[112px] rounded-xl sm:rounded-2xl border border-[#141A18]/20 bg-white p-0.5 sm:p-1.5 shadow-[0_12px_28px_rgba(24,41,36,0.16)] transition-all duration-300 hover:scale-110 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(24,41,36,0.26)] hover:border-[#F2B728]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={item.src}
                      alt={item.alt}
                      loading="eager"
                      className="h-full w-full rounded-[10px] sm:rounded-xl object-cover"
                    />
                  </figure>
                </div>
              );
            })}
          </div>

          {/* Front Text Layer (z-20) — Interleaved Letters in Front of the Ring */}
          <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
            <WovenHeadline layer="front" />
          </div>
        </div>

        {/* Clean Editorial Subheader Below Ring (No Pill/Capsule) */}
        <div className="mt-3 flex flex-col items-center">
          <div className="h-[2px] w-14 bg-[#F2B728] mb-2.5" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.26em] text-[#182924]">
            MONTESSORI • RAJARHAT • AGES 1.8–6
          </p>
        </div>

        {/* Clean Hero Ethos & Primary CTAs */}
        <div className="mt-6 max-w-2xl text-center space-y-6">
          <p className="text-base sm:text-lg leading-relaxed text-[#4B5752]">
            {SCHOOL_INFO.ethosStatement}
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/about"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#182924] px-7 py-3.5 text-sm font-bold text-[#FBF9F3] transition-transform hover:-translate-y-0.5"
            >
              Explore the Schoolhouse
              <ArrowRight className="h-4 w-4 text-[#F2B728]" />
            </Link>
            <a
              href={ADMISSION_GOOGLE_FORM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#F2B728] px-7 py-3.5 text-sm font-bold text-[#141A18] transition-transform hover:-translate-y-0.5"
            >
              Online Registration
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
