import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function FloatingCtaBadge() {
  return (
    <Link
      href="/admissions"
      aria-label="Apply Now"
      className="fixed bottom-5 right-5 z-30 group focus:outline-none"
    >
      <div className="flex items-center gap-2 rounded-full border-2 border-[#141A18] bg-[#F2B728] px-5 py-3 text-[#141A18] shadow-[0_8px_24px_rgba(20,26,24,0.18)] transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-[#D96B4F] group-hover:text-white">
        <span className="text-xs font-bold uppercase tracking-wider">
          Apply Now
        </span>
        <ArrowUpRight className="h-4 w-4" />
      </div>
    </Link>
  );
}
