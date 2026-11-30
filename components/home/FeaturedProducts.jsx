import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { AddToCartButton } from "@/components/cart/AddToCartButton";
import { StarRating } from "@/components/reviews/StarRating";
import { WishlistHeartButton } from "@/components/wishlist/WishlistHeartButton";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import { productHref } from "@/lib/product-url";

function ProductCard({ product }) {
  const id = String(product?._id ?? product?.id ?? "");
  const inStock = Number(product.stock ?? 1) > 0;
  const image = product.image;

  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-sand-soft">
        {image ? (
          <Image
            src={image}
            alt={product.name}
            fill
            unoptimized
            sizes="(max-width: 640px) 50vw, 20vw"
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <PlaceholderMedia variant="bottle" className="h-full w-full transition-transform duration-300 group-hover:scale-105" />
        )}
        <div className="absolute right-2 top-2 rounded-full bg-white/90 shadow-sm">
          <WishlistHeartButton productId={id} name={product.name} />
        </div>
        {!inStock ? (
          <span className="absolute left-2 top-2 rounded-full bg-ink px-2 py-1 text-[9px] font-semibold tracking-wide text-white uppercase">
            Sold out
          </span>
        ) : null}
      </div>

      <div className="pt-3">
        <p className="text-[10px] font-medium tracking-[0.14em] text-muted uppercase">
          Eau de Parfum
        </p>
        <Link
          href={productHref(product)}
          className="mt-0.5 block truncate font-serif text-lg text-ink no-underline transition-colors hover:text-gold-deep"
        >
          {product.name}
        </Link>
        <p className="mt-0.5 text-sm font-semibold text-ink">
          ৳{Number(product.price).toLocaleString()}
        </p>
        <div className="mt-1 flex items-center gap-1.5">
          <StarRating value={Number(product.ratingAvg ?? 5)} size={11} />
          <span className="text-[10px] text-muted">({Number(product.ratingCount ?? 0)})</span>
        </div>
        <div className="mt-3">
          <AddToCartButton
            productId={id}
            slug={product.slug}
            name={product.name}
            price={product.price}
            image={image || ""}
            stock={Number(product.stock ?? 1)}
            sizes={product.sizes}
            outline
          />
        </div>
      </div>
    </article>
  );
}

function PlaceholderCard({ index }) {
  return (
    <article className="group flex min-w-0 flex-col">
      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-sand-soft">
        <PlaceholderMedia variant="bottle" className="h-full w-full transition-transform duration-300 group-hover:scale-105" />
        <span className="absolute left-3 top-3 rounded-full border border-line bg-white/80 px-2 py-1 text-[9px] font-semibold tracking-[0.12em] text-muted uppercase">
          Sneak peek
        </span>
      </div>
      <div className="pt-3">
        <p className="text-[10px] font-medium tracking-[0.14em] text-muted uppercase">Eau de Parfum</p>
        <h3 className="mt-0.5 truncate font-serif text-lg text-ink">Signature No. {String(index + 1).padStart(2, "0")}</h3>
        <p className="mt-0.5 text-sm font-semibold text-muted">Coming soon</p>
        <div className="mt-3 rounded-full border border-line px-4 py-2 text-center text-[10px] font-semibold tracking-[0.12em] text-muted uppercase">
          Arriving soon
        </div>
      </div>
    </article>
  );
}

export default function FeaturedProducts({ products = [] }) {
  const items = Array.isArray(products) ? [...products] : [];
  items.sort((a, b) => String(b?._id ?? "").localeCompare(String(a?._id ?? "")));
  const visible = items.slice(0, 5);

  return (
    <section aria-label="Signature collection" className="w-full bg-cream-alt py-14 sm:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow">Bestsellers</p>
            <h2 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">
              Our Most Loved Scents
            </h2>
          </div>
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.12em] text-ink uppercase no-underline transition-colors hover:text-gold-deep"
          >
            View All Products
            <ArrowRight size={14} className="transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 sm:grid-cols-3 lg:grid-cols-5">
          {visible.length > 0
            ? visible.map((product) => (
                <ProductCard key={String(product._id ?? product.id)} product={product} />
              ))
            : Array.from({ length: 5 }, (_, index) => (
                <PlaceholderCard key={index} index={index} />
              ))}
        </div>
      </div>
    </section>
  );
}
