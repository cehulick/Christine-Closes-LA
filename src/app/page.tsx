import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "./components/ScrollReveal";
import ContactSheet from "./components/ContactSheet";
import Nav from "./components/Nav";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const listings = [
  {
    area: "Pasadena",
    name: "North Arroyo",
    price: "$3,080,000",
    specs: "3 Bed · 4 Bath · 2,883 SF",
    img: "/properties/patio-twilight-view.jpg",
  },
  {
    area: "Arcadia",
    name: "Highland Oaks",
    price: "$2,750,000",
    specs: "6 Bed · 5 Bath · 3,890 SF",
    img: "/properties/great-room-beams.jpg",
  },
  {
    area: "La Cañada",
    name: "Flintridge",
    price: "$3,520,000",
    specs: "5 Bed · 4 Bath · 3,508 SF",
    img: "/properties/kitchen-island.jpg",
  },
];

export default function Home() {
  return (
    <div
      className="min-h-screen bg-[#f5f7f9] text-[#1a1a1a]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Nav active="/" />

      <main>

      {/* ───────────────────────── Hero — split pane ───────────────────────── */}
      <header className="min-h-screen pt-[57px] grid grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[55vh] lg:min-h-0 overflow-hidden relative">
          <Image
            src="/properties/estate-front-drive.jpg"
            alt="Gated estate entrance with circular brick drive"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f5f7f9] to-transparent lg:hidden" />
        </div>

        <div className="flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-20">
          <p className="text-[11px] tracking-[0.25em] uppercase text-[#4a7089] font-medium">
            San Gabriel Valley · Pasadena
          </p>
          <h1
            className="mt-6 text-[clamp(2.6rem,5.5vw,4.5rem)] leading-[1.02] tracking-[-0.03em]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Fortune 500 caliber,
            <br />
            <span className="text-[#4a7089]">for your next chapter.</span>
          </h1>
          <p className="mt-8 text-base md:text-[15px] text-[#4a5d6a] leading-relaxed max-w-md">
            Bringing expert guidance to buyers, sellers, and families across
            the San Gabriel Valley.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-3">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#4a7089] text-white text-sm tracking-wide rounded-full hover:bg-[#3d6078] transition-colors"
            >
              Book a Conversation
            </a>
            <a
              href="tel:+18183846890"
              className="inline-flex items-center justify-center px-8 py-4 border border-[#c8d2d9] text-[#4a5d6a] text-sm rounded-full hover:border-[#4a7089] transition-colors"
            >
              (818) 384-6890
            </a>
          </div>
        </div>
      </header>

      {/* ───────────────────────── Stats ───────────────────────── */}
      <ScrollReveal>
        <section className="bg-[#1a1a1a] text-white py-16 md:py-20">
          <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { value: "12", label: "Years Experience" },
              { value: "$62M+", label: "Transaction Volume" },
              { value: "SGV + NELA", label: "Markets Served" },
            ].map((s) => (
              <div key={s.label}>
                <p
                  className="text-4xl md:text-5xl font-light"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  {s.value}
                </p>
                <p className="mt-3 text-[10px] tracking-[0.2em] uppercase text-[#4a5d6a]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      {/* ───────────────────────── About — contained grid ───────────────────────── */}
      <section className="py-28 md:py-36">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20 items-center">
              <div className="aspect-[3/4] rounded-3xl overflow-hidden relative">
                <Image
                  src="/headshots/christine-chair-editorial.jpg"
                  alt="Christine Edwards"
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-[11px] tracking-[0.25em] uppercase text-[#4a7089] font-medium">
                  About Christine
                </p>
                <h2
                  className="mt-4 text-[clamp(2rem,4vw,3rem)] leading-[1.08]"
                  style={{ fontFamily: "'Georgia', serif" }}
                >
                  Built on relationships.
                </h2>
                <div className="mt-6 w-12 h-px bg-[#4a7089]" />
                <p className="mt-6 text-[#4a5d6a] leading-[1.85] max-w-lg">
                  Before real estate, I gained a decade of experience advising
                  Fortune 500 technology companies while raising three daughters
                  in the San Gabriel Valley. When I made the move to real estate,
                  I brought both with me.
                </p>
                <p className="mt-4 text-[#4a5d6a] leading-[1.85] max-w-lg">
                  Today, I bring that same experience to every transaction,
                  tailored to each client's specific needs. My roots in this
                  community and the connections I've built here are what make
                  that possible.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ───────────────────────── Testimonial ───────────────────────── */}
      <section className="bg-[#1a1a1a] py-24 md:py-32">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center px-5">
            <div className="text-[#4a7089] text-6xl mb-6" style={{ fontFamily: "'Georgia', serif" }}>&ldquo;</div>
            <p
              className="text-2xl md:text-3xl font-light leading-[1.4] text-white/90 italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Christine is smart and resourceful — I feel so lucky to have
              her on my side, guiding me through the real estate process. She
              is a true professional and extremely knowledgeable about the
              local schools, communities and neighborhoods. I particularly
              appreciate that Christine is from the Pasadena area and knows it
              like the back of her hand. I trust her completely with my
              largest investment and highly recommend her.
            </p>
            <p className="mt-8 text-sm text-[#4a5d6a]">
              — Deborah M.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ───────────────────────── Service Cards ───────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <p className="text-[11px] tracking-[0.25em] uppercase text-[#4a7089] font-medium">
              What I Do
            </p>
            <h2
              className="mt-3 text-[clamp(2rem,4vw,2.8rem)]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Three ways I can help.
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: "\u2302",
                title: "Buying & Selling",
                desc: "From pricing strategy to closing day - a structured, thorough process for buyers and sellers.",
                href: "/working-with-me",
              },
              {
                icon: "\u2726",
                title: "Relocating",
                desc: "Concierge-level relocation support that helps you find the right neighborhood, no matter your next chapter in life.",
                href: "/relocating",
              },
              {
                icon: "\u25C8",
                title: "Trust & Probate",
                desc: "Managing property through a trust, estate, or probate is complicated enough. I handle the real estate so you don't have to.",
                href: "/trust-and-probate",
              },
            ].map((svc, i) => (
              <ScrollReveal key={svc.title} delay={i * 100}>
                <a
                  href={svc.href}
                  className="block bg-white rounded-2xl p-10 shadow-[0_1px_3px_rgba(0,0,0,0.04)] hover:shadow-lg transition-shadow h-full"
                >
                  <div className="w-12 h-12 rounded-full bg-[#e4edf2] flex items-center justify-center text-[#4a7089] text-xl">
                    {svc.icon}
                  </div>
                  <h3 className="mt-6 text-xl font-medium">{svc.title}</h3>
                  <p className="mt-3 text-sm text-[#4a5d6a] leading-relaxed">
                    {svc.desc}
                  </p>
                  <span className="mt-5 inline-block text-sm text-[#4a7089] font-medium">
                    Learn more →
                  </span>
                </a>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Listings ───────────────────────── */}
      <section className="bg-[#ebeef1] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <div className="mb-12">
              <p className="text-[11px] tracking-[0.25em] uppercase text-[#4a7089] font-medium">
                Portfolio
              </p>
              <h2
                className="mt-2 text-[clamp(2rem,4vw,2.8rem)]"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                Featured Listings
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {listings.map((p, i) => (
              <ScrollReveal key={i} delay={i * 100}>
                <div>
                  <div className="aspect-[4/3] rounded-2xl overflow-hidden relative">
                    <Image
                      src={p.img}
                      alt={p.name || p.area}
                      fill
                      sizes="(min-width: 768px) 33vw, 100vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="mt-5">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#4a7089] font-medium">
                      {p.area}
                    </p>
                    {p.name && (
                      <h3
                        className="mt-1 text-xl"
                        style={{ fontFamily: "'Georgia', serif" }}
                      >
                        {p.name}
                      </h3>
                    )}
                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-base font-medium">{p.price}</span>
                      <span className="text-xs text-[#5a6b78]">{p.specs}</span>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── CTA ───────────────────────── */}
      <section className="bg-[#4a7089] py-20 md:py-24">
        <ScrollReveal>
          <div className="max-w-6xl mx-auto px-5 text-center">
            <h2
              className="text-3xl md:text-4xl text-white"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Let&rsquo;s grab a coffee and talk about your goals.
            </h2>
            <p className="mt-4 text-[#b0cdd8] text-lg max-w-md mx-auto">
              Whenever you&rsquo;re ready, I&rsquo;m here.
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
