"use client";

import { useState } from "react";

export default function ContactSheet() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          className="fixed inset-0 bg-black/40 z-40 transition-opacity"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sheet */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 transition-transform duration-300 ease-out ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="bg-white rounded-t-2xl px-6 pt-6 pb-10 shadow-[0_-4px_24px_rgba(0,0,0,0.12)]">
          <div className="w-10 h-1 bg-[#d0d7dc] rounded-full mx-auto mb-6" />
          <p className="text-sm text-[#5a6b78] tracking-wide uppercase text-center">
            Get in touch
          </p>
          <h3
            className="mt-2 text-2xl text-center text-[#1e2a33]"
            style={{ fontFamily: "'Georgia', serif" }}
          >
            Let&apos;s talk about your goals.
          </h3>
          <div className="mt-6 flex flex-col gap-3">
            <a
              href="tel:+18183846890"
              className="flex items-center justify-center gap-3 w-full py-4 bg-[#4a7089] text-white rounded-xl text-sm font-medium hover:bg-[#3d6078] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 0 0 2.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 0 1-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 0 0-1.091-.852H4.5A2.25 2.25 0 0 0 2.25 4.5v2.25Z" />
              </svg>
              Call (818) 384-6890
            </a>
            <a
              href="sms:+18183846890"
              className="flex items-center justify-center gap-3 w-full py-4 border border-[#d0d7dc] text-[#1e2a33] rounded-xl text-sm font-medium hover:border-[#4a7089] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M8.625 12a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H8.25m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0H12m4.125 0a.375.375 0 1 1-.75 0 .375.375 0 0 1 .75 0Zm0 0h-.375M21 12c0 4.556-4.03 8.25-9 8.25a9.764 9.764 0 0 1-2.555-.337A5.972 5.972 0 0 1 5.41 20.97a5.969 5.969 0 0 1-.474-.065 4.48 4.48 0 0 0 .978-2.025c.09-.457-.133-.901-.467-1.226C3.93 16.178 3 14.189 3 12c0-4.556 4.03-8.25 9-8.25s9 3.694 9 8.25Z" />
              </svg>
              Text Christine
            </a>
            <a
              href="mailto:christine.edwards@theagencyre.com"
              className="flex items-center justify-center gap-3 w-full py-4 border border-[#d0d7dc] text-[#1e2a33] rounded-xl text-sm font-medium hover:border-[#4a7089] transition-colors"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75" />
              </svg>
              Email Christine
            </a>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="mt-4 w-full py-3 text-sm text-[#5a6b78] hover:text-[#4a5d6a] transition-colors"
          >
            Close
          </button>
        </div>
      </div>

      {/* Floating trigger button */}
      <button
        onClick={() => setOpen(true)}
        className={`fixed bottom-5 right-5 z-30 bg-[#4a7089] text-white px-5 py-3.5 rounded-full shadow-lg shadow-[#4a7089]/25 text-sm font-medium transition-all hover:bg-[#3d6078] hover:shadow-xl ${
          open ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      >
        Let&apos;s Talk
      </button>
    </>
  );
}
