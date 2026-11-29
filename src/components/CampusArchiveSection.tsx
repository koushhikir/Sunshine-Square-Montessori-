"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight } from "lucide-react";
import { SCHOOL_IMAGES } from "@/data/schoolData";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

gsap.registerPlugin(ScrollTrigger);

export function CampusArchiveSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const cards = section.querySelectorAll<HTMLElement>("[data-archive-card]");
    if (!cards.length) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      gsap.set(cards, { opacity: 1, y: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(cards, { opacity: 0, y: 18 });

      ScrollTrigger.batch(cards, {
        once: true,
        start: "top 92%",
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          });
        },
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#FBF9F3] py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#182924]/70">
              Campus Archive
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#182924]">
              Inside our Rajarhat rooms.
            </h2>
            <PencilUnderline color="#F2B728" className="mt-2 w-44 h-3.5" />
          </div>
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border-b-2 border-[#F2B728] pb-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#182924] transition-colors hover:text-[#182924]/70 self-start"
          >
            View All 24 Photos
            <ArrowRight className="h-4 w-4 text-[#F2B728]" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4 items-start">
          {SCHOOL_IMAGES.campusPreview.map((item, idx) => (
            <Link
              key={item.src}
              href="/gallery"
              data-archive-card
              className={`group block rounded-2xl bg-white p-3.5 shadow-[0_12px_30px_rgba(24,41,36,0.06)] ring-1 ring-[#182924]/[0.06] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(24,41,36,0.1)] ${
                idx % 2 === 1 ? "lg:mt-5" : ""
              }`}
            >
              <div className="aspect-[4/3] overflow-hidden rounded-xl bg-[#F2EFE6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="pt-3.5 px-1 pb-0.5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#182924]/65">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F2B728]"
                    aria-hidden="true"
                  />
                  <span>{item.category}</span>
                </div>
                <div className="mt-1.5 font-serif text-xl leading-snug text-[#182924]">
                  {item.title}
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
