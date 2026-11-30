import Link from "next/link";
import { ArrowRight } from "lucide-react";
import PlaceholderMedia from "@/components/PlaceholderMedia";

export default function PromoBanners() {
  return (
    <section aria-label="Featured collections" className="mx-auto grid w-full max-w-[1320px] grid-cols-1 gap-4 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
      <div className="relative min-h-[280px] overflow-hidden rounded-xl bg-ink sm:min-h-[320px]">
        <PlaceholderMedia variant="gift" className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-ink/90 to-ink/10" />
        <div className="relative flex h-full min-h-[280px] flex-col justify-center p-8 sm:min-h-[320px] sm:p-12">
          <p className="eyebrow eyebrow-light">Gifting</p>
          <h2 className="mt-4 max-w-[14ch] font-serif text-3xl leading-tight text-white sm:text-4xl">
            A gift that speaks volumes
          </h2>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-sand">
            Explore our curated gift sets for every special occasion.
          </p>
          <Link href="/categories/gift-sets" className="btn-light mt-6 w-fit !px-5">
            Shop Gift Sets <ArrowRight size={13} />
          </Link>
        </div>
      </div>

      <div className="relative min-h-[280px] overflow-hidden rounded-xl bg-sand-soft sm:min-h-[320px]">
        <PlaceholderMedia variant="petal" className="absolute inset-0 h-full w-full" />
        <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-sand-soft/95 via-sand-soft/60 to-transparent" />
        <div className="relative flex h-full min-h-[280px] flex-col justify-center p-8 sm:min-h-[320px] sm:p-12">
          <p className="eyebrow">New arrival</p>
          <h2 className="mt-4 max-w-[14ch] font-serif text-3xl leading-tight text-ink sm:text-4xl">
            Fresh Perspective
          </h2>
          <p className="mt-3 max-w-xs text-xs leading-relaxed text-muted">
            A vibrant blend for new beginnings.
          </p>
          <Link href="/products" className="btn-outline mt-6 w-fit !border-ink !px-5 text-ink hover:bg-ink hover:text-white">
            Shop New In <ArrowRight size={13} />
          </Link>
        </div>
      </div>
    </section>
  );
}
