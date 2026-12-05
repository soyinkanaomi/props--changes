import { useState } from "react";
import { Check, Mail, MessageCircle, Send } from "lucide-react";
import { CONFIG, waLink } from "../config";

const SIZES = [
  "Small (a repair or one room)",
  "Medium (a house or flat)",
  "Large (a big project)",
];

const POINTS = [
  "Bundle, bag and retail quantities",
  "Building, renovation and finishing projects",
  "WhatsApp or email follow-up",
];

const ZONES: { group: string; places: string[] }[] = [
  {
    group: "Badagry axis",
    places: [
      "Badagry",
      "Aradagun",
      "Ajara",
      "Gbaji",
      "Topo",
      "Iworo",
      "Ilogbo",
    ],
  },
  {
    group: "Lagos-Badagry Expressway",
    places: [
      "Ojo",
      "Okokomaiko",
      "Iba",
      "Alaba",
      "Agboju",
      "Satellite Town",
      "Festac",
      "Amuwo-Odofin",
      "Mile 2",
      "Ajegunle",
      "Apapa",
      "Orile",
    ],
  },
  {
    group: "Mainland",
    places: [
      "Surulere",
      "Yaba",
      "Ebute Metta",
      "Mushin",
      "Oshodi",
      "Isolo",
      "Ikeja",
      "Maryland",
      "Ojodu",
      "Ogba",
      "Agege",
      "Ifako-Ijaiye",
      "Iyana-Ipaja",
      "Alimosho",
      "Ikotun",
      "Egbeda",
      "Idimu",
      "Ipaja",
      "Ejigbo",
      "Ketu",
      "Ojota",
      "Gbagada",
      "Shomolu",
      "Bariga",
      "Ilupeju",
      "Magodo",
    ],
  },
  {
    group: "Island",
    places: [
      "Lagos Island",
      "Victoria Island",
      "Ikoyi",
      "Lekki",
      "Ajah",
      "Sangotedo",
      "Ibeju-Lekki",
    ],
  },
  { group: "Ikorodu and Epe", places: ["Ikorodu", "Epe"] },
];

const FIELD =
  "w-full rounded-xl border border-[#E4E1DA] bg-white px-4 py-3.5 text-[#12123A] placeholder:text-[#A5A7BB] focus:border-[#8E1BC4] focus:outline-none focus:ring-2 focus:ring-[#8E1BC4]/30";

const LABEL = "block text-sm font-bold text-[#14145F]";

export default function ServiceQuote() {
  const [building, setBuilding] = useState("");
  const [size, setSize] = useState("");
  const [items, setItems] = useState("");
  const [qty, setQty] = useState("");
  const [area, setArea] = useState("");
  const [landmark, setLandmark] = useState("");
  const [contact, setContact] = useState("");

  const ready = building.trim() !== "" && items.trim() !== "";

  const message = [
    "Hello ODAAB, I'd like a quotation.",
    "",
    `Project: ${building.trim()}`,
    size && `Project size: ${size}`,
    `Needed: ${items.trim()}`,
    qty.trim() && `Quantity / buying type: ${qty.trim()}`,
    area && `Delivery area: ${area}`,
    landmark.trim() && `Street or landmark: ${landmark.trim()}`,
    contact.trim() && `Contact: ${contact.trim()}`,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <section
      id="service-quote"
      className="scroll-mt-16 bg-white py-20 lg:py-28"
    >
      <div className="mx-auto grid max-w-7xl items-start gap-12 px-6 lg:grid-cols-[1fr_1.25fr] lg:gap-16">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#E4002B]">
            Where customers order
          </p>
          <h2 className="mt-4 text-5xl font-black leading-[0.98] tracking-tighter text-[#14145F] sm:text-6xl">
            Tell us the project. We&apos;ll build the quote.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[#5A5C78]">
            Use the form to describe a small renovation, a large building
            project or anything in between. Add the quantity, delivery area and
            items you need, then send the prepared quotation note to ODAAB on
            WhatsApp.
          </p>

          <ul className="mt-8 space-y-4">
            {POINTS.map((p) => (
              <li
                key={p}
                className="flex items-center gap-3 font-bold text-[#3B3D5C]"
              >
                <Check
                  size={18}
                  className="shrink-0 text-[#E4002B]"
                  aria-hidden="true"
                />
                {p}
              </li>
            ))}
          </ul>

          <a
            href={`mailto:${CONFIG.email}`}
            className="mt-8 inline-flex items-center gap-2 font-bold text-[#E4002B] hover:text-[#c40025]"
          >
            <Mail size={18} aria-hidden="true" />
            Prefer email? {CONFIG.email}
          </a>
        </div>

        <div className="rounded-[2rem] bg-[#F7F6F2] p-6 sm:p-9">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#E4002B] text-white">
              <MessageCircle size={22} aria-hidden="true" />
            </span>
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#8A8CA5]">
                Build your quote note
              </p>
              <p className="mt-1 text-[#5A5C78]">
                Tell us what you want to build, renovate or decorate. We&apos;ll
                confirm the materials and price.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-[1.3fr_1fr]">
            <div>
              <label htmlFor="qBuilding" className={LABEL}>
                What are you building or renovating?
              </label>
              <input
                id="qBuilding"
                value={building}
                onChange={(e) => setBuilding(e.target.value)}
                placeholder="e.g. 3-bedroom renovation"
                className={`${FIELD} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="qSize" className={LABEL}>
                Project size
              </label>
              <select
                id="qSize"
                value={size}
                onChange={(e) => setSize(e.target.value)}
                className={`${FIELD} mt-2`}
              >
                <option value="">Select size</option>
                {SIZES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="qItems" className={LABEL}>
              What do you want to order?
            </label>
            <textarea
              id="qItems"
              rows={3}
              value={items}
              onChange={(e) => setItems(e.target.value)}
              placeholder="e.g. cement, rods, roofing sheets, paint, or building and renovation work"
              className={`${FIELD} mt-2`}
            />
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="qQty" className={LABEL}>
                Quantity / buying type
              </label>
              <input
                id="qQty"
                value={qty}
                onChange={(e) => setQty(e.target.value)}
                placeholder="e.g. 20 bags / retail"
                className={`${FIELD} mt-2`}
              />
            </div>
            <div>
              <label htmlFor="qArea" className={LABEL}>
                Delivery area (Lagos only)
              </label>
              <select
                id="qArea"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={`${FIELD} mt-2`}
              >
                <option value="">Select your area</option>
                {ZONES.map((z) => (
                  <optgroup key={z.group} label={z.group}>
                    {z.places.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value="Another part of Lagos">
                  Another part of Lagos
                </option>
              </select>
            </div>
          </div>

          <div className="mt-5">
            <label htmlFor="qLandmark" className={LABEL}>
              Street or landmark (optional)
            </label>
            <input
              id="qLandmark"
              value={landmark}
              onChange={(e) => setLandmark(e.target.value)}
              placeholder="e.g. Near Ojo Barracks gate"
              className={`${FIELD} mt-2`}
            />
          </div>

          <div className="mt-5">
            <label htmlFor="qContact" className={LABEL}>
              Your phone or email
            </label>
            <input
              id="qContact"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="How should we reach you?"
              className={`${FIELD} mt-2`}
            />
          </div>

          <a
            href={ready ? waLink(message) : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!ready}
            title={
              ready
                ? undefined
                : "Tell us what you are building and what you want to order first"
            }
            className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#14145F] px-6 py-4 font-bold text-white transition hover:bg-[#0B0B3E] active:scale-95 ${
              ready ? "" : "pointer-events-none opacity-45"
            }`}
          >
            <Send size={18} aria-hidden="true" />
            Send quotation note on WhatsApp
          </a>

          <p className="mt-4 text-center text-xs text-[#8A8CA5]">
            Your message opens in WhatsApp with all project details ready to
            send. No account or payment is needed on the website. You pay by
            transfer after we confirm.
          </p>
        </div>
      </div>
    </section>
  );
}
