import { Clock, ExternalLink, MapPin, Phone, Truck } from "lucide-react";
import { CONFIG, DIRECTIONS_LINK, MAPS_LINK, MAP_EMBED_SRC } from "../config";

// Fill this in once the client confirms, e.g. "Mon – Sat · 8:00am – 6:00pm".
// Keep it the same as HOURS in footerCta.tsx.
const HOURS = "";

const INFO = [
  {
    icon: MapPin,
    label: "Address",
    text: CONFIG.address,
  },
  {
    icon: Clock,
    label: "Opening hours",
    text: HOURS || "Please call ahead to confirm today's opening hours.",
  },
  {
    icon: Truck,
    label: "Delivery",
    text: "Within Lagos only. The fee depends on your location and quantity.",
  },
];

export default function YardLocation() {
  return (
    <section id="location" className="scroll-mt-16 bg-[#F7F6F2] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-stretch gap-10 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-14">
        <div className="relative min-h-[26rem] overflow-hidden rounded-[2.5rem] border border-[#E8E6E0] bg-[#E4E1DA] shadow-xl shadow-[#14145F]/10">
          <iframe
            title="Map showing the ODAAB yard in Aradagun, Badagry"
            src={MAP_EMBED_SRC}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0"
          />
          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-[#14145F] shadow-md transition hover:bg-[#F7F6F2]"
          >
            Open in Maps
            <ExternalLink size={14} aria-hidden="true" />
          </a>
          <div className="absolute inset-x-5 bottom-5 flex items-center gap-3 rounded-2xl bg-white/95 p-4 shadow-lg backdrop-blur sm:right-auto sm:max-w-xs">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#E4002B] text-white">
              <MapPin size={18} aria-hidden="true" />
            </span>
            <div>
              <p className="font-black text-[#14145F]">ODAAB Yard</p>
              <p className="text-sm text-[#5A5C78]">Aradagun, Badagry, Lagos</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
            Location &amp; yard
          </p>
          <h2 className="mt-4 text-4xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-5xl">
            Visit our yard opposite Skyline Furniture House.
          </h2>

          <ul className="mt-8 space-y-3">
            {INFO.map(({ icon: Icon, label, text }) => (
              <li
                key={label}
                className="flex items-start gap-4 rounded-[1.5rem] border border-[#EAE8E2] bg-white p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#14145F] text-white">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#8A8CA5]">
                    {label}
                  </p>
                  <p className="mt-1 font-semibold text-[#14145F]">{text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href={`tel:+${CONFIG.whatsapp}`}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#E4002B] px-7 py-4 font-bold text-white shadow-lg shadow-[#E4002B]/25 transition hover:bg-[#c40025] active:scale-95"
            >
              <Phone size={18} aria-hidden="true" />
              Call {CONFIG.phoneDisplay}
            </a>
            <a
              href={DIRECTIONS_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#14145F] px-7 py-4 font-bold text-[#14145F] transition hover:bg-[#14145F] hover:text-white active:scale-95"
            >
              <MapPin size={18} aria-hidden="true" />
              Get directions
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
