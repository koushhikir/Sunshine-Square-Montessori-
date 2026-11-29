"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { GALLERY_ITEMS, type GalleryItem } from "@/data/schoolData";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

gsap.registerPlugin(ScrollTrigger);

const CATEGORIES: Array<"All" | GalleryItem["category"]> = [
  "All",
  "Indoor Montessori Classroom",
  "Montessori Materials",
  "Annual Sports Day",
  "Cultural Celebrations",
];

export default function GalleryPage() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | GalleryItem["category"]
  >("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const filteredItems =
    selectedCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === selectedCategory);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null
        ? null
        : (prev - 1 + filteredItems.length) % filteredItems.length
    );
  }, [filteredItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev + 1) % filteredItems.length
    );
  }, [filteredItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") showPrev();
      if (e.key === "ArrowRight") showNext();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex, closeLightbox, showPrev, showNext]);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;

    const cards = grid.querySelectorAll<HTMLElement>("[data-gallery-card]");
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
        start: "top 95%",
        onEnter: (batch) => {
          gsap.to(batch, {
            opacity: 1,
            y: 0,
            duration: 0.65,
            stagger: 0.06,
            ease: "power2.out",
            clearProps: "transform",
          });
        },
      });

      ScrollTrigger.refresh();
    }, grid);

    return () => ctx.revert();
  }, [selectedCategory]);

  const activeItem =
    lightboxIndex !== null ? filteredItems[lightboxIndex] : null;

  return (
    <div className="bg-[#FBF9F3]">
      {/* Header */}
      <section className="drafting-paper border-b border-[#141A18]/12 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            Campus Photo Archive
          </span>
          <h1 className="mt-2 max-w-3xl font-serif text-5xl sm:text-6xl leading-[1.04] text-[#141A18]">
            Life inside Sunshine Square Montessori.
          </h1>
          <PencilUnderline color="#F2B728" className="mt-3 w-52 h-3.5" />
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B5752]">
            Explore candid photographs from our indoor Montessori classrooms,
            tactile materials, Annual Sports Day, and cultural celebrations.
          </p>

          {/* Category Filter Tabs */}
          <div
            className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#141A18]/12"
            role="tablist"
            aria-label="Filter gallery by category"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setSelectedCategory(category);
                    setLightboxIndex(null);
                  }}
                  className={`relative pb-3 text-xs font-bold uppercase tracking-[0.16em] transition-colors ${
                    active
                      ? "text-[#182924]"
                      : "text-[#182924]/55 hover:text-[#182924]"
                  }`}
                >
                  {category}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#F2B728]" />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Floating Editorial Photo Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div
          ref={gridRef}
          className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 lg:gap-9 items-start"
        >
          {filteredItems.map((item, idx) => (
            <article
              key={item.id}
              data-gallery-card
              className={`group rounded-2xl bg-white p-3.5 shadow-[0_12px_30px_rgba(24,41,36,0.06)] ring-1 ring-[#182924]/[0.06] transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-[0_18px_38px_rgba(24,41,36,0.1)] ${
                idx % 3 === 1 ? "lg:mt-5" : ""
              }`}
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(idx)}
                className="relative block w-full text-left focus:outline-none"
                aria-label={`Expand ${item.title}`}
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#F2EFE6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.imagePath}
                    alt={item.title}
                    loading={idx < 6 ? "eager" : "lazy"}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[#FBF9F3]/95 text-[#182924] shadow-sm opacity-0 transition-opacity group-hover:opacity-100">
                    <Maximize2 className="h-4 w-4" />
                  </span>
                </div>
              </button>

              <div className="pt-3.5 px-1 pb-0.5">
                <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.15em] text-[#182924]/65">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-[#F2B728]"
                    aria-hidden="true"
                  />
                  <span>{item.category}</span>
                </div>
                <h2 className="mt-1.5 font-serif text-2xl leading-snug text-[#182924]">
                  {item.title}
                </h2>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#182924]/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={closeLightbox}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-3xl border-2 border-[#141A18] bg-[#FBF9F3] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeLightbox}
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-[#141A18] bg-white text-[#141A18] hover:bg-[#D96B4F] hover:text-white transition-colors"
              aria-label="Close lightbox"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative flex items-center justify-center bg-[#141A18] max-h-[72vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeItem.imagePath}
                alt={activeItem.title}
                className="max-h-[72vh] w-auto object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={showPrev}
                    className="absolute left-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#141A18] bg-white text-[#141A18] hover:bg-[#F2B728] transition-colors"
                    aria-label="Previous photo"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    onClick={showNext}
                    className="absolute right-4 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#141A18] bg-white text-[#141A18] hover:bg-[#F2B728] transition-colors"
                    aria-label="Next photo"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 p-6 sm:p-8">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.16em] text-[#D96B4F]">
                  {activeItem.category}
                </div>
                <h3 className="mt-1 font-serif text-2xl text-[#141A18]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#4B5752]">
                  {activeItem.caption}
                </p>
              </div>
              <div className="text-xs font-bold text-[#141A18] shrink-0">
                {(lightboxIndex ?? 0) + 1} / {filteredItems.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
