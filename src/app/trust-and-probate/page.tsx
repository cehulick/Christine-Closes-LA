import type { Metadata } from "next";
import Image from "next/image";
import { Sacramento } from "next/font/google";
import ScrollReveal from "../components/ScrollReveal";
import ContactSheet from "../components/ContactSheet";
import Nav from "../components/Nav";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Trust & Probate Real Estate",
  description:
    "Real estate help for families navigating the sale of an inherited home. Moves at your pace, on your terms.",
  alternates: { canonical: "/trust-and-probate" },
};

const sacramento = Sacramento({ subsets: ["latin"], weight: "400" });

export default function TrustAndProbate() {
  return (
    <div
      className="min-h-screen bg-[#f6f5f3] text-[#1a1a1a]"
      style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
    >
      <Nav active="/trust-and-probate" />

      <main>

      {/* ───────────────────────── Hero ───────────────────────── */}
      <header className="pt-[57px] flex items-center relative">
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24 w-full">
          <div className="grid md:grid-cols-[1.1fr_1fr] gap-10 md:gap-16 items-center">
            <div className="order-2 md:order-1">
              <Image
                src="/grayscale-house.jpg"
                alt=""
                width={600}
                height={450}
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="w-full h-auto aspect-[4/3] object-cover"
              />
            </div>
            <div className="order-1 md:order-2 text-center md:text-left">
              <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium">
                Trust & Probate Real Estate
              </p>
              <h1
                className="mt-8 text-[clamp(1.8rem,3.5vw,2.6rem)] leading-[1.25] tracking-[-0.02em] text-[#1a1a1a] font-light"
                style={{ fontFamily: "'Georgia', serif" }}
              >
                The home that came with the loss.
              </h1>
              <div className="mt-6 w-16 h-px bg-[#4a7089] mx-auto md:mx-0" />
              <p className="mt-6 text-base md:text-lg text-[#4a5d6a] leading-relaxed max-w-xl mx-auto md:mx-0">
                After someone passes, there may be a property left behind.
                I help families through that part — with direction on what to
                do next, at your pace, on your terms — even if it gets
                complicated.
              </p>
            </div>
          </div>
        </div>
      </header>

      {/* ───────────────────────── Letter (Christine's voice) ───────────────────────── */}
      <section className="bg-white py-24 md:py-32">
        <div className="max-w-2xl mx-auto px-5 md:px-10">
          <ScrollReveal>
            <div className="flex flex-col items-center mb-10">
              <Image
                src="/headshots/christine-headshot.jpg"
                alt="Christine Edwards"
                width={144}
                height={144}
                sizes="144px"
                className="w-32 h-32 md:w-36 md:h-36 object-cover object-top rounded-full grayscale"
              />
            </div>
            <p className="text-[11px] tracking-[0.3em] uppercase text-[#4a7089] font-medium text-center">
              A note from Christine
            </p>
          </ScrollReveal>

          <div
            className="mt-12 space-y-10 text-[#1a1a1a]/85 text-lg leading-[1.7]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            <ScrollReveal>
              <p>
                If you&rsquo;re reading this, someone you love passed and
                someone told you to call me. Before we get to the work, I want
                you to know what kind of help this actually is.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h3
                className="text-sm tracking-[0.2em] uppercase text-[#4a7089] font-medium pt-4"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                Pace
              </h3>
              <p className="mt-4">
                I move at the family&rsquo;s pace, not the calendar&rsquo;s.
                The market doesn&rsquo;t care that you&rsquo;re going through
                this; I do. If your family needs a month to make a decision
                another agent would push through in a week, take the month.
                I&rsquo;d rather lose time than rush a family that&rsquo;s
                still grieving.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h3
                className="text-sm tracking-[0.2em] uppercase text-[#4a7089] font-medium pt-4"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                When it gets weird
              </h3>
              <p className="mt-4">
                Probate brings convoluted timelines and weirder paperwork.
                Court hearings get continued. Vendors don&rsquo;t show up.
                A sibling decides at the last minute they want to keep the
                house. An attorney needs three signatures from two states.
                None of that is unusual to me. I&rsquo;m willing to talk to
                your attorney directly, sit with your CPA on a tax question,
                or rework a timeline because the court calendar moved. The
                legal side runs the show; my job is to fit into it without
                making your team translate between professionals.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <h3
                className="text-sm tracking-[0.2em] uppercase text-[#4a7089] font-medium pt-4"
                style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
              >
                After the sale
              </h3>
              <p className="mt-4">
                I don&rsquo;t disappear at close. Many families I&rsquo;ve
                worked with reach the end of the sale and ask &ldquo;now
                what?&rdquo; I&rsquo;ve helped families take the cash and
                close the chapter. I&rsquo;ve helped them roll the proceeds
                into a next home. I&rsquo;ve helped them buy income property
                and walked them through what owning one looks like. Whichever
                direction you go, you&rsquo;re not on your own once the sale
                clears.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={80}>
              <p className="pt-6 italic text-[#1a1a1a]/75">
                This isn&rsquo;t a transactional service. It&rsquo;s a
                relationship that happens to involve a real-estate transaction.
                If that&rsquo;s the kind of help you need, let&rsquo;s talk.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              {/* Stock placeholder — replace with Christine's actual signature */}
              <div className="pt-10">
                <p
                  className={`${sacramento.className} text-5xl md:text-6xl text-[#1a1a1a] leading-none`}
                >
                  Christine
                </p>
                <p
                  className="mt-3 text-[10px] tracking-[0.25em] uppercase text-[#4a5d6a] font-medium"
                  style={{ fontFamily: "'Inter', system-ui, sans-serif" }}
                >
                  Christine Edwards &middot; DRE #01973089
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ───────────────────────── Section break image ───────────────────────── */}
      <section className="relative h-[50vh] md:h-[60vh]">
        <Image
          src="/trust-interior.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover"
        />
      </section>

      {/* ───────────────────────── Testimonial ───────────────────────── */}
      <section className="bg-[#ece9e4] py-24 md:py-32">
        <ScrollReveal>
          <div className="max-w-3xl mx-auto text-center px-5">
            <div className="text-[#4a7089] text-6xl mb-6" style={{ fontFamily: "'Georgia', serif" }}>&ldquo;</div>
            <p
              className="text-2xl md:text-3xl font-light leading-[1.4] text-[#1a1a1a]/80 italic"
              style={{ fontFamily: "'Georgia', serif" }}
            >
              Christine was the perfect person to sell our family home of 65
              years. We were concerned with it being an &ldquo;as is&rdquo;
              trust sale, but she made the entire process easy. I was impressed
              with her ability to keep communication going with all the
              personalities involved with the Trust. She was incredibly
              professional, courteous, flexible, and thorough. She definitely
              had our best interest at heart every step of the way.
            </p>
            <p className="mt-8 text-sm text-[#4a5d6a]">
              — Sue Baca, Trustee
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
              You don&rsquo;t have to figure this out alone.
            </h2>
            <p className="mt-4 text-[#b0cdd8] text-lg max-w-lg mx-auto">
              A conversation about your situation. No timeline, no pressure,
              no commitment — just an honest read on what comes next.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="tel:+18183846890"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-[#1a1a1a] text-sm rounded-full font-medium hover:bg-[#f6f5f3] transition-colors"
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
      <Footer borderColor="#e2ddd6" />

      <ContactSheet />
    </div>
  );
}
