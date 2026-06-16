import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";
import ContactSheet from "../components/ContactSheet";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Working with me",
  description:
    "How Christine works with buyers and sellers: discovery, strategy, execution, and the relationship after close.",
  alternates: { canonical: "/working-with-me" },
};

const phases = [
  {
    number: "01",
    title: "Discovery",
    headline: "It starts with listening.",
    body: "Before strategy, before listings, before anything — I want to understand what this move actually means for you. Your timeline, your non-negotiables, the things you haven't said out loud yet. Every engagement starts with a real conversation, not a pitch.",
    img: "/properties/living-room-fireplace.jpg",
    imgAlt: "Warm living room with fireplace",
  },
  {
    number: "02",
    title: "Strategy",
    headline: "A plan built around your position.",
    body: "Years of advising Fortune 500 executives taught me that the best outcomes come from preparation, not luck. I build a strategy tailored to your specific situation — market timing, pricing architecture, negotiation leverage — so that every decision is intentional.",
    img: "/properties/dining-room-chandelier.jpg",
    imgAlt: "Elegant dining space",
  },
  {
    number: "03",
    title: "Execution",
    headline: "Relentless on the details.",
    body: "Staging, photography, inspections, disclosures, counteroffers, contingencies — I manage every thread so nothing falls through. You get a single point of contact who actually picks up the phone, not a team of handoffs.",
    img: "/properties/patio-twilight-view.jpg",
    imgAlt: "Patio at twilight",
  },
  {
    number: "04",
    title: "Close & Beyond",
    headline: "The relationship doesn't end at escrow.",
    body: "Closing is a milestone, not a finish line. I stay in your corner — contractor referrals, market updates, whatever you need. Most of my business comes from past clients and their referrals. That's not an accident.",
    img: "/properties/french-doors-garden.jpg",
    imgAlt: "French doors opening to garden",
  },
];

export default function WorkingWithMe() {
  return (
    <div
      className="min-h-screen bg-[#f5f7f9] text-[#1a1a1a]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Nav active="/working-with-me" />

      <main>

      {/* ───────────────────────── Hero ───────────────────────── */}
      <header className="min-h-screen pt-[57px] relative overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Christine — full height */}
        <div className="min-h-[60vh] lg:min-h-0 relative overflow-hidden">
          <Image
            src="/headshots/christine-lifestyle.jpg"
            alt="Christine Edwards"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover object-top"
          />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#f5f7f9] to-transparent lg:hidden" />
          <div className="absolute top-0 right-0 bottom-0 w-32 bg-gradient-to-l from-[#f5f7f9] to-transparent hidden lg:block" />
        </div>

        {/* Text */}
        <div className="flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-20">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
            The Process
          </p>
          <h1
            className="mt-6 text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.04em]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Working
            <br />
            with me.
          </h1>
          <div className="mt-8 w-16 h-px bg-[#4a7089]" />
          <p className="mt-8 text-lg md:text-xl text-[#4a5d6a] leading-relaxed max-w-md">
            Every client, every property, every situation is different.
            My process stays the same — because it works.
          </p>
          <div className="mt-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#4a7089] text-white text-sm tracking-wide rounded-full hover:bg-[#3d6078] transition-colors"
            >
              Start the Conversation
            </a>
          </div>
        </div>
      </header>

      {/* ───────────────────────── Philosophy ───────────────────────── */}
      <section className="bg-[#1a1a1a] py-20 md:py-28">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto px-5 md:px-10 text-center">
            <p
              className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-light leading-[1.5] italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              I don&rsquo;t believe in one-size-fits-all real estate.
              <br className="hidden md:block" />
              I believe in understanding your situation deeply enough
              <br className="hidden md:block" />
              that the right strategy becomes{" "}
              <span className="text-[#7ab0ca] not-italic">obvious.</span>
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ───────────────────────── Process Phases ───────────────────────── */}
      {phases.map((phase, i) => {
        const isEven = i % 2 === 0;
        return (
          <section
            key={phase.number}
            className={`py-20 md:py-28 ${i % 2 === 1 ? "bg-white" : ""}`}
          >
            <div className="max-w-6xl mx-auto px-5">
              <ScrollReveal>
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    !isEven ? "lg:direction-rtl" : ""
                  }`}
                >
                  {/* Image */}
                  <div className={`${!isEven ? "lg:order-2" : ""}`}>
                    <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                      <Image
                        src={phase.img}
                        alt={phase.imgAlt}
                        fill
                        sizes="(min-width: 1024px) 50vw, 100vw"
                        className="object-cover"
                      />
                    </div>
                  </div>

                  {/* Text */}
                  <div className={`${!isEven ? "lg:order-1" : ""}`}>
                    <span className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
                      Phase {phase.number}
                    </span>
                    <h2
                      className="mt-2 text-sm tracking-[0.15em] uppercase text-[#5a6b78]"
                    >
                      {phase.title}
                    </h2>
                    <h3
                      className="mt-6 text-[clamp(1.8rem,3.5vw,2.8rem)] leading-[1.1] tracking-[-0.02em]"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {phase.headline}
                    </h3>
                    <div className="mt-6 w-10 h-px bg-[#4a7089]" />
                    <p className="mt-6 text-[#4a5d6a] leading-[1.85] max-w-lg text-base">
                      {phase.body}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        );
      })}

      {/* ───────────────────────── Sellers / Buyers Split ───────────────────────── */}
      <section className="bg-[#1a1a1a] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <div className="text-center mb-16">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
                Whether You&rsquo;re
              </p>
              <h2
                className="mt-4 text-[clamp(2rem,4vw,3rem)] text-white"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Buying or selling — the commitment is the same.
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            <ScrollReveal delay={0}>
              <div className="border border-white/10 rounded-2xl p-10 md:p-12 h-full">
                <span
                  className="text-5xl text-[#4a7089] font-light"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Selling
                </span>
                <div className="mt-6 w-8 h-px bg-[#4a7089]" />
                <p className="mt-6 text-white/70 leading-[1.85]">
                  Your home deserves more than a sign in the yard and a prayer.
                  I build a positioning strategy — pricing architecture, staging
                  direction, targeted marketing — that creates competition and
                  maximizes your outcome.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-white/50">
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Comparative market analysis & pricing strategy
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Professional staging, photography & media
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Multi-channel marketing & open house strategy
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Negotiation & close management
                  </li>
                </ul>
              </div>
            </ScrollReveal>

            <ScrollReveal delay={150}>
              <div className="border border-white/10 rounded-2xl p-10 md:p-12 h-full">
                <span
                  className="text-5xl text-[#4a7089] font-light"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Buying
                </span>
                <div className="mt-6 w-8 h-px bg-[#4a7089]" />
                <p className="mt-6 text-white/70 leading-[1.85]">
                  Finding a house is easy. Finding <em>your</em> home — in the
                  right neighborhood, at the right price, before someone else
                  does — takes strategy, access, and someone who knows this
                  market cold.
                </p>
                <ul className="mt-8 space-y-3 text-sm text-white/50">
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Needs analysis & neighborhood matching
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Off-market & pre-market access
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Offer strategy & competitive positioning
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-[#4a7089] mt-0.5">-</span>
                    Inspection, appraisal & closing coordination
                  </li>
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Testimonial ───────────────────────── */}
      <section className="py-24 md:py-32">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center px-5">
            <div className="text-[#4a7089] text-6xl mb-6" style={{ fontFamily: "'Georgia', serif" }}>&ldquo;</div>
            <p
              className="text-2xl md:text-3xl font-light leading-[1.4] text-[#1a1a1a]/80 italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Christine [Edwards] is an incredible realtor and a wonderful
              person. We were on a tight timeline to sell our house, and not
              only was she the first realtor to follow up with us and make a
              sales and marketing plan, she was exceptionally professional,
              attentive, thorough and a true pleasure to work with throughout
              the process. With her help, we received an offer on our house in
              less than a week for over asking — and made us feel supported
              and comfortable through the entire process.
            </p>
            <p className="mt-8 text-sm text-[#4a5d6a]">
              — Seth & Kristin C.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ───────────────────────── CTA ───────────────────────── */}
      <section className="bg-[#4a7089] py-20 md:py-24">
        <ScrollReveal>
          <div className="max-w-6xl mx-auto px-5 text-center">
            <h2
              className="text-3xl md:text-4xl text-white"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Let&rsquo;s talk about your next move.
            </h2>
            <p className="mt-4 text-[#b0cdd8] text-lg max-w-md mx-auto">
              No scripts. No pressure. Just a real conversation.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+18183846890"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a1a1a] text-sm rounded-full font-medium hover:bg-[#f5f7f9] transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
                </svg>
                Call (818) 384-6890
              </a>
              <a
                href="sms:+18183846890"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 border border-white/40 text-white text-sm rounded-full hover:bg-white/10 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
                </svg>
                Text Christine
              </a>
            </div>
            <p className="mt-8 text-sm text-[#b0cdd8]">
              Prefer email?{" "}
              <a
                href="mailto:christine.edwards@theagencyre.com"
                className="text-white underline underline-offset-4 decoration-white/40 hover:decoration-white transition-colors"
              >
                christine.edwards@theagencyre.com
              </a>
            </p>
          </div>
        </ScrollReveal>
      </section>

      </main>

      {/* ───────────────────────── Footer ───────────────────────── */}
      <Footer />

      <ContactSheet />
    </div>
  );
}
