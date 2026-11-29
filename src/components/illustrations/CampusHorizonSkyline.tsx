import React from "react";
import { SCHOOL_IMAGES } from "@/data/schoolData";

export function CampusHorizonSkyline() {
  return (
    <div
      className="w-full overflow-hidden bg-[#FBF9F3] leading-none select-none"
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={SCHOOL_IMAGES.footerBanner}
        alt=""
        className="block w-full h-32 sm:h-40 md:h-48 object-cover object-bottom mix-blend-multiply brightness-[1.05] contrast-[1.06]"
      />
      <div className="h-2.5 w-full bg-[#182924]" />
    </div>
  );
}
