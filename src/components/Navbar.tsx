"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import { ADMISSION_GOOGLE_FORM_URL, SCHOOL_IMAGES, SCHOOL_INFO } from "@/data/schoolData";

const ABOUT_DROPDOWN = [
  {
    label: "About The Montessori",
    href: "/about#about-montessori",
    description: "Our prepared environment & Dr. Maria Montessori ethos.",
  },
  {
    label: "The Faces Behind Us",
    href: "/about#faces-behind-us",
    description: "Meet Mrs. Debjani Bardhan & Mrs. Soumita Roy.",
  },
  {
    label: "Why Choose Us?",
    href: "/about#why-choose-us",
    description: "Individualized lessons, low ratio & hands-on learning.",
  },
];

export function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setAboutOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-50 w-full backdrop-blur-md bg-[#FBF9F3]/95 border-b-[1.5px] border-[#141A18]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Sunshine Square Montessori Logo & Wordmark */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="group flex items-center gap-3 focus:outline-none"
          aria-label={SCHOOL_INFO.name}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={SCHOOL_IMAGES.logo}
            alt={`${SCHOOL_INFO.name} Logo`}
            className="h-11 w-auto object-contain transition-transform duration-200 group-hover:scale-105"
          />
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl leading-none text-[#182924]">
              {SCHOOL_INFO.shortName}
            </span>
            <span className="mt-0.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D96B4F]">
              Montessori • Rajarhat
            </span>
          </div>
        </Link>

        {/* Center/Right: Exact Navigation Order */}
        <nav
          className="hidden lg:flex items-center gap-6"
          aria-label="Main Navigation"
        >
          {/* 1. Home */}
          <Link
            href="/"
            className={`relative py-2 text-sm font-semibold transition-colors ${
              isActive("/")
                ? "text-[#182924]"
                : "text-[#182924]/75 hover:text-[#182924]"
            }`}
          >
            Home
            {isActive("/") && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F2B728]" />
            )}
          </Link>

          {/* 2. About Us (Hover/Click Dropdown) */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <div className="flex items-center">
              <Link
                href="/about"
                onClick={() => setAboutOpen(false)}
                className={`relative py-2 text-sm font-semibold transition-colors ${
                  isActive("/about")
                    ? "text-[#182924]"
                    : "text-[#182924]/75 hover:text-[#182924]"
                }`}
              >
                About Us
                {isActive("/about") && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F2B728]" />
                )}
              </Link>
              <button
                type="button"
                onClick={() => setAboutOpen((prev) => !prev)}
                aria-expanded={aboutOpen}
                aria-haspopup="true"
                aria-label="Toggle About Us submenu"
                className="ml-1 p-1 text-[#182924] hover:text-[#D96B4F] transition-colors"
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    aboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
            </div>

            <div
              className={`absolute left-0 top-full pt-3 w-72 transition-all duration-200 ${
                aboutOpen
                  ? "opacity-100 translate-y-0 pointer-events-auto"
                  : "opacity-0 -translate-y-1 pointer-events-none"
              }`}
            >
              <div className="rounded-xl border-[1.5px] border-[#141A18] bg-[#FBF9F3] p-2 shadow-[5px_5px_0px_#141A18]">
                {ABOUT_DROPDOWN.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setAboutOpen(false)}
                    className="block rounded-lg p-3 transition-colors hover:bg-[#F2B728]/25"
                  >
                    <div className="text-sm font-bold text-[#182924]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-xs text-[#4B5752]">
                      {item.description}
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* 3. Gallery */}
          <Link
            href="/gallery"
            className={`relative py-2 text-sm font-semibold transition-colors ${
              isActive("/gallery")
                ? "text-[#182924]"
                : "text-[#182924]/75 hover:text-[#182924]"
            }`}
          >
            Gallery
            {isActive("/gallery") && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F2B728]" />
            )}
          </Link>

          {/* 4. Curriculum */}
          <Link
            href="/curriculum"
            className={`relative py-2 text-sm font-semibold transition-colors ${
              isActive("/curriculum")
                ? "text-[#182924]"
                : "text-[#182924]/75 hover:text-[#182924]"
            }`}
          >
            Curriculum
            {isActive("/curriculum") && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F2B728]" />
            )}
          </Link>

          {/* 5. Online Registration (Marigold Highlight) */}
          <a
            href={ADMISSION_GOOGLE_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full border-[1.5px] border-[#141A18] bg-[#F2B728]/90 px-5 py-2 text-sm font-bold text-[#182924] transition-all hover:-translate-y-0.5 hover:bg-[#F2B728]"
          >
            Online Registration
          </a>

          {/* 6. Contact Us */}
          <Link
            href="/contact"
            className={`relative py-2 text-sm font-semibold transition-colors ${
              isActive("/contact")
                ? "text-[#182924]"
                : "text-[#182924]/75 hover:text-[#182924]"
            }`}
          >
            Contact Us
            {isActive("/contact") && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full bg-[#F2B728]" />
            )}
          </Link>
        </nav>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="inline-flex lg:hidden items-center gap-2 rounded-full border-[1.5px] border-[#141A18] bg-white px-4 py-2 text-xs font-bold text-[#182924]"
        >
          {mobileOpen ? (
            <>
              <X className="h-4 w-4" />
              <span>Close</span>
            </>
          ) : (
            <>
              <Menu className="h-4 w-4" />
              <span>Menu</span>
            </>
          )}
        </button>
      </div>

      {/* Responsive Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-x-0 top-20 bottom-0 z-40 lg:hidden overflow-y-auto bg-[#FBF9F3] border-t border-[#141A18]/15 px-6 py-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            <Link
              href="/"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-lg font-serif text-[#182924] border-b border-[#141A18]/12"
            >
              Home
            </Link>

            <div className="border-b border-[#141A18]/12 py-1">
              <button
                type="button"
                onClick={() => setMobileAboutOpen((prev) => !prev)}
                className="flex w-full items-center justify-between py-3 text-lg font-serif text-[#182924]"
                aria-expanded={mobileAboutOpen}
              >
                <span>About Us</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform ${
                    mobileAboutOpen ? "rotate-180" : ""
                  }`}
                />
              </button>
              {mobileAboutOpen && (
                <div className="ml-3 mb-3 flex flex-col gap-1 border-l-2 border-[#F2B728] pl-4">
                  {ABOUT_DROPDOWN.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-2 text-sm font-semibold text-[#4B5752] hover:text-[#182924]"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              href="/gallery"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-lg font-serif text-[#182924] border-b border-[#141A18]/12"
            >
              Gallery
            </Link>
            <Link
              href="/curriculum"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-lg font-serif text-[#182924] border-b border-[#141A18]/12"
            >
              Curriculum
            </Link>
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="py-3.5 text-lg font-serif text-[#182924] border-b border-[#141A18]/12"
            >
              Contact Us
            </Link>

            <div className="mt-6">
              <a
                href={ADMISSION_GOOGLE_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex w-full items-center justify-center rounded-full border-[1.5px] border-[#141A18] bg-[#F2B728] px-6 py-3.5 text-sm font-bold text-[#182924]"
              >
                Online Registration
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
