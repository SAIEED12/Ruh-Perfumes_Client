import { Gift, Heart, Leaf, Truck } from "lucide-react";

const pillars = [
  { icon: Leaf, title: "Premium Quality", text: "Sourced from the finest ingredients." },
  { icon: Heart, title: "Cruelty Free", text: "Kind to animals, always." },
  { icon: Truck, title: "Free Shipping", text: "On orders above ৳999." },
  { icon: Gift, title: "Secure Packaging", text: "Because your fragrance matters." },
];

export default function CraftStrip() {
  return (
    <section aria-label="Our promises" className="mx-auto w-full max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
        {pillars.map(({ icon: Icon, title, text }) => (
          <div key={title} className="flex flex-col items-center text-center">
            <Icon size={26} strokeWidth={1.3} className="text-ink" />
            <h3 className="mt-4 text-xs font-semibold tracking-[0.06em] text-ink uppercase">
              {title}
            </h3>
            <p className="mt-1.5 max-w-[22ch] text-[11px] leading-relaxed text-muted">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
