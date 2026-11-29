"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function GiantPencilTower() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const strokes = Array.from(
        svg.querySelectorAll<SVGGeometryElement>(".pencil-stroke")
      );
      strokes.forEach((el) => {
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(strokes, {
        strokeDashoffset: 0,
        duration: 1.35,
        stagger: 0.008,
        ease: "power2.out",
        scrollTrigger: {
          trigger: svg,
          start: "top 88%",
          once: true,
          toggleActions: "play none none none",
        },
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 360 1420"
      fill="none"
      className="w-full max-w-[260px] lg:max-w-[280px] h-auto mx-auto block"
      aria-label="Cutaway isometric pencil illustration containing Montessori tools"
    >
      {/* 1. SHARPENED GRAPHITE TIP & WOODEN CONE (TOP) */}
      <g stroke="#141A18" strokeLinecap="round" strokeLinejoin="round">
        <polygon
          className="pencil-stroke"
          points="180,22 152,88 208,88"
          fill="#182924"
          strokeWidth="2.5"
        />
        <polygon
          className="pencil-stroke"
          points="152,88 208,88 296,256 64,256"
          fill="#F2EFE6"
          fillOpacity="0.65"
          strokeWidth="2.5"
        />
        <path
          className="pencil-stroke"
          d="M64 256 Q102 232 138 258 Q180 232 222 258 Q258 232 296 256"
          strokeWidth="2.5"
        />
        <line className="pencil-stroke" x1="138" y1="258" x2="168" y2="88" strokeWidth="1.4" opacity="0.5" />
        <line className="pencil-stroke" x1="222" y1="258" x2="192" y2="88" strokeWidth="1.4" opacity="0.5" />
      </g>

      {/* 2. WIDER & TALLER SEE-THROUGH HEXAGONAL CUTAWAY BODY */}
      <g stroke="#141A18" strokeLinecap="round" strokeLinejoin="round">
        <path className="pencil-stroke" d="M64 256 L64 1190" strokeWidth="2.5" />
        <path className="pencil-stroke" d="M296 256 L296 1190" strokeWidth="2.5" />
        <rect x="64" y="256" width="32" height="934" fill="#F2B728" fillOpacity="0.3" />
        <rect x="264" y="256" width="32" height="934" fill="#F2B728" fillOpacity="0.3" />
        <path className="pencil-stroke" d="M96 256 L96 1190" strokeWidth="1.8" />
        <path className="pencil-stroke" d="M264 256 L264 1190" strokeWidth="1.8" />

        {/* COMPARTMENT 1: Montessori Pink Tower & Tiny Staircase */}
        <line className="pencil-stroke" x1="96" y1="450" x2="264" y2="450" strokeWidth="2" />
        <path
          className="pencil-stroke"
          d="M110 450 L110 422 L134 422 L134 394 L158 394 L158 366 L182 366"
          strokeWidth="2.2"
        />
        <rect className="pencil-stroke" x="188" y="408" width="42" height="42" fill="#D96B4F" fillOpacity="0.55" strokeWidth="2.2" />
        <rect className="pencil-stroke" x="195" y="376" width="28" height="32" fill="#F2B728" fillOpacity="0.55" strokeWidth="2.2" />
        <rect className="pencil-stroke" x="201" y="352" width="16" height="24" fill="#F2EFE6" strokeWidth="2.2" />
        <polygon className="pencil-stroke" points="142,320 122,356 162,356" fill="#F2B728" fillOpacity="0.45" strokeWidth="2" />

        {/* COMPARTMENT 2: Wooden Ruler / Scale */}
        <line className="pencil-stroke" x1="96" y1="670" x2="264" y2="670" strokeWidth="2" />
        <g transform="rotate(-12 180 555)">
          <rect
            className="pencil-stroke"
            x="114"
            y="526"
            width="132"
            height="34"
            rx="3"
            fill="#F2B728"
            fillOpacity="0.55"
            strokeWidth="2.2"
          />
          {[130, 148, 166, 184, 202, 220, 238].map((x, idx) => (
            <line
              key={x}
              className="pencil-stroke"
              x1={x}
              y1="526"
              x2={x}
              y2={idx % 2 === 0 ? "542" : "536"}
              strokeWidth="1.6"
            />
          ))}
        </g>

        {/* COMPARTMENT 3: Montessori Golden Beads & Abacus */}
        <line className="pencil-stroke" x1="96" y1="880" x2="264" y2="880" strokeWidth="2" />
        <rect className="pencil-stroke" x="114" y="726" width="132" height="106" rx="4" fill="#FBF9F3" strokeWidth="2.2" />
        <line className="pencil-stroke" x1="114" y1="758" x2="246" y2="758" strokeWidth="1.8" />
        <line className="pencil-stroke" x1="114" y1="794" x2="246" y2="794" strokeWidth="1.8" />
        <circle className="pencil-stroke" cx="144" cy="758" r="10" fill="#F2B728" strokeWidth="2" />
        <circle className="pencil-stroke" cx="168" cy="758" r="10" fill="#F2B728" strokeWidth="2" />
        <circle className="pencil-stroke" cx="192" cy="794" r="10" fill="#D96B4F" fillOpacity="0.7" strokeWidth="2" />
        <circle className="pencil-stroke" cx="216" cy="794" r="10" fill="#D96B4F" fillOpacity="0.7" strokeWidth="2" />

        {/* COMPARTMENT 4: Fountain Pen, Rubber Eraser & Stairs */}
        <line className="pencil-stroke" x1="96" y1="1040" x2="264" y2="1040" strokeWidth="2" />
        <path
          className="pencil-stroke"
          d="M138 912 L154 952 L146 1022 L130 1022 L122 952 Z"
          fill="#F2EFE6"
          strokeWidth="2.2"
        />
        <line className="pencil-stroke" x1="138" y1="912" x2="138" y2="942" strokeWidth="1.6" />
        <rect
          className="pencil-stroke"
          x="174"
          y="964"
          width="70"
          height="42"
          rx="4"
          fill="#D96B4F"
          fillOpacity="0.65"
          strokeWidth="2.2"
        />
        <rect
          className="pencil-stroke"
          x="216"
          y="964"
          width="28"
          height="42"
          rx="3"
          fill="#F2EFE6"
          strokeWidth="2.2"
        />

        {/* COMPARTMENT 5: Lower Stairs & Storybook */}
        <path
          className="pencil-stroke"
          d="M112 1170 L112 1140 L138 1140 L138 1110 L164 1110 L164 1080 L190 1080"
          strokeWidth="2.2"
        />
        <path
          className="pencil-stroke"
          d="M174 1108 Q196 1098 214 1110 Q232 1098 250 1108 L250 1152 Q232 1142 214 1154 Q196 1142 174 1152 Z"
          fill="#FBF9F3"
          strokeWidth="2"
        />
      </g>

      {/* 3. METAL FERRULE & RUBBER ERASER BLOCK (BASE) */}
      <g stroke="#141A18" strokeLinecap="round" strokeLinejoin="round">
        <rect
          className="pencil-stroke"
          x="60"
          y="1190"
          width="240"
          height="84"
          rx="4"
          fill="#F2EFE6"
          strokeWidth="2.5"
        />
        <line className="pencil-stroke" x1="60" y1="1218" x2="300" y2="1218" strokeWidth="1.8" />
        <line className="pencil-stroke" x1="60" y1="1246" x2="300" y2="1246" strokeWidth="1.8" />
        <path
          className="pencil-stroke"
          d="M70 1274 L290 1274 L290 1356 C290 1378 272 1396 250 1396 L110 1396 C88 1396 70 1378 70 1356 Z"
          fill="#D96B4F"
          fillOpacity="0.72"
          strokeWidth="2.5"
        />
      </g>
    </svg>
  );
}
