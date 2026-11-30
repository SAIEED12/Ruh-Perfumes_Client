import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NewsletterBand() {
  return (
    <section aria-label="Newsletter" className="w-full bg-ink py-12">
      <div className="mx-auto flex max-w-[1320px] flex-col items-start gap-8 px-4 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
        <div>
          <h2 className="font-serif text-3xl text-white sm:text-4xl">
            Be the First to Know
          </h2>
          <p className="mt-2 text-xs leading-relaxed text-sand">
            Get exclusive offers, new launches and fragrance tips straight to your inbox.
          </p>
        </div>
        <form action="/contact" method="get" className="flex w-full max-w-xl items-center rounded-full bg-white p-1.5">
          <label htmlFor="newsletter-email" className="sr-only">Email address</label>
          <input
            id="newsletter-email"
            name="email"
            type="email"
            required
            placeholder="Enter your email"
            className="min-w-0 flex-1 bg-transparent px-4 text-sm text-ink outline-none placeholder:text-muted"
          />
          <button type="submit" className="btn-gold !px-5 !py-2.5">
            Subscribe <ArrowRight size={13} />
          </button>
        </form>
      </div>
    </section>
  );
}
