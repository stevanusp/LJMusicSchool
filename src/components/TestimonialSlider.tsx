"use client";

import { useState } from "react";
import type { Testimonial } from "@/lib/types";

export default function TestimonialSlider({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const current = items[index];

  const prev = () => setIndex((i) => (i - 1 + items.length) % items.length);
  const next = () => setIndex((i) => (i + 1) % items.length);

  return (
    <div className="mx-auto max-w-3xl text-center">
      <span className="font-display text-6xl leading-none text-terra">“</span>
      <figure key={index} className="anim-fade">
        <blockquote className="font-display text-2xl font-normal leading-snug text-paper/90 sm:text-[1.75rem]">
          {current.quote}
        </blockquote>
        <figcaption className="mt-8">
          <p className="font-bold text-champagne">{current.name}</p>
          <p className="mt-0.5 text-sm text-paper/50">{current.place}</p>
        </figcaption>
      </figure>

      <div className="mt-10 flex items-center justify-center gap-6">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous testimonial"
          className="grid size-11 place-items-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-gold hover:text-gold"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 12H5M11 6l-6 6 6 6" />
          </svg>
        </button>
        <div className="flex items-center gap-2">
          {items.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => setIndex(i)}
              aria-label={`Go to testimonial ${i + 1}`}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                i === index ? "w-7 bg-terra" : "w-1.5 bg-paper/25"
              }`}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={next}
          aria-label="Next testimonial"
          className="grid size-11 place-items-center rounded-full border border-paper/20 text-paper/70 transition-colors hover:border-gold hover:text-gold"
        >
          <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}