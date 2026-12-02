"use client";

import { useState } from "react";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const [briefRequested, setBriefRequested] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#f7f7f7] flex flex-col justify-between overflow-x-hidden">
      <Header onContactClick={() => setBriefRequested(true)} />
      <main className="flex-1 flex flex-col">
        <Hero onRequestBrief={() => setBriefRequested(true)} />
      </main>
      <Footer />

      {briefRequested && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="brief-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 px-4"
          onClick={() => setBriefRequested(false)}
        >
          <div
            className="w-full max-w-sm rounded-[12px] bg-[#f7f7f7] p-6 shadow-xl border border-black/10"
            onClick={(e) => e.stopPropagation()}
          >
            <h2
              id="brief-dialog-title"
              className="text-sm font-medium text-[#080808]"
            >
              Request Architecture Brief
            </h2>
            <p className="mt-2 text-xs leading-relaxed text-[#828282]">
              Our enterprise engineering team will share the THQ.Digital
              sovereign AI control plane architecture brief shortly.
            </p>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => setBriefRequested(false)}
                className="bg-[#1f1f1f] hover:bg-[#2d2d2d] text-[#f7f7f7] text-[10px] font-normal h-[32px] px-4 rounded-[12px] transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
