import type { Metadata } from "next";
import Image from "next/image";
import ScrollReveal from "../components/ScrollReveal";
import ContactSheet from "../components/ContactSheet";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Relocating to the San Gabriel Valley",
  description:
    "What people discover when they move to the San Gabriel Valley — neighborhood-by-neighborhood, with local knowledge Zillow doesn't have.",
  alternates: { canonical: "/relocating" },
};

const neighborhoods = [
  {
    name: "Pasadena",
    vibe: "The anchor. Culture, dining, top-tier schools, walkable downtown. Rose Bowl, Caltech, Old Town — it has gravity without pretension.",
  },
  {
    name: "South Pasadena",
    vibe: "Small-town feel inside a major metro. Tree-lined streets, a real Main Street, one of the best school districts in LA County. Fiercely community-driven.",
  },
  {
    name: "Arcadia",
    vibe: "Quiet, spacious, excellent schools. Larger lots, newer builds, one of the strongest regional dining scenes in the valley. The Arboretum sets the tone.",
  },
  {
    name: "Sierra Madre",
    vibe: "A mountain village inside LA County. Not a single traffic light. Annual Wistaria Festival. Families move here and never leave.",
  },
  {
    name: "La Cañada",
    vibe: "Foothill community at the base of the San Gabriels. Generous lots, mature trees, JPL down the road. La Cañada Unified is one of California's top-ranked districts — the schools are why most families come, the canyon setting is why they stay.",
  },
  {
    name: "Glendale, La Crescenta & Montrose",
    vibe: "Three connected pockets of the Crescenta Valley. Glendale brings urban energy, a strong dining scene, and a deeply established community. La Crescenta and Montrose are quieter foothill villages — small-town feel, mountain views, strong public schools through the Glendale Unified district.",
  },
  {
    name: "Northeast Los Angeles",
    vibe: "Highland Park, Silver Lake, Mt Washington, and the surrounding hills. Craftsman bungalows on steep streets, walkable commercial strips like York Boulevard and Sunset Junction, a creative-class energy that's unmistakably LA-proper. Different rhythm from the SGV — denser, younger, more eclectic.",
  },
];

export default function Relocating() {
  return (
    <div
      className="min-h-screen bg-[#f5f7f9] text-[#1a1a1a]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Nav active="/relocating" />

      <main>

      {/* ───────────────────────── Hero — Split Pane ───────────────────────── */}
      <header className="min-h-screen pt-[57px] relative overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        <div className="min-h-[55vh] lg:min-h-0 overflow-hidden relative">
          <Image
            src="/properties/patio-garden-lounge.jpg"
            alt="Southern California patio"
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#f5f7f9] to-transparent lg:hidden" />
        </div>

        <div className="flex flex-col justify-center px-6 lg:px-16 py-12 lg:py-20">
          <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
            San Gabriel Valley · Pasadena
          </p>
          <h1
            className="mt-6 text-[clamp(3rem,6vw,5.5rem)] leading-[0.92] tracking-[-0.04em]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Relocating.
          </h1>
          <div className="mt-8 w-16 h-px bg-[#4a7089]" />
          <p className="mt-8 text-lg md:text-xl text-[#4a5d6a] leading-relaxed max-w-md">
            Moving somewhere new is a big decision. Knowing where to land —
            and why — makes all the difference. Let me show you what the
            San Gabriel Valley has to offer.
          </p>
          <div className="mt-12">
            <a
              href="#contact"
              className="inline-flex items-center justify-center px-8 py-4 bg-[#4a7089] text-white text-sm tracking-wide rounded-full hover:bg-[#3d6078] transition-colors"
            >
              Let&rsquo;s Talk
            </a>
          </div>
        </div>
      </header>

      {/* ───────────────────────── The Case ───────────────────────── */}
      <section className="bg-[#1a1a1a] py-24 md:py-32">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto px-5 md:px-10 text-center">
            <p
              className="text-2xl md:text-3xl lg:text-4xl text-white/90 font-light leading-[1.5] italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Beyond the dramatic landscape, the San Gabriel Valley and
              Northeast Los Angeles are defined by a distinct blend of
              architectural heritage, cultural depth, and a commitment to a
              balanced lifestyle.
            </p>
          </div>
        </ScrollReveal>
      </section>

      {/* ───────────────────────── What Makes It Different ───────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
              The Draw
            </p>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3rem)]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              What people discover when they get here.
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                title: "Schools That Compete Nationally",
                desc: "Multiple Blue Ribbon schools. San Marino Unified, South Pasadena Unified, Arcadia Unified, and La Cañada Unified consistently rank among the top districts in California.",
              },
              {
                title: "Space You Can't Get on the Westside",
                desc: "The same budget that gets you a 2-bed condo in Santa Monica can buy a 4-bed craftsman with a yard here. Room to breathe, room to grow.",
              },
              {
                title: "Culture Without the Commute",
                desc: "The Norton Simon, The Huntington, Rose Bowl Flea Market, a food scene that quietly rivals any neighborhood in LA. All within a few miles.",
              },
              {
                title: "Walkable Neighborhoods",
                desc: "Old Town Pasadena, South Pasadena's Mission Street, Sierra Madre's village center. Real walkability, not developer marketing.",
              },
              {
                title: "Mountain Access",
                desc: "Angeles National Forest is in your backyard. Trail runs, weekend hikes, actual nature — 15 minutes from your front door.",
              },
              {
                title: "Community That Shows Up",
                desc: "Block parties, farmers markets, school fundraisers, local shops that know your name. The SGV is where people put down roots — and mean it.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 80}>
                <div className="bg-white rounded-2xl p-8 shadow-[0_1px_3px_rgba(0,0,0,0.04)] h-full">
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#4a5d6a] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Neighborhoods ───────────────────────── */}
      <section className="bg-[#ebeef1] py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
              Know the Neighborhoods
            </p>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3rem)]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Each one has a personality.
            </h2>
          </ScrollReveal>

          <div className="mt-14 space-y-8">
            {neighborhoods.map((n, i) => (
              <ScrollReveal key={n.name} delay={i * 80}>
                <div className="bg-white rounded-2xl p-8 md:p-10">
                  <div className="grid grid-cols-1 md:grid-cols-[200px_1fr] gap-6 md:gap-10">
                    <h3
                      className="text-2xl md:text-3xl text-[#4a7089]"
                      style={{ fontFamily: "'Georgia', serif" }}
                    >
                      {n.name}
                    </h3>
                    <div>
                      <p className="text-[#1a1a1a]/80 leading-[1.85]">{n.vibe}</p>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── What I Bring ───────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="max-w-6xl mx-auto px-5">
          <ScrollReveal>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
              Local Knowledge
            </p>
            <h2
              className="mt-4 text-[clamp(2rem,4vw,3rem)]"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              What I know that Zillow doesn&rsquo;t.
            </h2>
          </ScrollReveal>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl">
            {[
              {
                title: "Which blocks, not just which neighborhoods",
                desc: "Two streets over can mean a different school district, different noise levels, different flooding risk. I know the granular differences.",
              },
              {
                title: "The off-market landscape",
                desc: "In competitive markets like Pasadena, relationships within the real estate industry matter.",
              },
              {
                title: "School enrollment realities",
                desc: "District boundaries, lottery systems, magnet programs, permit transfers — the actual logistics of getting your kids into the right school.",
              },
              {
                title: "The vendor network you'll need",
                desc: "Contractors, landscapers, restaurants, and local services for all ages. The details that make a place feel like home.",
              },
            ].map((item, i) => (
              <ScrollReveal key={item.title} delay={i * 100}>
                <div>
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm text-[#4a5d6a] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────────────────── Testimonial ───────────────────────── */}
      <section className="bg-[#1a1a1a] py-24 md:py-32">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center px-5">
            <div className="text-[#4a7089] text-6xl mb-6" style={{ fontFamily: "'Georgia', serif" }}>&ldquo;</div>
            <p
              className="text-2xl md:text-3xl font-light leading-[1.4] text-white/80 italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              We were relocating from Chicago with two kids and no idea
              where to start. Christine didn&rsquo;t just find us a house — she
              found us a neighborhood that fit our family. Two years in, we
              can&rsquo;t imagine being anywhere else.
            </p>
            <p className="mt-8 text-sm text-[#4a5d6a]">
              — Family relocation from Chicago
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
              Planning a move?
            </h2>
            <p className="mt-4 text-[#b0cdd8] text-lg max-w-lg mx-auto">
              Let&rsquo;s talk about what you&rsquo;re looking for — and whether
              the SGV is the right fit.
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
