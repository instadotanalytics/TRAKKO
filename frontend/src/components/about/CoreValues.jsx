"use client";

import { useState } from "react";
import {
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  Users,
  Target,
  TrendingUp,
  Pause,
  Play,
} from "lucide-react";

const coreValues = [
  {
    icon: HeartHandshake,
    number: "01",
    title: "People First",
    description:
      "We believe people are at the heart of every successful organization. Our approach focuses on making employee and workforce management more organized.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Innovation",
    description:
      "We embrace practical technology and continuously explore better ways to simplify everyday workforce management activities.",
  },
  {
    icon: ShieldCheck,
    number: "03",
    title: "Trust & Transparency",
    description:
      "We value clear processes, organized information and transparent workforce management practices.",
  },
  {
    icon: Users,
    number: "04",
    title: "Collaboration",
    description:
      "We believe better coordination between employees, HR teams and management creates a more connected workplace.",
  },
  {
    icon: Target,
    number: "05",
    title: "Simplicity",
    description:
      "We focus on straightforward workflows that help businesses organize their HR and workforce operations.",
  },
  {
    icon: TrendingUp,
    number: "06",
    title: "Continuous Growth",
    description:
      "We aim to evolve with changing business needs and support organizations as their workforce requirements grow.",
  },
];

const CoreValues = () => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <section className="overflow-hidden bg-white py-14 lg:py-20">
      <style>{`
        @keyframes trakko-values-ltr {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0, 0, 0);
          }
        }
        .trakko-values-track {
          animation: trakko-values-ltr 36s linear infinite;
          will-change: transform;
        }
        .trakko-values-wrapper:hover .trakko-values-track,
        .trakko-values-track[data-paused="true"] {
          animation-play-state: paused;
        }
        @media (prefers-reduced-motion: reduce) {
          .trakko-values-track {
            animation: none;
            transform: none;
          }
        }
      `}</style>

      {/* Compact Split Header */}
      <div className="container-custom">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#BCE9EC] bg-[#F0FBFC] px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#0CA6B7]" />
              Our Core Values
            </span>

            <h2 className="mt-3.5 text-2xl font-extrabold leading-tight tracking-tight text-[#111827] sm:text-3xl lg:text-4xl">
              The Principles Behind{" "}
              <span className="text-[#0CA6B7]">Everything We Do</span>
            </h2>

            <p className="mt-2.5 text-sm leading-6 text-[#536B89] sm:text-base">
              Our values shape the way we think, build and approach workforce
              management solutions for modern businesses.
            </p>
          </div>

          {/* Scroll Control */}
          <div className="flex items-center gap-3 self-start lg:self-end">
            <span className="hidden text-xs font-medium text-[#536B89] sm:inline">
              Hover any card to pause
            </span>
            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? "Resume auto scroll" : "Pause auto scroll"}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5EAF0] bg-[#F7FAFC] px-3 py-1.5 text-xs font-semibold text-[#111827] transition hover:border-[#BCE9EC] hover:text-[#0CA6B7]"
            >
              {isPaused ? (
                <>
                  <Play size={13} className="fill-current text-[#0CA6B7]" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause size={13} className="text-[#0CA6B7]" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Left-to-Right Horizontal Marquee */}
      <div className="trakko-values-wrapper relative mt-9 overflow-hidden motion-reduce:overflow-x-auto">
        {/* Soft Edge Fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-white to-transparent sm:w-20 lg:w-28" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-white to-transparent sm:w-20 lg:w-28" />

        <div
          data-paused={isPaused}
          className="trakko-values-track flex w-max py-2"
        >
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 gap-4 pr-4"
            >
              {coreValues.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={`${loopIndex}-${value.number}`}
                    className="group relative flex w-[290px] shrink-0 flex-col justify-between overflow-hidden rounded-2xl border border-[#E5EAF0] bg-[#F8FAFC] p-5 transition-all duration-300 hover:border-[#BCE9EC] hover:bg-white hover:shadow-lg hover:shadow-[#0CA6B7]/10 sm:w-[325px]"
                  >
                    {/* Top Hover Accent Bar */}
                    <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-[#0CA6B7] transition-transform duration-300 group-hover:scale-x-100" />

                    {/* Subtle Watermark Number */}
                    <span className="pointer-events-none absolute right-4 top-3 text-4xl font-extrabold text-[#EAF0F5] transition-colors duration-300 group-hover:text-[#E2F6F8]">
                      {value.number}
                    </span>

                    <div>
                      <div className="relative flex items-center gap-2.5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF9FA] text-[#0CA6B7] transition-colors duration-200 group-hover:bg-[#0CA6B7] group-hover:text-white">
                          <Icon size={20} strokeWidth={1.8} />
                        </div>
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[#0CA6B7]">
                          Value {value.number}
                        </span>
                      </div>

                      <h3 className="mt-4 text-base font-bold text-[#111827]">
                        {value.title}
                      </h3>

                      <p className="mt-1.5 text-[13px] leading-6 text-[#536B89]">
                        {value.description}
                      </p>
                    </div>

                    {/* Bottom Accent Line */}
                    <div className="mt-4 h-1 w-8 rounded-full bg-[#0CA6B7] transition-all duration-300 group-hover:w-14" />
                  </article>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      {/* Compact Bottom Statement Banner */}
      <div className="container-custom">
        <div className="mt-8 flex flex-col items-start justify-between gap-3 rounded-2xl border border-[#CBEFF2] bg-[#F0FBFC] px-6 py-4 sm:flex-row sm:items-center">
          <div>
            <h3 className="text-base font-bold text-[#111827] sm:text-lg">
              Built Around People. Driven by Purpose.
            </h3>
            <p className="mt-0.5 text-xs leading-5 text-[#536B89] sm:text-sm">
              These values guide our commitment to creating a more organized and
              connected workforce management experience.
            </p>
          </div>

          <span className="shrink-0 rounded-full border border-[#BCE9EC] bg-white px-3.5 py-1 text-xs font-semibold text-[#0CA6B7]">
            6 Core Principles
          </span>
        </div>
      </div>
    </section>
  );
};

export default CoreValues;