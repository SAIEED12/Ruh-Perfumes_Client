import Link from "next/link";
import { BRAND } from "@/lib/brand";

export default function AnnouncementBar() {
  return (
    <div className="bg-ink text-white">
      <div className="mx-auto flex max-w-[1320px] flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-2 text-center text-[10px] tracking-[0.12em] uppercase">
        <span className="font-bengali normal-case tracking-normal text-sand">
          {BRAND.taglineBn}
        </span>
        <span className="hidden text-white/25 sm:inline">·</span>
        <span className="hidden sm:inline">{BRAND.tagline}</span>
        <Link
          href="/contact"
          className="inline-flex items-center gap-1 text-sand transition-colors hover:text-white"
        >
          Talk to the house <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  );
}
