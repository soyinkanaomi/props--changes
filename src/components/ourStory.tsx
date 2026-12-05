const STATS = [
  { n: "01", label: "Local expertise" },
  { n: "02", label: "Reliable supply" },
  { n: "03", label: "Your vision, built" },
];

export default function OurStory() {
  return (
    <div className="bg-[#F7F6F2]">
      <section
        id="story"
        className="relative scroll-mt-16 overflow-hidden rounded-[3rem] bg-[#0F1551] py-24 text-white lg:rounded-[4rem] lg:py-32"
      >
        <div
          aria-hidden="true"
          className="absolute -right-24 -top-36 h-[28rem] w-[28rem] rounded-full border-[56px] border-[#E4002B]/25"
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-44 -left-32 h-[26rem] w-[26rem] rounded-full border-[56px] border-white/[0.06]"
        />

        <div className="relative mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:gap-0">
          <div className="flex flex-col justify-between gap-10 lg:pr-12">
            <div>
              <p className="flex items-center gap-4 text-xs font-bold uppercase tracking-[0.3em] text-[#FFB5B0]">
                <span aria-hidden="true" className="h-px w-10 bg-[#E4002B]" />
                Our story
              </p>
              <h2 className="mt-8 text-5xl font-black leading-[0.95] tracking-tighter sm:text-6xl lg:text-7xl">
                Crafting spaces with
                <span className="block text-[#FFB5B0]">intention.</span>
              </h2>
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.25em] text-white/40">
              Aradagun · Badagry, Lagos
            </p>
          </div>

          <div className="lg:border-l lg:border-white/15 lg:pl-12">
            <p className="text-lg leading-8 text-[#C9CCE8]">
              ODAAB Business Ventures supplies the materials and does the
              building and renovation work for people who care how their space
              turns out. We bring together dependable materials, paint,
              practical tools and honest service so every interior and exterior
              project can be finished with confidence.
            </p>
            <p className="mt-6 text-lg leading-8 text-[#C9CCE8]">
              From one room to a big project site, we keep the process clear and
              easy. Share your list with us on WhatsApp, and we will confirm
              price, quantity and delivery before you pay.
            </p>

            <ul className="mt-10 flex flex-wrap gap-x-10 gap-y-6">
              {STATS.map((s) => (
                <li key={s.n}>
                  <span className="block text-4xl font-black text-[#FFB5B0]">
                    {s.n}
                  </span>
                  <span className="mt-1 block text-sm font-bold">
                    {s.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
