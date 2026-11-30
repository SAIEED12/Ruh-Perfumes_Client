import Hero from "@/components/Hero";
import CategoryRail from "@/components/home/CategoryRail";
import FeaturedProducts from "@/components/home/FeaturedProducts";
import PromoBanners from "@/components/home/PromoBanners";
import CraftStrip from "@/components/home/CraftStrip";
import HouseOfRuh from "@/components/home/HouseOfRuh";
import Testimonials from "@/components/home/Testimonials";
import NewsletterBand from "@/components/home/NewsletterBand";

const SERVER_URL = process.env.SERVER_URL;

async function getProducts() {
  if (!SERVER_URL) return [];
  try {
    const res = await fetch(`${SERVER_URL}/products`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <Hero />
      <CategoryRail />
      <FeaturedProducts products={products} />
      <PromoBanners />
      <CraftStrip />
      <HouseOfRuh />
      <Testimonials />
      <NewsletterBand />
    </div>
  );
}
