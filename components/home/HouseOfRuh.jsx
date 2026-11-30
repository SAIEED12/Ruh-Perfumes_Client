import Link from "next/link";
import { ArrowRight, Play } from "lucide-react";
import PlaceholderMedia from "@/components/PlaceholderMedia";

export default function HouseOfRuh() {
  return (
    <section aria-label="The house of Ruh" className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <p className="eyebrow">Our story</p>
          <h2 className="mt-3 font-serif text-3xl leading-tight text-ink sm:text-4xl">
            Crafted with Passion,
            <br />
            Inspired by You
          </h2>
          <p className="mt-6 max-w-md text-sm leading-7 text-muted">
            At Ruh, we believe a fragrance is more than just a scent — it is a
            feeling, a memory, a part of your story. Our mission is to create
            timeless fragrances that empower you to be your true self.
          </p>
          <Link href="/about" className="btn-gold mt-7">
            Our Story <ArrowRight size={14} />
          </Link>
        </div>

        <div className="grid grid-cols-[1.6fr_1fr] gap-3">
          <div className="relative min-h-[320px] overflow-hidden rounded-xl sm:min-h-[380px]">
            <PlaceholderMedia variant="landscape" className="absolute inset-0 h-full w-full" />
            <div className="pointer-events-none absolute inset-0 bg-ink/35" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <p className="font-serif text-3xl leading-tight text-white sm:text-4xl">
                Scents
                <br />
                Create
                <br />
                Stories
              </p>
              <button
                type="button"
                className="mt-6 inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.1em] text-white uppercase"
                aria-label="Watch our story"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-ink">
                  <Play size={15} fill="currentColor" />
                </span>
                Watch Our Story
              </button>
            </div>
          </div>
          <div className="grid grid-rows-3 gap-3">
            {[
              { variant: "petal", label: "Fine ingredients" },
              { variant: "bottle", label: "Crafted with care" },
              { variant: "landscape", label: "Inspired by nature" },
            ].map((item) => (
              <div key={item.label} className="relative overflow-hidden rounded-xl">
                <PlaceholderMedia variant={item.variant} className="h-full w-full" />
                <span className="absolute bottom-2 left-2 text-[8px] font-semibold tracking-[0.14em] text-white uppercase drop-shadow">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
