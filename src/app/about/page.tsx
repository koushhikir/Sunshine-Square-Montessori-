import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";
import { ADMISSION_GOOGLE_FORM_URL, SCHOOL_INFO } from "@/data/schoolData";
import { AboutPencilShowcase } from "@/components/AboutPencilShowcase";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "About Sunshine Square Montessori in Rajarhat, Kolkata—our Dr. Maria Montessori philosophy, Mrs. Debjani Bardhan & Mrs. Soumita Roy, and why families choose us.",
};

export default function AboutPage() {
  return (
    <div className="bg-[#FBF9F3]">
      {/* Compact Editorial Page Header */}
      <section className="drafting-paper border-b border-[#141A18]/12 py-12 sm:py-16 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
            About {SCHOOL_INFO.shortName}
          </span>
          <h1 className="mt-2 max-w-3xl font-serif text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#182924]">
            A child-centered beginning for ages 1.8 to 6 years.
          </h1>
          <PencilUnderline color="#F2B728" className="mt-2.5 w-52 h-3.5" />
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4B5752]">
            {SCHOOL_INFO.ethosStatement}
          </p>

          <nav aria-label="About sections" className="mt-7 flex flex-wrap gap-3">
            <a
              href="#about-montessori"
              className="rounded-full border-[1.5px] border-[#141A18] bg-[#F2B728] px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#182924]"
            >
              About The Montessori
            </a>
            <a
              href="#faces-behind-us"
              className="rounded-full border-[1.5px] border-[#141A18] bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#182924] hover:bg-[#F2EFE6]"
            >
              The Faces Behind Us
            </a>
            <a
              href="#why-choose-us"
              className="rounded-full border-[1.5px] border-[#141A18] bg-white px-5 py-2 text-xs font-bold uppercase tracking-wider text-[#182924] hover:bg-[#F2EFE6]"
            >
              Why Choose Us?
            </a>
          </nav>
        </div>
      </section>

      {/* 3 Structured Sections */}
      <AboutPencilShowcase />

      <div className="pb-20 text-center">
        <a
          href={ADMISSION_GOOGLE_FORM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#182924] px-8 py-4 text-sm font-bold text-[#FBF9F3] hover:bg-[#D96B4F] transition-colors"
        >
          Begin Online Registration
          <ArrowUpRight className="h-4 w-4 text-[#F2B728]" />
        </a>
      </div>
    </div>
  );
}
