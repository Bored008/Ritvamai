"use client";

import Image from "next/image";
import { siteConfig } from "@/config/site";

interface HeroProps {
  onRequestBrief?: () => void;
}

export function Hero({ onRequestBrief }: HeroProps) {
  return (
    <section
      aria-label="Enterprise AI Infrastructure"
      className="relative flex-1 w-full flex flex-col items-center overflow-hidden pt-[4rem] pb-[2.5rem] sm:pt-[4.25rem] lg:pt-[5.75rem] sm:pb-0"
    >
      <div className="relative w-full sm:min-h-[24rem] lg:min-h-[23.5625rem] flex flex-col items-center gap-[2.5rem] sm:gap-0">
        <div className="sm:hidden flex items-center justify-between gap-[0.75rem] w-full overflow-hidden shrink-0">
          <Image
            src={siteConfig.hero.leftHandSrc}
            alt=""
            width={189}
            height={84}
            priority
            aria-hidden="true"
            className="pointer-events-none select-none w-[48.5%] h-auto shrink-0"
          />
          <Image
            src={siteConfig.hero.rightHandSrc}
            alt=""
            width={189}
            height={97}
            priority
            aria-hidden="true"
            className="pointer-events-none select-none w-[48.5%] h-auto shrink-0"
          />
        </div>

        <div className="relative z-10 w-full px-[1.25rem] sm:px-[1rem] sm:max-w-[36rem] lg:max-w-none flex flex-col items-start sm:items-center gap-[1.5rem] sm:gap-[1.2765rem]">
          <div className="flex flex-col items-start sm:items-center gap-[1rem] sm:gap-[0.4787rem] w-full sm:w-auto">
            <h1 className="flex flex-col items-start sm:items-center sm:gap-[0.1596rem] text-left sm:text-center tracking-[-0.09375rem] sm:tracking-[-0.11rem] lg:tracking-[-0.1323rem] w-full sm:w-auto">
              <span className="font-normal text-[#8b8b8b] text-[1.75rem] sm:text-[2.5rem] lg:text-[3.1114rem] leading-[2.1rem] sm:leading-[2.7rem] lg:leading-[3.176rem] lg:whitespace-nowrap">
                {siteConfig.hero.headingPrimary}
              </span>
              <span className="font-medium text-[#080808] text-[1.75rem] sm:text-[2.52rem] lg:text-[3.1319rem] leading-[2.1rem] sm:leading-[2.7rem] lg:leading-[3.176rem] lg:whitespace-nowrap">
                {siteConfig.hero.headingSecondary}
              </span>
            </h1>
            <p className="font-normal text-[#8e8e8e] text-[1rem] sm:text-[0.875rem] lg:text-[0.7579rem] leading-[1.5rem] sm:leading-[1.2rem] lg:leading-[0.9574rem] text-left sm:text-center w-full sm:max-w-[28rem] lg:max-w-[31.034rem]">
              {siteConfig.hero.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onRequestBrief}
            className="bg-[#1f1f1f] hover:bg-[#2d2d2d] text-[#f7f7f7] text-[0.9375rem] sm:text-[0.85rem] lg:text-[0.7978rem] font-normal leading-normal w-full sm:w-auto h-[3.25rem] sm:h-[2.65rem] lg:h-[2.553rem] px-[0.875rem] sm:px-[1rem] lg:px-[0.9574rem] rounded-[0.75rem] sm:rounded-[0.9574rem] shadow-[0px_5px_6px_rgba(0,0,0,0.24)] sm:shadow-[0px_0.3989rem_0.9574rem_0px_rgba(0,0,0,0.24)] flex items-center justify-center gap-[0.25rem] sm:gap-[0.3191rem] whitespace-nowrap transition-colors cursor-pointer"
          >
            <span>{siteConfig.hero.ctaLabel}</span>
            <Image
              src={siteConfig.hero.ctaIconSrc}
              alt=""
              width={17}
              height={17}
              aria-hidden="true"
              className="size-[1.0625rem] sm:size-[1.0371rem] shrink-0"
            />
          </button>
        </div>

        <Image
          src={siteConfig.hero.leftHandSrc}
          alt=""
          width={481}
          height={214}
          priority
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute sm:left-[-8%] sm:top-[48%] sm:w-[34%] lg:left-[-7.2%] lg:top-[15.15%] lg:w-[42.6%] h-auto max-w-none"
        />
        <Image
          src={siteConfig.hero.rightHandSrc}
          alt=""
          width={456}
          height={234}
          priority
          aria-hidden="true"
          className="hidden sm:block pointer-events-none select-none absolute sm:right-[-5%] sm:top-[50%] sm:w-[32%] lg:right-[-3.5%] lg:top-[20.57%] lg:w-[40.4%] h-auto max-w-none"
        />
      </div>
    </section>
  );
}
