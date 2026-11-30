import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import { SCENT_FAMILIES, scentFamilyHref } from "@/lib/scent-families";

const EXTRA = {
  slug: "gift-sets",
  name: "Gift Sets",
  nameBn: "উপহার",
  note: "Considered sets for every occasion.",
};

export default function CategoryRail() {
  const categories = [...SCENT_FAMILIES, EXTRA];

  return (
    <section aria-label="Shop by category" className="mx-auto w-full max-w-[1320px] px-4 py-14 sm:px-6 md:py-16 lg:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Shop by category</p>
          <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
            Find Your Signature
          </h2>
        </div>
        <Link
          href="/categories"
          className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] text-ink uppercase no-underline transition-colors hover:text-gold-deep"
        >
          View All
          <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 lg:grid-cols-7">
        {categories.map((family) => (
          <Link
            key={family.slug}
            href={scentFamilyHref(family)}
            className="group flex flex-col items-center gap-3 text-center no-underline"
          >
            <span className="block h-24 w-24 overflow-hidden rounded-full border border-line bg-sand-soft transition-transform duration-300 group-hover:scale-105 sm:h-28 sm:w-28">
              <PlaceholderMedia
                variant={family.slug === "gift-sets" ? "gift" : "bottle"}
                className="h-full w-full"
              />
            </span>
            <span className="text-[11px] font-semibold tracking-[0.04em] text-ink sm:text-xs">
              {family.name}
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
