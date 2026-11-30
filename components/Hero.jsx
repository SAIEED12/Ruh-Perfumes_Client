import Link from "next/link";
import { ArrowRight, Gem, Leaf, Truck } from "lucide-react";
import PlaceholderMedia from "@/components/PlaceholderMedia";

const notes = [
  { icon: Leaf, title: "Long-lasting fragrance" },
  { icon: Gem, title: "Premium ingredients" },
  { icon: Truck, title: "Free shipping over ৳999" },
];

export default function Hero() {
  return (
    <section
      aria-label="Featured collections"
      className="mx-auto w-full max-w-[1320px] px-3 pt-4 sm:px-6 sm:pt-6"
    >
      <div className="relative overflow-hidden rounded-xl bg-ink">
        <PlaceholderMedia variant="dark" className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-ink/90 via-ink/55 to-ink/20" />

        <div className="relative flex min-h-[440px] flex-col justify-center px-6 pt-14 pb-28 sm:min-h-[520px] sm:px-12 lg:px-16">
          <p className="eyebrow eyebrow-light">More than a fragrance</p>
          <h1 className="mt-5 max-w-[15ch] font-serif text-[2.6rem] leading-[0.98] uppercase tracking-tight text-white sm:text-6xl lg:text-[4.5rem]">
            A scent for every side of you
          </h1>
          <p className="mt-6 max-w-md text-sm leading-relaxed text-sand">
            Discover luxurious perfumes crafted to make every moment memorable.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/products" className="btn-light">
              Shop bestsellers <ArrowRight size={14} />
            </Link>
            <Link href="/categories" className="btn-outline !border-white/60 text-white hover:bg-white/10">
              Explore collections
            </Link>
          </div>
        </div>

        <div className="absolute inset-x-0 bottom-0 hidden border-t border-white/15 bg-ink/45 px-12 py-4 backdrop-blur-sm md:flex md:items-center md:justify-center md:gap-20">
          {notes.map(({ icon: Icon, title }) => (
            <div key={title} className="flex items-center gap-2.5 text-white">
              <Icon size={18} strokeWidth={1.4} className="text-gold" />
              <span className="text-[11px] font-medium tracking-[0.08em]">{title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
