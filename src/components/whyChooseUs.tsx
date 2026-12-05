import { ArrowUpRight, HardHat, PackageCheck, Truck } from "lucide-react";
import { waLink } from "../config";

const POINTS = [
  {
    icon: Truck,
    title: "Local delivery",
    text: "We deliver within Lagos. The fee depends on your location and quantity.",
  },
  {
    icon: HardHat,
    title: "Build & renovate",
    text: "We also carry out building and renovation work, interior and exterior.",
  },
  {
    icon: PackageCheck,
    title: "Ready when you are",
    text: "Send your list today. We confirm price, quantity and delivery on WhatsApp before you pay.",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why" className="scroll-mt-16 bg-[#F7F6F2] py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 xl:grid-cols-[2fr_3fr] xl:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
            The ODAAB difference
          </p>
          <h2 className="mt-4 max-w-lg text-5xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-6xl">
            Your project deserves a better supply run.
          </h2>
          <a
            href={waLink(
              "Hello ODAAB, I'd like to talk to your team about my project.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-bold text-[#E4002B] transition hover:text-[#c40025]"
          >
            Talk to our team
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>

        <ul className="grid gap-4 sm:grid-cols-3">
          {POINTS.map(({ icon: Icon, title, text }) => (
            <li
              key={title}
              className="flex flex-col rounded-[2rem] border border-[#EAE8E2] bg-white p-6"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#14145F] text-white">
                <Icon size={20} aria-hidden="true" />
              </span>
              <h3 className="mt-10 text-lg font-black tracking-tight text-[#14145F]">
                {title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#6B6D86]">
                {text}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
