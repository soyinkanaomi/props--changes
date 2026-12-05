import { Check } from "lucide-react";

const STEPS = [
  {
    n: "01",
    title: "Chat on WhatsApp",
    text: "Fill in the quote form below and send it to us on WhatsApp.",
  },
  {
    n: "02",
    title: "Confirm Market Price & Quantity",
    text: "We confirm price, quantity, location and delivery fee with you.",
  },
  {
    n: "03",
    title: "We Deliver Directly to Site",
    text: "Pay by transfer once everything is confirmed. We deliver within Lagos.",
  },
];

export default function HowItWorks() {
  return (
    <section id="how" className="scroll-mt-16 bg-[#F8F8FD] py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="text-center text-xs font-bold uppercase tracking-widest text-[#E4002B]">
          Simple ordering
        </p>
        <h2 className="mt-3 text-center text-4xl font-extrabold tracking-tight text-[#14145F] sm:text-6xl">
          From enquiry to site
        </h2>

        <div className="relative mt-16">
          {/* connector line, desktop only */}
          <div
            aria-hidden="true"
            className="absolute left-[16.7%] right-[16.7%] top-[1.875rem] hidden h-px bg-[#D9D9EA] md:block"
          />

          <ol className="grid gap-14 md:grid-cols-3">
            {STEPS.map((s) => (
              <li key={s.n} className="relative text-center">
                <span className="relative inline-block bg-[#F8F8FD] px-5">
                  <span className="bg-gradient-to-r from-[#8E1BC4] to-[#E4002B] bg-clip-text text-6xl font-extrabold leading-none text-transparent">
                    {s.n}
                  </span>
                </span>
                <h3 className="mx-auto mt-6 max-w-xs text-2xl font-extrabold text-[#14145F]">
                  {s.title}
                </h3>
                <Check
                  size={22}
                  className="mx-auto mt-3 text-[#E4002B]"
                  aria-hidden="true"
                />
                <p className="mx-auto mt-3 max-w-xs text-[#5A5C78]">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
