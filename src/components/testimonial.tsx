import { Quote, Star } from "lucide-react";

type Testimonial = {
  quote: string;
  name?: string; // optional, e.g. "Mrs. Adebayo". Leave out if they prefer
  role: string; // e.g. "Homeowner"
  area: string; // e.g. "Badagry"
  rating?: number; // 1 to 5, only if the customer gave a rating
};

// Add REAL reviews here, with the customer's permission. Never invent them.
// The first one is shown large. Example of the shape (not a real review):
// { quote: "Their words here.", name: "First name", role: "Homeowner", area: "Badagry" },
const TESTIMONIALS: Testimonial[] = [];
// Shown only while you run the site locally, so you can see the design.
// Vite removes it from the live build.
const PREVIEW: Testimonial[] = [
  {
    quote: "A real customer's words will appear here, shown large.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
  {
    quote: "A second real review will appear here.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
  {
    quote: "A third real review will appear here.",
    name: "Customer name",
    role: "Customer type",
    area: "Area",
    rating: 5,
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join("");

function Stars({ rating, className }: { rating: number; className: string }) {
  return (
    <div
      className={`flex gap-1 ${className}`}
      role="img"
      aria-label={`${rating} out of 5 stars`}
    >
      {Array.from({ length: 5 }, (_, i) => (
        <Star
          key={i}
          size={18}
          aria-hidden="true"
          className={i < rating ? "fill-current" : "opacity-25"}
        />
      ))}
    </div>
  );
}

function Author({ t, dark }: { t: Testimonial; dark: boolean }) {
  return (
    <figcaption
      className={`flex items-center gap-4 border-t pt-6 ${
        dark ? "border-white/15" : "border-[#EAE8E2]"
      }`}
    >
      {t.name && (
        <span
          aria-hidden="true"
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-black ${
            dark ? "bg-[#FFB5B0] text-[#14145F]" : "bg-[#14145F] text-white"
          }`}
        >
          {initials(t.name)}
        </span>
      )}
      <span>
        {t.name && (
          <span
            className={`block font-bold ${
              dark ? "text-white" : "text-[#14145F]"
            }`}
          >
            {t.name}
          </span>
        )}
        <span
          className={`block text-xs font-bold uppercase tracking-[0.2em] ${
            dark ? "text-white/60" : "text-[#8A8CA5]"
          }`}
        >
          {t.role} · {t.area}
        </span>
      </span>
    </figcaption>
  );
}

export default function Testimonials() {
  const isPreview = TESTIMONIALS.length === 0;
  const items = isPreview ? (import.meta.env.DEV ? PREVIEW : []) : TESTIMONIALS;

  if (items.length === 0) return null;

  const [featured, ...rest] = items;

  return (
    <section id="reviews" className="scroll-mt-16 bg-[#F7F6F2] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
              Customer word
            </p>
            <h2 className="mt-4 max-w-2xl text-5xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-6xl">
              Good work starts with good support.
            </h2>
          </div>
          <p className="max-w-xs text-[#5A5C78]">
            What customers say about working with ODAAB.
          </p>
        </div>

        {isPreview && (
          <p className="mt-8 inline-block rounded bg-[#14145F] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-white">
            Preview only. Not shown on the live site.
          </p>
        )}

        <div className="mt-10 grid gap-5 lg:grid-cols-3">
          <figure
            className={`relative flex flex-col overflow-hidden rounded-[2.5rem] bg-gradient-to-br from-[#1C2080] to-[#0F1551] p-8 text-white shadow-2xl shadow-[#14145F]/25 sm:p-12 ${
              rest.length === 0 ? "lg:col-span-3" : "lg:col-span-2"
            } ${rest.length >= 2 ? "lg:row-span-2" : ""}`}
          >
            <div
              aria-hidden="true"
              className="absolute -bottom-24 -right-24 h-72 w-72 rounded-full border-[48px] border-white/[0.05]"
            />
            <Quote
              size={88}
              aria-hidden="true"
              className="absolute right-8 top-8 hidden text-[#FFB5B0]/25 sm:block"
            />
            <div className="relative flex flex-1 flex-col">
              {featured.rating && (
                <Stars rating={featured.rating} className="text-[#FFB5B0]" />
              )}
              <blockquote className="mb-10 mt-8 max-w-2xl text-2xl font-black leading-tight tracking-tight sm:text-3xl lg:text-4xl">
                “{featured.quote}”
              </blockquote>
              <div className="mt-auto">
                <Author t={featured} dark />
              </div>
            </div>
          </figure>

          {rest.map((t, i) => (
            <figure
              key={`${t.name ?? "review"}-${i}`}
              className="flex flex-col rounded-[2rem] border border-[#EAE8E2] bg-white p-8"
            >
              {t.rating && (
                <Stars rating={t.rating} className="text-[#E4002B]" />
              )}
              <blockquote className="mb-8 mt-5 text-lg font-bold leading-snug text-[#14145F]">
                “{t.quote}”
              </blockquote>
              <div className="mt-auto">
                <Author t={t} dark={false} />
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
