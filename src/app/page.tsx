import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SCHOOL_INFO, SCHOOL_IMAGES } from "@/data/schoolData";
import { PencilUnderline } from "@/components/illustrations/SchoolDoodles";
import { PhotoOrbitHero } from "@/components/PhotoOrbitHero";
import { ParentReviewsMarquee } from "@/components/ParentReviewsMarquee";
import { CampusArchiveSection } from "@/components/CampusArchiveSection";

export default function HomePage() {
  return (
    <div className="bg-[#FBF9F3]">
      {/* 1. CIRCULAR ORBITING PHOTO-RING HERO */}
      <PhotoOrbitHero />

      {/* 2. CONTINUOUS PARENT REVIEWS MARQUEE STREAM */}
      <ParentReviewsMarquee />

      {/* 3. CONCISE EDITORIAL "ABOUT THE SCHOOL" BLOCK */}
      <section className="bg-[#F2EFE6] border-b border-[#141A18]/12 py-20 sm:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-[#141A18]/15 bg-[#FFFFFF] p-3.5 shadow-[0_18px_40px_-14px_rgba(24,41,36,0.18),0_4px_12px_-4px_rgba(24,41,36,0.08)] hover:-translate-y-1 transition-transform duration-300">
              <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-[#F2EFE6]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SCHOOL_IMAGES.aboutHighlight}
                  alt="Morning circle at Sunshine Square Montessori"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="pt-3 px-2 flex items-center justify-between text-xs text-[#4B5752]">
                <span className="font-serif text-lg text-[#141A18]">
                  Prepared Environment
                </span>
                <span className="font-bold uppercase tracking-wider text-[#D96B4F]">
                  Ages {SCHOOL_INFO.ageGroup}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#D96B4F]">
              About the School • Ages {SCHOOL_INFO.ageGroup}
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#182924] leading-[1.06]">
              A calm, child-centered beginning in Rajarhat.
            </h2>
            <PencilUnderline color="#F2B728" className="w-48 h-3.5" />
            <p className="text-base sm:text-lg leading-relaxed text-[#141A18] font-medium">
              {SCHOOL_INFO.ethosStatement}
            </p>
            <p className="text-base leading-relaxed text-[#4B5752]">
              Located at {SCHOOL_INFO.address}, our classrooms invite young
              children to explore at their own natural pace with warm, trained
              educators.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#182924] px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#FBF9F3] hover:bg-[#D96B4F] transition-colors"
              >
                Meet Our Educators
                <ArrowRight className="h-4 w-4 text-[#F2B728]" />
              </Link>
              <Link
                href="/curriculum"
                className="inline-flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#182924] hover:bg-[#F2B728] transition-colors"
              >
                Explore Curriculum
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. MATCHED CAMPUS PHOTO STRIP */}
      <CampusArchiveSection />
    </div>
  );
}
