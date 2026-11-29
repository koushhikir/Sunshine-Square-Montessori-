import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ADMISSION_GOOGLE_FORM_URL, SCHOOL_INFO } from "@/data/schoolData";
import { VerticalWoodenRuler } from "@/components/illustrations/VerticalWoodenRuler";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";
import { SubjectShowcase } from "@/components/SubjectShowcase";

export const metadata: Metadata = {
  title: "Curriculum",
  description:
    "Explore the Sunshine Square Montessori curriculum for ages 1.8 to 6 years with our scroll-driven vertical wooden milestone ruler and five Montessori subjects.",
};

export default function CurriculumPage() {
  return (
    <div className="bg-[#FBF9F3]">
      {/* Header */}
      <section className="drafting-paper border-b border-[#141A18]/12 py-16 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            Montessori Curriculum • Ages {SCHOOL_INFO.ageGroup}
          </span>
          <h1 className="mt-2 max-w-3xl font-serif text-5xl sm:text-6xl leading-[1.04] text-[#182924]">
            From concrete discovery to confident, joyful expression.
          </h1>
          <PencilUnderline color="#F2B728" className="mt-3 w-52 h-3.5" />
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#4B5752]">
            Scroll through our developmental stages from 1.8 to 6 years along
            the wooden ruler, and explore the five Montessori disciplines inside
            our Rajarhat classrooms.
          </p>
        </div>
      </section>

      {/* Vertical Scroll-Driven Wooden Scale (Left) + Stacked Stages (Right) */}
      <section className="bg-[#F2EFE6] border-b border-[#141A18]/12 py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl">
          <div className="max-w-2xl mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
              GROWING WITH US
            </span>
            <h2 className="mt-2 font-serif text-4xl sm:text-5xl text-[#182924]">
              Growing from 1.8 to 6 Years
            </h2>
            <p className="mt-3 text-base text-[#4B5752]">
              Scroll down to move along the wooden ruler from 1.8y to 6y.
            </p>
          </div>

          <VerticalWoodenRuler />
        </div>
      </section>

      {/* 5 Montessori Subjects (Unboxed Duotone Illustrations) */}
      <SubjectShowcase />

      <div className="py-16 text-center bg-[#FBF9F3]">
        <a
          href={ADMISSION_GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#F2B728] px-8 py-4 text-sm font-bold text-[#182924] hover:bg-[#D96B4F] hover:text-white transition-colors"
        >
          Online Registration
          <ArrowUpRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
}
