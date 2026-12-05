import { useState } from "react";
import { MessageCircle, Minus, Plus } from "lucide-react";
import { waLink } from "../config";

const QUESTIONS = [
  {
    q: "How do I get a price?",
    a: "Fill in the quote form and send it to us on WhatsApp, or chat with us directly. Prices follow the market, so we always confirm the exact price with you before you pay.",
  },
  {
    q: "Do you sell in small quantities, or only in bulk?",
    a: "Both. Cement is sold per bag and blocks per piece, while other materials are available in bundles or in retail. Tell us the quantity you need and we will confirm how it is sold.",
  },
  {
    q: "Do you do building and renovation work, or only sell materials?",
    a: "Both. Besides supplying materials, we carry out building and renovation work, interior and exterior. Tell us about your project in the quote form.",
  },
  {
    q: "Is there a minimum order?",
    a: "It depends on your project, your location and the quantity you need. Send us your quote and we'll let you know on WhatsApp.",
  },
  {
    q: "Where do you deliver to?",
    a: "We deliver within Lagos only. The delivery fee depends on your location and how much you're ordering. Choose your delivery area in the quote form and we'll confirm the fee on WhatsApp.",
  },
  {
    q: "How do I pay?",
    a: "By bank transfer. We confirm your price, quantity, location and delivery fee with you on WhatsApp first, then you pay by transfer.",
  },
  {
    q: "Can I visit the yard in person?",
    a: "Yes. Our yard is in Aradagun, Badagry, opposite Skyline Furniture House. Call ahead to confirm today's opening hours before you come.",
  },
];

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="scroll-mt-16 bg-white py-20 lg:py-28">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-40 lg:self-start">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
            Questions
          </p>
          <h2 className="mt-4 max-w-md text-5xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-6xl">
            Frequently asked questions.
          </h2>
          <p className="mt-6 max-w-sm text-[#5A5C78]">
            Can&apos;t find your answer? Ask us directly and we will reply on
            WhatsApp.
          </p>
          <a
            href={waLink("Hello ODAAB, I have a question.")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#14145F] px-7 py-4 font-bold text-white transition hover:bg-[#0B0B3E] active:scale-95"
          >
            <MessageCircle size={18} aria-hidden="true" />
            Ask on WhatsApp
          </a>
        </div>

        <div className="space-y-3">
          {QUESTIONS.map((item, i) => {
            const isOpen = open === i;
            return (
              <div
                key={item.q}
                className={`rounded-[1.5rem] border transition-colors duration-300 ${
                  isOpen
                    ? "border-[#14145F] bg-[#F7F6F2]"
                    : "border-[#EAE8E2] bg-white hover:border-[#D3D0C6]"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    id={`faq-button-${i}`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${i}`}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-lg font-black tracking-tight text-[#14145F]">
                      {item.q}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-300 ${
                        isOpen
                          ? "bg-[#E4002B] text-white"
                          : "bg-[#F1EFE9] text-[#14145F]"
                      }`}
                    >
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-panel-${i}`}
                  role="region"
                  aria-labelledby={`faq-button-${i}`}
                  aria-hidden={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="px-6 pb-6 leading-relaxed text-[#5A5C78]">
                      {item.a}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
