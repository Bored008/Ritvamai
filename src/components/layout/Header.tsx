"use client";

import Image from "next/image";
import { useState } from "react";
import { siteConfig } from "@/config/site";

interface HeaderProps {
  onContactClick?: () => void;
}

export function Header({ onContactClick }: HeaderProps) {
  const [activeId, setActiveId] = useState<string>(siteConfig.navigation[0].id);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleNavSelect = (id: string) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <>
      <header className="w-full h-[4rem] sm:h-[5.5rem] lg:h-[7.125rem] px-[1.25rem] sm:px-[1.5rem] md:px-[2rem] lg:px-[1rem] sm:pt-[1.75rem] lg:pt-[2.533rem] flex items-center sm:items-start justify-center shrink-0">
        <nav
          aria-label="Primary navigation"
          className="w-full sm:max-w-[44rem] lg:max-w-[47.579rem] flex items-center justify-between lg:justify-start lg:gap-[3.483rem]"
        >
          <a
            href="#"
            className="flex items-center shrink-0 focus:outline-none"
            aria-label={siteConfig.brand.name}
          >
            <Image
              src={siteConfig.brand.logoSrc}
              alt={siteConfig.brand.logoAlt}
              width={97}
              height={44}
              priority
              className="h-[2.1875rem] w-[4.8125rem] sm:h-[2.5rem] sm:w-[5.5rem] lg:h-[2.7726rem] lg:w-[6.0919rem] object-cover"
            />
          </a>

          <div className="hidden sm:flex items-center gap-[1.25rem] md:gap-[1.6823rem] h-[2.5333rem] lg:w-[24.0667rem] shrink-0">
            {siteConfig.navigation.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavSelect(item.id)}
                  className={`relative flex flex-col justify-center h-[2.2958rem] text-[0.7917rem] font-medium leading-normal whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#191919]"
                      : "text-black/65 hover:text-[#191919]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[0.0625rem] left-0 right-0 h-[0.0792rem] bg-[#232323]"
                    />
                  )}
                </a>
              );
            })}
          </div>

          <div className="flex items-center gap-[0.5rem] sm:gap-0 shrink-0">
            <button
              type="button"
              onClick={onContactClick}
              className="bg-[#1f1f1f] hover:bg-[#2d2d2d] text-[#f7f7f7] text-[0.9375rem] sm:text-[0.7917rem] font-normal leading-normal h-[2.75rem] w-[7.25rem] sm:h-[2.5333rem] sm:w-[8.3125rem] rounded-[0.75rem] sm:rounded-[0.95rem] flex items-center justify-center shrink-0 transition-colors cursor-pointer whitespace-nowrap"
            >
              {siteConfig.headerCta.label}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={menuOpen}
              className="sm:hidden size-[2.75rem] flex items-center justify-center shrink-0 cursor-pointer"
            >
              <Image
                src={siteConfig.icons.menuSrc}
                alt=""
                width={24}
                height={24}
                aria-hidden="true"
                className="size-[1.5rem]"
              />
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation menu"
          className="fixed inset-0 z-50 bg-[#f7f7f7] flex flex-col sm:hidden"
        >
          <div className="w-full h-[4rem] px-[1.25rem] flex items-center justify-between shrink-0">
            <a
              href="#"
              onClick={() => setMenuOpen(false)}
              className="flex items-center shrink-0 focus:outline-none"
              aria-label={siteConfig.brand.name}
            >
              <Image
                src={siteConfig.brand.logoSrc}
                alt={siteConfig.brand.logoAlt}
                width={77}
                height={35}
                className="h-[2.1875rem] w-[4.8125rem] object-cover"
              />
            </a>

            <div className="flex items-center gap-[0.5rem] shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onContactClick?.();
                }}
                className="bg-[#1f1f1f] hover:bg-[#2d2d2d] text-[#f7f7f7] text-[0.9375rem] font-normal leading-normal h-[2.75rem] w-[7.25rem] rounded-[0.75rem] flex items-center justify-center shrink-0 transition-colors cursor-pointer whitespace-nowrap"
              >
                {siteConfig.headerCta.label}
              </button>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="size-[2.75rem] flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Image
                  src={siteConfig.icons.closeSrc}
                  alt=""
                  width={24}
                  height={24}
                  aria-hidden="true"
                  className="size-[1.5rem]"
                />
              </button>
            </div>
          </div>

          <nav
            aria-label="Mobile navigation"
            className="flex flex-col gap-[0.5rem] px-[1.25rem] py-[2.5rem] w-full"
          >
            {siteConfig.navigation.map((item) => {
              const isActive = item.id === activeId;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => handleNavSelect(item.id)}
                  className={`flex flex-col justify-center gap-[0.375rem] h-[3.5rem] text-[1.25rem] font-medium leading-[1.5rem] whitespace-nowrap transition-colors ${
                    isActive
                      ? "text-[#191919]"
                      : "text-black/65 hover:text-[#191919]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="h-px w-[5.0625rem] bg-[#232323]"
                    />
                  )}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </>
  );
}
