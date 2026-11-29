import React from "react";
import Link from "next/link";
import { MapPin, Phone, Mail, Clock, ArrowUpRight } from "lucide-react";
import { ADMISSION_GOOGLE_FORM_URL, SCHOOL_IMAGES, SCHOOL_INFO } from "@/data/schoolData";
import { CampusHorizonSkyline } from "@/components/illustrations/CampusHorizonSkyline";

export function Footer() {
  return (
    <>
      <CampusHorizonSkyline />
      <footer className="bg-[#182924] text-[#FBF9F3]">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-8 pb-12 border-b border-white/15">
            {/* Column 1: School Identity */}
            <div className="lg:col-span-4 space-y-5">
              <Link href="/" className="inline-flex items-center gap-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={SCHOOL_IMAGES.logo}
                  alt={`${SCHOOL_INFO.name} Logo`}
                  className="h-12 w-auto rounded-xl bg-[#FBF9F3] p-1.5 object-contain"
                />
                <div>
                  <div className="font-serif text-2xl leading-none text-[#FBF9F3]">
                    {SCHOOL_INFO.name}
                  </div>
                  <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#F2B728]">
                    Ages {SCHOOL_INFO.ageGroup}
                  </div>
                </div>
              </Link>

              <p className="text-sm leading-relaxed text-[#FBF9F3]/80 max-w-sm">
                {SCHOOL_INFO.ethosStatement}
              </p>

              <a
                href={ADMISSION_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#F2B728] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-[#141A18] hover:bg-[#D96B4F] hover:text-white transition-colors"
              >
                Online Registration
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            {/* Column 2: Explore */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B728]">
                Explore
              </h3>
              <ul className="space-y-3 text-sm text-[#FBF9F3]/80">
                <li>
                  <Link href="/" className="hover:text-[#F2B728] transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-[#F2B728] transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/curriculum" className="hover:text-[#F2B728] transition-colors">
                    Curriculum
                  </Link>
                </li>
                <li>
                  <Link href="/gallery" className="hover:text-[#F2B728] transition-colors">
                    Gallery
                  </Link>
                </li>
                <li>
                  <Link href="/admissions" className="hover:text-[#F2B728] transition-colors">
                    Admissions
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#F2B728] transition-colors">
                    Contact Us
                  </Link>
                </li>
              </ul>
            </div>

            {/* Column 3: Our Montessori */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B728]">
                Our Montessori
              </h3>
              <ul className="space-y-3 text-sm text-[#FBF9F3]/80">
                <li>
                  <Link
                    href="/about#montessori"
                    className="hover:text-[#F2B728] transition-colors"
                  >
                    About the Montessori
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#faces"
                    className="hover:text-[#F2B728] transition-colors"
                  >
                    The Faces Behind Us
                  </Link>
                </li>
                <li>
                  <Link
                    href="/about#why-choose-us"
                    className="hover:text-[#F2B728] transition-colors"
                  >
                    Why Choose Us?
                  </Link>
                </li>
              </ul>
              <div className="pt-2 flex items-start gap-2.5 text-sm text-[#FBF9F3]/75">
                <Clock className="h-4 w-4 mt-0.5 shrink-0 text-[#D96B4F]" />
                <span>{SCHOOL_INFO.hours}</span>
              </div>
            </div>

            {/* Column 4: Get in Touch */}
            <div className="lg:col-span-3 space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#F2B728]">
                Rajarhat Campus
              </h3>
              <ul className="space-y-3.5 text-sm text-[#FBF9F3]/85">
                <li className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#D96B4F]" />
                  <span>{SCHOOL_INFO.address}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Phone className="h-4 w-4 mt-0.5 shrink-0 text-[#D96B4F]" />
                  <div className="flex flex-col gap-1">
                    {SCHOOL_INFO.phones.map((phone) => (
                      <a
                        key={phone.display}
                        href={phone.href}
                        className="hover:text-[#F2B728] transition-colors"
                      >
                        {phone.display}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="h-4 w-4 mt-0.5 shrink-0 text-[#D96B4F]" />
                  <a
                    href={`mailto:${SCHOOL_INFO.email}`}
                    className="hover:text-[#F2B728] transition-colors break-all"
                  >
                    {SCHOOL_INFO.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-[#FBF9F3]/60">
            <p>© {SCHOOL_INFO.name}. All Rights Reserved.</p>
            <p>{SCHOOL_INFO.address}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
