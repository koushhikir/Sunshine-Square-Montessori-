"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { GiantPencilTower } from "@/components/illustrations/GiantPencilTower";
import {
  PencilUnderline,
  PencilSvg,
  SunDoodle,
} from "@/components/illustrations/SchoolDoodles";
import {
  PracticalLifeDoodle,
  CultureNatureDoodle,
} from "@/components/illustrations/SubjectDoodles";
import { TEAM_MEMBERS } from "@/data/schoolData";

gsap.registerPlugin(ScrollTrigger);

const MONTESSORI_CARDS = [
  {
    side: "left" as const,
    tag: "DR. MARIA MONTESSORI",
    title: "Opening a child up to life",
    copy: "“That humanity which is revealed in all its intellectual splendor during the sweet and tender age of childhood should be respected with a kind of religious veneration. It is like the sun which appears at dawn or a flower just beginning to bloom. Education cannot be effective unless it helps a child to open himself up to life.” — Dr. Maria Montessori",
  },
  {
    side: "right" as const,
    tag: "OUR ETHOS (1.8 – 6 YEARS)",
    title: "A meticulously prepared environment",
    copy: "The entire ethos of Sunshine Square is based on the endeavor to provide a beautiful child-centered, meticulously prepared preschool environment for children between the ages of 1.8 yrs and 6 years. Our philosophy supports education as a natural process which occurs spontaneously as the child interacts with his or her world – nurturing the development of the full potential of every child.",
  },
  {
    side: "left" as const,
    tag: "HALLMARKS & GOAL",
    title: "Keeping the light of intelligence burning",
    copy: "Warm and trained staff committed in the pursuit of excellence, individualized lessons, low student-teacher ratio and hands-on education are the hallmarks of our school. Our goal for the child is to do as Dr. Maria Montessori said, “to endeavor always to keep burning within him that light which is called intelligence.”",
  },
];

const WHY_STRENGTHS = [
  {
    title: "Individualized Lessons",
    description:
      "Each child progresses at their own natural readiness—receiving tailored presentations rather than one-size-fits-all instruction.",
    icon: <PencilSvg className="w-14 h-14" />,
  },
  {
    title: "Low Student-Teacher Ratio",
    description:
      "Small, attentive classroom communities allow our guides to observe closely and respond with gentle, unhurried care.",
    icon: <SunDoodle className="w-14 h-14" />,
  },
  {
    title: "Hands-On Montessori Environment",
    description:
      "Meticulously prepared child-scaled shelves and tactile wooden materials invite spontaneous discovery from 1.8 to 6 years.",
    icon: <PracticalLifeDoodle className="w-14 h-14" />,
  },
  {
    title: "Warm & Trained Educators",
    description:
      "Committed staff dedicated to excellence, grace, courtesy, and keeping every child's spark of intelligence burning.",
    icon: <CultureNatureDoodle className="w-14 h-14" />,
  },
];

export function MontessoriPencilSection() {
  const cardsContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = cardsContainerRef.current;
    if (!container) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>(".pencil-card");
      cards.forEach((card) => {
        gsap.fromTo(
          card,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.6,
            ease: "power2.out",
            scrollTrigger: {
              trigger: card,
              start: "top 90%",
              once: true,
              toggleActions: "play none none none",
            },
          }
        );
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about-montessori"
      ref={cardsContainerRef}
      className="scroll-mt-24 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      <div className="text-center max-w-2xl mx-auto mb-14">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
          01 • About The Montessori
        </span>
        <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#182924]">
          Inside Our Prepared Philosophy
        </h2>
        <div className="mt-2 flex justify-center">
          <PencilUnderline color="#F2B728" className="w-48 h-3.5" />
        </div>
      </div>

      {/* Mobile (< md): Cards Left, Full Pencil Right | Desktop (md+): 3-Column Grid (Left -> Right -> Left) */}
      <div className="grid grid-cols-[1fr_84px] sm:grid-cols-[1fr_108px] md:grid-cols-[1fr_240px_1fr] lg:grid-cols-[1fr_280px_1fr] gap-x-4 sm:gap-x-6 md:gap-x-8 gap-y-8 md:gap-y-12 items-center">
        <div className="col-start-2 row-start-1 row-span-3 md:col-start-2 md:row-start-1 md:row-span-3 flex items-center justify-center self-center">
          <GiantPencilTower />
        </div>

        <article className="pencil-card col-start-1 row-start-1 md:col-start-1 md:row-start-1 border-2 border-[#141A18] bg-white p-5 sm:p-7 lg:p-8 shadow-[6px_6px_0px_#141A18]">
          <span className="inline-block border-b-2 border-[#F2B728] pb-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
            {MONTESSORI_CARDS[0].tag}
          </span>
          <h3 className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl text-[#182924]">
            {MONTESSORI_CARDS[0].title}
          </h3>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#4B5752]">
            {MONTESSORI_CARDS[0].copy}
          </p>
        </article>

        <article className="pencil-card col-start-1 row-start-2 md:col-start-3 md:row-start-2 border-2 border-[#141A18] bg-white p-5 sm:p-7 lg:p-8 shadow-[6px_6px_0px_#141A18]">
          <span className="inline-block border-b-2 border-[#F2B728] pb-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
            {MONTESSORI_CARDS[1].tag}
          </span>
          <h3 className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl text-[#182924]">
            {MONTESSORI_CARDS[1].title}
          </h3>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#4B5752]">
            {MONTESSORI_CARDS[1].copy}
          </p>
        </article>

        <article className="pencil-card col-start-1 row-start-3 md:col-start-1 md:row-start-3 border-2 border-[#141A18] bg-white p-5 sm:p-7 lg:p-8 shadow-[6px_6px_0px_#141A18]">
          <span className="inline-block border-b-2 border-[#F2B728] pb-0.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#D96B4F]">
            {MONTESSORI_CARDS[2].tag}
          </span>
          <h3 className="mt-3 sm:mt-4 font-serif text-2xl sm:text-3xl text-[#182924]">
            {MONTESSORI_CARDS[2].title}
          </h3>
          <p className="mt-2.5 sm:mt-3 text-sm sm:text-base leading-relaxed text-[#4B5752]">
            {MONTESSORI_CARDS[2].copy}
          </p>
        </article>
      </div>
    </section>
  );
}

export function AboutPencilShowcase() {
  return (
    <div className="bg-[#FBF9F3]">
      <MontessoriPencilSection />

      {/* SECTION 2: #faces-behind-us — Clean Grounded Editorial Leadership Section */}
      <section
        id="faces-behind-us"
        className="scroll-mt-24 bg-[#F2EFE6] border-y border-[#141A18]/15 py-20 sm:py-24 px-4 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
              02 • The Faces Behind Us
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#182924]">
              Educators dedicated to every child&rsquo;s beginning.
            </h2>
            <PencilUnderline color="#F2B728" className="w-44 h-3.5" />
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {TEAM_MEMBERS.map((member) => (
              <article
                key={member.id}
                className="rounded-2xl border-2 border-[#141A18] bg-white p-5 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center"
              >
                <div className="sm:col-span-5 aspect-[4/5] overflow-hidden rounded-xl border border-[#141A18]/15 bg-[#F2EFE6]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div className="sm:col-span-7 space-y-2.5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#D96B4F]">
                    {member.role}
                  </div>
                  <h3 className="font-serif text-3xl text-[#182924]">
                    {member.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4B5752]">
                    {member.bio}
                  </p>
                  <div className="pt-2 border-t border-[#141A18]/10 text-xs font-semibold text-[#182924]">
                    <span className="text-[#4B5752]">Focus: </span>
                    {member.focus}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: #why-choose-us — Clean 2x2 / 4-Column Editorial Grid */}
      <section
        id="why-choose-us"
        className="scroll-mt-24 py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <div className="max-w-2xl mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            03 • Why Choose Us?
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#182924]">
            The hallmarks of Sunshine Square Montessori.
          </h2>
          <PencilUnderline color="#F2B728" className="w-44 h-3.5" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_STRENGTHS.map((item) => (
            <article
              key={item.title}
              className="rounded-2xl border border-[#141A18]/15 bg-[#FFFFFF] p-6 flex flex-col justify-between shadow-[0_18px_40px_-14px_rgba(24,41,36,0.18),0_4px_12px_-4px_rgba(24,41,36,0.08)] hover:-translate-y-1 transition-transform duration-300"
            >
              <div>
                <div className="mb-4">{item.icon}</div>
                <h3 className="font-serif text-2xl text-[#182924]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5752]">
                  {item.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
