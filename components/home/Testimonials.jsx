"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";

const FALLBACK = [
  {
    quote: "Absolutely love the collection! The scent lasts all day and feels so premium.",
    name: "Aarav Mahmud",
    role: "Verified buyer",
  },
  {
    quote: "Elegant packaging and amazing fragrances. Ruh is now my go-to house.",
    name: "Priya Ahmed",
    role: "Verified buyer",
  },
  {
    quote: "Truly luxurious scents at great prices. Highly recommended!",
    name: "Rohan Khan",
    role: "Verified buyer",
  },
];

export default function Testimonials({ reviews = [] }) {
  const [offset, setOffset] = useState(0);
  const source = Array.isArray(reviews) && reviews.length > 0 ? reviews.slice(0, 5) : FALLBACK;
  const rotated = [...source.slice(offset), ...source.slice(0, offset)];
  const items = rotated.slice(0, 3).map((review, index) => ({
    quote: String(review.quote ?? review.comment ?? review.body ?? FALLBACK[index % 3].quote),
    name: String(review.name ?? review.user?.name ?? FALLBACK[index % 3].name),
    role: String(review.role ?? FALLBACK[index % 3].role),
  }));

  const move = (direction) => {
    setOffset((current) => (current + direction + items.length) % items.length);
  };

  return (
    <section aria-label="Customer testimonials" className="mx-auto w-full max-w-[1320px] px-4 pb-16 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">What our customers say</p>
          <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Real People. Lasting Impressions.
          </h2>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label="Previous testimonial"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-sand-soft"
          >
            <ArrowLeft size={15} />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            aria-label="Next testimonial"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line text-ink transition-colors hover:bg-sand-soft"
          >
            <ArrowRight size={15} />
          </button>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        {items.map((item, index) => (
          <figure
            key={`${item.name}-${index}`}
            className="flex min-h-[200px] flex-col justify-between rounded-xl border border-line bg-white p-6 shadow-sm shadow-ink/5"
          >
            <blockquote className="text-sm leading-relaxed text-ink">
              “{item.quote}”
            </blockquote>
            <figcaption className="mt-6 flex items-end justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sand font-serif text-sm text-ink">
                  {item.name.charAt(0)}
                </span>
                <span>
                  <span className="block text-xs font-semibold text-ink">{item.name}</span>
                  <span className="block text-[10px] text-muted">{item.role}</span>
                </span>
              </div>
              <span className="flex gap-0.5 text-star" aria-label="5 out of 5 stars">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={11} fill="currentColor" />
                ))}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
