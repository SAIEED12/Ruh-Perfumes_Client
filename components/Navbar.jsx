"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, authClient } from "@/lib/auth-client";
import { getDashboardPathByRole } from "@/lib/dashboard-nav";
import { CartDrawer } from "@/components/cart/Drawer";
import { ProductSearchInput } from "@/components/products/ProductSearchInput";
import Logo from "@/components/Logo";
import { SCENT_FAMILIES } from "@/lib/scent-families";
import { ArrowRight, Search, UserRound } from "lucide-react";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Shop" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user;
  const dashboardHref = getDashboardPathByRole(user?.role);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSigningOut, setIsSigningOut] = useState(false);
  const [openFamilies, setOpenFamilies] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const familiesRef = useRef(null);
  const searchRef = useRef(null);
  const searchButtonRef = useRef(null);

  const isActive = (href) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const navLink = (href, base) =>
    isActive(href)
      ? `${base} text-ink font-semibold`
      : `${base} text-muted hover:text-ink`;

  useEffect(() => {
    if (!openFamilies) return;
    const onPointerDown = (event) => {
      if (!familiesRef.current?.contains(event.target)) setOpenFamilies(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") setOpenFamilies(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [openFamilies]);

  useEffect(() => {
    if (!isSearchOpen) return;
    const container = searchRef.current;
    container?.querySelector("input")?.focus();
    const onPointerDown = (event) => {
      if (!container?.contains(event.target)) setIsSearchOpen(false);
    };
    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsSearchOpen(false);
        requestAnimationFrame(() => searchButtonRef.current?.focus());
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isSearchOpen]);

  useEffect(() => {
    if (!isMenuOpen) return;
    const onKeyDown = (event) => {
      if (event.key === "Escape") setIsMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previous;
    };
  }, [isMenuOpen]);

  const handleSignOut = async () => {
    if (isSigningOut) return;
    setIsSigningOut(true);
    try {
      await authClient.signOut({
        fetchOptions: {
          onSuccess: () => {
            setIsMenuOpen(false);
            router.push("/");
            router.refresh();
          },
        },
      });
    } finally {
      setIsSigningOut(false);
    }
  };

  if (pathname.includes("dashboard")) return null;

  return (
    <>
      <nav className="sticky top-0 z-40 w-full border-b border-line bg-white/95 backdrop-blur-md">
        <header className="relative mx-auto flex h-[76px] max-w-[1320px] items-center gap-2 px-4 sm:gap-6 sm:px-6">
          <button
            type="button"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-sand lg:hidden"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={isMenuOpen}
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeWidth={1.7} d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </button>

          <Link href="/" className="shrink-0 no-underline">
            <Logo />
          </Link>

          <div className="hidden flex-1 items-center justify-center gap-7 lg:flex">
            {NAV_LINKS.slice(0, 2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={navLink(item.href, "border-b-2 border-transparent py-2 text-[11px] font-medium tracking-[0.14em] uppercase no-underline")}
              >
                {item.label}
              </Link>
            ))}
            <div className="relative" ref={familiesRef}>
              <button
                type="button"
                onClick={() => setOpenFamilies((open) => !open)}
                aria-expanded={openFamilies}
                aria-haspopup="true"
                className={`flex cursor-pointer items-center gap-1.5 py-2 text-[11px] font-medium tracking-[0.14em] uppercase ${
                  pathname.startsWith("/categories")
                    ? "text-ink font-semibold"
                    : "text-muted hover:text-ink"
                }`}
              >
                Collections
                <svg width="9" height="6" viewBox="0 0 10 6" fill="none" aria-hidden="true" className={`transition-transform ${openFamilies ? "rotate-180" : ""}`}>
                  <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </button>
              {openFamilies ? (
                <div className="absolute left-1/2 top-full z-50 mt-3 grid w-[32rem] grid-cols-2 gap-1 rounded-xl border border-line bg-white p-3 shadow-xl shadow-black/10">
                  {SCENT_FAMILIES.map((family) => (
                    <Link
                      key={family.slug}
                      href={`/categories/${family.slug}`}
                      onClick={() => setOpenFamilies(false)}
                      className="rounded-lg px-3 py-2.5 no-underline transition-colors hover:bg-sand-soft"
                    >
                      <span className="block text-xs font-semibold text-ink">{family.name}</span>
                      <span className="font-bengali block text-[11px] text-gold-deep">{family.nameBn}</span>
                    </Link>
                  ))}
                </div>
              ) : null}
            </div>
            {NAV_LINKS.slice(2).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={navLink(item.href, "py-2 text-[11px] font-medium tracking-[0.14em] uppercase no-underline")}
              >
                {item.label}
              </Link>
            ))}
          </div>

          <div className="ml-auto flex items-center gap-2 sm:gap-3">
            <div className="hidden xl:flex" ref={searchRef}>
              <button
                type="button"
                ref={searchButtonRef}
                aria-label="Search"
                aria-expanded={isSearchOpen}
                onClick={() => setIsSearchOpen(true)}
                className={`h-10 w-10 cursor-pointer items-center justify-center rounded-full text-ink transition-colors hover:bg-sand hover:text-gold-deep ${isSearchOpen ? "hidden" : "inline-flex"}`}
              >
                <Search size={19} strokeWidth={1.7} />
              </button>
              {isSearchOpen ? (
                <div className="w-56">
                  <Suspense>
                    <ProductSearchInput className="mb-0" placeholder="Search…" />
                  </Suspense>
                </div>
              ) : null}
            </div>
            <Link
              href={user ? dashboardHref : "/login"}
              aria-label={user ? "Your account" : "Sign in"}
              title={user ? "Your account" : "Sign in"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full text-ink no-underline transition-colors hover:bg-sand hover:text-gold-deep"
            >
              <UserRound size={19} strokeWidth={1.6} />
            </Link>
            <CartDrawer compact />
            <Link href="/products" className="btn-gold !hidden !px-5 !py-2.5 sm:!inline-flex">
              Shop Now <ArrowRight size={13} />
            </Link>
          </div>
        </header>

        <div className="border-t border-line px-4 py-2 xl:hidden">
          <Suspense>
            <ProductSearchInput compact placeholder="Search your scent…" className="mx-auto mb-0 w-full max-w-md" />
          </Suspense>
        </div>
      </nav>

      {isMenuOpen ? (
        <div role="dialog" aria-modal="true" aria-label="Menu" className="fixed inset-0 z-50 lg:hidden">
          <button type="button" tabIndex={-1} aria-label="Close menu" onClick={() => setIsMenuOpen(false)} className="absolute inset-0 cursor-default bg-ink/50 backdrop-blur-sm" />
          <div className="absolute inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col bg-cream shadow-xl">
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <span className="text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">Menu</span>
              <button type="button" onClick={() => setIsMenuOpen(false)} aria-label="Close menu" className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full text-muted hover:bg-sand">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeWidth={1.8} d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>
            <div className="border-b border-line px-5 py-4">
              {user ? (
                <div className="flex flex-col gap-2">
                  <Link href={dashboardHref} onClick={() => setIsMenuOpen(false)} className="py-2 text-xs font-semibold tracking-widest text-ink uppercase no-underline">
                    Welcome, {user.name}
                  </Link>
                  <button type="button" onClick={handleSignOut} disabled={isSigningOut} className="mt-1 w-full cursor-pointer rounded-full bg-ink px-4 py-2.5 text-[11px] font-semibold tracking-widest text-white uppercase">
                    {isSigningOut ? "Signing out…" : "Sign out"}
                  </button>
                </div>
              ) : (
                <div className="flex flex-col gap-2">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)} className="py-2 text-xs font-semibold tracking-widest text-ink uppercase no-underline">Sign in</Link>
                  <Link href="/signup" onClick={() => setIsMenuOpen(false)} className="rounded-full bg-ink px-4 py-2.5 text-center text-[11px] font-semibold tracking-widest text-white uppercase no-underline">Join the house</Link>
                </div>
              )}
            </div>
            <div className="border-b border-line px-5 py-4">
              <Link href="/products" onClick={() => setIsMenuOpen(false)} className="btn-gold !w-full !py-2.5">
                Shop Now <ArrowRight size={13} />
              </Link>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <h3 className="pb-3 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">Explore</h3>
              <ul className="space-y-1">
                {NAV_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} onClick={() => setIsMenuOpen(false)} className="block py-2 text-sm text-ink no-underline hover:text-gold-deep">{item.label}</Link>
                  </li>
                ))}
              </ul>
              <h3 className="mt-6 pb-3 text-[11px] font-semibold tracking-[0.2em] text-gold-deep uppercase">Scent families</h3>
              <ul className="space-y-1">
                {SCENT_FAMILIES.map((family) => (
                  <li key={family.slug}>
                    <Link href={`/categories/${family.slug}`} onClick={() => setIsMenuOpen(false)} className="flex items-baseline justify-between py-2 text-sm text-ink no-underline hover:text-gold-deep">
                      {family.name}
                      <span className="font-bengali text-[11px] text-gold-deep">{family.nameBn}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
